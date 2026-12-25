import { afterAll, expect, test } from "bun:test";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, resolve } from "node:path";

// Rei is optional: only projects that opt in with intentions.rei may be told to call it.
const root = resolve(import.meta.dir, "..");
const binary = process.env.SEIHOU_TEST_BIN || "seihou";
// Dhall imports are cached by hash; sharing that cache avoids refetching the schema per run.
const cache = process.env.XDG_CACHE_HOME || join(homedir(), ".cache");
const area = mkdtempSync(join(tmpdir(), "agent-seihou-intentions-"));
afterAll(() => rmSync(area, { recursive: true, force: true }));

function generate(name: string, vars: string[]) {
  const cwd = join(area, name);
  const home = join(cwd, "home");
  mkdirSync(join(cwd, ".seihou"), { recursive: true });
  mkdirSync(home);
  cpSync(join(root, "modules"), join(cwd, ".seihou/modules"), { recursive: true });
  const result = Bun.spawnSync(
    [binary, "run", "master-plan", "--no-commands", "--no-save-prompted", ...vars.flatMap(v => ["--var", v])],
    { cwd, env: { ...process.env, HOME: home, XDG_CONFIG_HOME: join(home, "config"), XDG_CACHE_HOME: cache }, stdin: new Uint8Array(), timeout: 60_000 },
  );
  if (result.exitCode !== 0) throw new Error(`${result.stdout}\n${result.stderr}`);
  return ["exec-plan", "master-plan"].map(skill => readFileSync(join(cwd, `agents/skills/${skill}/SKILL.md`), "utf8"));
}

test("intention tracking alone never mentions Rei", () => {
  for (const skill of generate("tracking", ["intentions.enabled=true"])) {
    expect(skill).toContain("## Intention Tracking");
    expect(skill).toContain("Intention: INTENT-42");
    expect(skill).not.toMatch(/\brei\b/i);
    expect(skill).not.toContain("{{");
  }
}, 60_000);

test("intentions.rei adds a close-out that is skipped where rei is missing", () => {
  for (const skill of generate("rei", ["intentions.enabled=true", "intentions.rei=true"])) {
    expect(skill).toContain("command -v rei");
    expect(skill).toContain("rei intention complete <IntentionId> --at");
    expect(skill).not.toContain("{{");
  }
}, 60_000);

test("without intention tracking neither section is generated", () => {
  for (const skill of generate("off", ["intentions.enabled=false", "intentions.rei=true"])) {
    expect(skill).not.toContain("## Intention Tracking");
    expect(skill).not.toMatch(/\brei\b/i);
  }
}, 60_000);
