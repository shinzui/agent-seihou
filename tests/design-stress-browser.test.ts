import { afterAll, beforeAll, expect, test } from "bun:test";
import { copyFileSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import type { ShiftReport, SweepReport } from "../modules/design-review/files/design-stress/stress";

// Runs the spec template under a real Playwright against fixture pages with known defects.
const playwright = process.env.DESIGN_STRESS_PLAYWRIGHT_DIR;
if (!playwright) throw new Error("Set DESIGN_STRESS_PLAYWRIGHT_DIR to a directory with @playwright/test and Chromium");

const root = resolve(import.meta.dir, "..");
const skill = join(root, "modules/design-review/files/design-stress");
const fixtures = join(root, "tests/fixtures/design-stress");
const names = ["clean", "overflow", "breakpoint", "container", "shift", "stable"];
let project = "";
let run: ReturnType<typeof Bun.spawnSync>;

const read = <T>(name: string) => JSON.parse(readFileSync(join(project, "reports", `${name}.json`), "utf8")) as T;
const failures = (name: string) => read<SweepReport>(name).failures;

beforeAll(() => {
  project = realpathSync(mkdtempSync(join(tmpdir(), "design-stress-")));
  writeFileSync(join(project, "package.json"), '{ "name": "design-stress-test", "private": true, "type": "module" }\n');
  symlinkSync(join(resolve(playwright), "node_modules"), join(project, "node_modules"));
  for (const file of ["stress.ts", "measure.js"]) copyFileSync(join(skill, file), join(project, file));
  copyFileSync(join(skill, "stress.spec.ts.template"), join(project, "fixtures.spec.ts"));
  writeFileSync(join(project, "playwright.config.ts"), `import { defineConfig, devices } from "@playwright/test"
export default defineConfig({
  testDir: ".",
  fullyParallel: true,
  reporter: "line",
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
})
`);
  run = Bun.spawnSync([join(project, "node_modules/.bin/playwright"), "test"], {
    cwd: project,
    env: {
      ...process.env,
      DESIGN_STRESS_DIR: project,
      DESIGN_STRESS_REPORT_DIR: join(project, "reports"),
      DESIGN_STRESS_TARGETS: JSON.stringify(
        names.map((name) => ({ name, path: pathToFileURL(join(fixtures, `${name}.html`)).href })),
      ),
    },
  });
}, 180_000);

afterAll(() => { if (project) rmSync(project, { recursive: true, force: true }); });

test("the run fails, because four fixtures are defective", () => {
  const output = `${run.stdout}${run.stderr}`;
  expect({ code: run.exitCode, output }).toMatchObject({ code: 1 });
  expect(output).toMatch(/\b4 failed\b/);
  expect(output).toMatch(/\b8 passed\b/);
});

test("the clean pages have no failing width", () => {
  for (const name of ["clean", "stable", "shift"]) expect(failures(name)).toEqual([]);
  expect(read<SweepReport>("clean").notes).toEqual([]);
});

test("a wide box fails from 320, and cut text is reported", () => {
  const [overflow, clipped, ...rest] = failures("overflow");
  expect(rest).toEqual([]);
  expect(overflow).toMatchObject({ kind: "overflow", from: 320, worstWidth: 320, worstPx: 280 });
  expect(overflow!.to).toBeLessThan(600);
  expect(overflow!.offenders[0]).toBe("#wide");
  expect(clipped).toMatchObject({ kind: "clipped", offenders: ["#label"] });
});

test("a defect that starts at a breakpoint is found at the breakpoint", () => {
  expect(read<SweepReport>("breakpoint").breakpoints).toEqual([700]);
  expect(failures("breakpoint")).toHaveLength(1);
  expect(failures("breakpoint")[0]).toMatchObject({ kind: "overflow", from: 700 });
});

test("a defect behind a container query is found through the crossing", () => {
  const report = read<SweepReport>("container");
  expect(report.crossings).toEqual([699, 700, 701]);
  expect(report.failures).toHaveLength(1);
  expect(report.failures[0]).toMatchObject({ kind: "overflow", from: 700, to: 701, worstPx: 10 });
  for (const width of [699, 720]) expect(report.measured).toContain(width);
});

test("a late insertion exceeds the shift budget and names the block it pushed", () => {
  const shift = read<ShiftReport>("shift-shifts");
  expect(shift.exceeded).toBe(true);
  const sources = shift.entries.flatMap((entry) => entry.sources);
  expect(sources.some((source) => source.startsWith("#content moved"))).toBe(true);
  expect(sources.some((source) => source.startsWith("#late"))).toBe(false);
  expect(read<ShiftReport>("stable-shifts").exceeded).toBe(false);
});
