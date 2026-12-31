import { afterAll, expect, test } from "bun:test";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, resolve } from "node:path";

// Risk and Budget is opt-in: a project that does not ask for it keeps the plain carry-through skill.
const root = resolve(import.meta.dir, "..");
const binary = process.env.SEIHOU_TEST_BIN || "seihou";
// Dhall imports are cached by hash; sharing that cache avoids refetching the schema per run.
const cache = process.env.XDG_CACHE_HOME || join(homedir(), ".cache");
const area = mkdtempSync(join(tmpdir(), "agent-seihou-discipline-"));
afterAll(() => rmSync(area, { recursive: true, force: true }));

function run(name: string, vars: string[]) {
  const cwd = join(area, name);
  const home = join(cwd, "home");
  mkdirSync(join(cwd, ".seihou"), { recursive: true });
  mkdirSync(home);
  cpSync(join(root, "modules"), join(cwd, ".seihou/modules"), { recursive: true });
  const result = Bun.spawnSync(
    [binary, "run", "master-plan", "--no-commands", "--no-save-prompted", ...vars.flatMap(v => ["--var", v])],
    { cwd, env: { ...process.env, HOME: home, XDG_CONFIG_HOME: join(home, "config"), XDG_CACHE_HOME: cache }, stdin: new Uint8Array(), timeout: 60_000 },
  );
  return { cwd, result };
}

function generate(name: string, vars: string[]) {
  const { cwd, result } = run(name, vars);
  if (result.exitCode !== 0) throw new Error(`${result.stdout}\n${result.stderr}`);
  return ["exec-plan", "master-plan"].map(skill => readFileSync(join(cwd, `agents/skills/${skill}/SKILL.md`), "utf8"));
}

test("without the flag the section is absent and the shared tripwires remain", () => {
  const [execPlan, masterPlan] = generate("off", ["intentions.enabled=false"]);
  for (const skill of [execPlan, masterPlan]) {
    expect(skill).not.toContain("## Risk and Budget");
    expect(skill).not.toContain("{{");
    expect(skill).toContain("\n\n\n## Modes of Operation");
  }
  expect(execPlan).toContain("contradicts a premise the plan's design rests on");
  expect(execPlan).toContain("experiments, benchmarks, and investigations that no acceptance criterion or open decision needs");
  expect(execPlan).toContain("stop where you are and reassess");
  expect(masterPlan).toContain("contradicts a premise other children also rest on");
}, 60_000);

test("the flag adds the section to both skills with the two-hour default", () => {
  const [execPlan, masterPlan] = generate("on", ["intentions.enabled=false", "discipline.enabled=true"]);
  for (const skill of [execPlan, masterPlan]) {
    expect(skill).toContain("\n\n\n## Risk and Budget\n");
    expect(skill).toContain("\n\n\n## Modes of Operation");
    expect(skill).not.toContain("{{");
  }
  expect(execPlan).toContain("expect to take more than 2 hours");
  expect(execPlan).toContain("Builds and checks that a milestone's acceptance requires are not experiments");
  expect(masterPlan).toContain("hard dependency on that proof");
}, 60_000);

test("the budget is set per project and composes with intention tracking", () => {
  const [execPlan] = generate("budget", ["intentions.enabled=true", "discipline.enabled=true", "discipline.budget=30 minutes"]);
  expect(execPlan).toContain("expect to take more than 30 minutes");
  expect(execPlan).not.toContain("2 hours");
  expect(execPlan).toContain("## Intention Tracking");
}, 60_000);

test("a budget that is not a duration is refused", () => {
  const { result } = run("invalid", ["intentions.enabled=false", "discipline.enabled=true", "discipline.budget=a while"]);
  expect(result.exitCode).not.toBe(0);
}, 60_000);
