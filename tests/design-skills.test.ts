import { afterAll, expect, test } from "bun:test";
import { cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, readlinkSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { designSkillModules, type DesignSkillModule } from "./support/design-skills";
import { filesUnder, relativeLinks } from "./support/design-skill-lint";

const producer = resolve(import.meta.dir, "..");
const binary = process.env.SEIHOU_TEST_BIN;
if (!binary) throw new Error("Set SEIHOU_TEST_BIN to an absolute path to the seihou binary; generation acceptance must not be skipped.");
if (!binary.startsWith("/") || !existsSync(binary)) throw new Error(`SEIHOU_TEST_BIN must name an existing absolute executable path; got ${binary}`);

const area = mkdtempSync(join(tmpdir(), "agent-seihou-design-skills-"));
const environment = { ...process.env, HOME: join(area, "home"), XDG_CONFIG_HOME: join(area, "config"), XDG_CACHE_HOME: join(area, "cache") };
for (const key of ["HOME", "XDG_CONFIG_HOME", "XDG_CACHE_HOME"] as const) mkdirSync(environment[key], { recursive: true });
afterAll(() => rmSync(area, { recursive: true, force: true }));

// Every module.dhall imports its schema by address. With the user's cache copied, nothing is fetched.
const userCache = process.env.XDG_CACHE_HOME || join(homedir(), ".cache");
for (const name of ["dhall", "dhall-haskell"]) {
  if (existsSync(join(userCache, name))) cpSync(join(userCache, name), join(environment.XDG_CACHE_HOME, name), { recursive: true });
}

const harnesses = [".claude", ".codex", ".agents"];

function invoke(cwd: string, executable: string, args: string[]) {
  const result = Bun.spawnSync([executable, ...args], { cwd, env: environment, stdin: new Uint8Array(), timeout: 120_000 });
  if (result.exitCode !== 0)
    throw new Error(`${executable} ${args.join(" ")} (${result.exitCode}):\n${result.stdout.toString()}\n${result.stderr.toString()}`);
}

function contents(root: string) {
  return Object.fromEntries(filesUnder(root).map(path => [relative(root, path), readFileSync(path).toString("base64")]));
}

const projects = new Map<string, string>();
function applied(entry: DesignSkillModule) {
  const known = projects.get(entry.module);
  if (known) return known;
  const cwd = join(area, entry.module);
  mkdirSync(cwd, { recursive: true });
  invoke(cwd, "git", ["init", "-q"]);
  writeFileSync(join(cwd, ".gitignore"), ".seihou/modules/\n");
  for (const module of [...entry.requires, entry.module])
    cpSync(join(producer, "modules", module), join(cwd, ".seihou/modules", module), { recursive: true });
  invoke(cwd, binary!, ["run", entry.module, "--no-save-prompted"]);
  projects.set(entry.module, cwd);
  return cwd;
}

for (const entry of designSkillModules) {
  const generated = designSkillModules.filter(other => other.module === entry.module || entry.requires.includes(other.module));
  const skills = generated.flatMap(other => other.skills.map(skill => ({ name: skill.name, source: join(producer, "modules", other.module, "files", skill.name) })));

  test(`${entry.module} generates exactly its registered skills, byte for byte`, () => {
    const cwd = applied(entry);
    expect(readdirSync(join(cwd, "agents/skills")).sort()).toEqual(skills.map(skill => skill.name as string).sort());
    for (const skill of skills) expect(contents(join(cwd, "agents/skills", skill.name))).toEqual(contents(skill.source));
  }, 120_000);

  test(`${entry.module} links every skill for each harness`, () => {
    const cwd = applied(entry);
    for (const { name } of skills) {
      for (const harness of harnesses) {
        const link = join(cwd, harness, "skills", name);
        expect(lstatSync(link).isSymbolicLink()).toBe(true);
        expect(readlinkSync(link)).toBe(`../../agents/skills/${name}`);
        expect(readFileSync(join(link, "SKILL.md"), "utf8")).toBe(readFileSync(join(cwd, "agents/skills", name, "SKILL.md"), "utf8"));
      }
    }
  }, 120_000);

  test(`${entry.module} has only links that resolve inside the generated project`, () => {
    const cwd = applied(entry);
    const root = join(cwd, "agents/skills");
    const broken = filesUnder(root).filter(path => path.endsWith(".md")).flatMap(path =>
      relativeLinks(readFileSync(path, "utf8"))
        .filter(target => {
          const resolved = resolve(dirname(path), target);
          return relative(cwd, resolved).startsWith("..") || !existsSync(resolved);
        })
        .map(target => `${relative(cwd, path)}: ${target}`));
    expect(broken).toEqual([]);
  }, 120_000);

  test(`${entry.module} is unchanged by a second run`, () => {
    const cwd = applied(entry);
    const before = contents(join(cwd, "agents/skills"));
    invoke(cwd, binary!, ["run", entry.module, "--no-save-prompted"]);
    expect(contents(join(cwd, "agents/skills"))).toEqual(before);
  }, 120_000);
}
