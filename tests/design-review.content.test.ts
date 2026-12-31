import { expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

// Content that the shared design skill lint cannot know. The budgets, sections and links are the lint's.
const files = resolve(import.meta.dir, "../modules/design-review/files");
const read = (path: string) => readFileSync(join(files, path), "utf8");

test("each skill directory holds exactly its files", () => {
  expect(readdirSync(join(files, "design-review")).sort()).toEqual([
    "ATTRIBUTION.md", "CONFORMANCE.md", "CRITIQUE.md", "SCOPE.md", "SIGNALS.md", "SKILL.md", "SNAPSHOT.md",
  ]);
  expect(readdirSync(join(files, "design-stress")).sort()).toEqual([
    "SCENARIOS.md", "SHIFT.md", "SKILL.md", "STATES.md", "VIEWPORT.md",
    "measure.js", "stress.spec.ts.template", "stress.ts",
  ]);
});

test("design-review names the nine areas in the fixed order", () => {
  const text = read("design-review/SKILL.md").toLowerCase();
  const table = text.slice(text.indexOf("| area | owner |"));
  const areas = ["accessibility", "tokens", "components", "layout", "writing", "typography", "color", "surfaces", "motion"];
  const positions = areas.map((area) => table.indexOf(area));
  expect(positions).not.toContain(-1);
  expect(positions).toEqual([...positions].sort((a, b) => a - b));
});

test("VIEWPORT.md gives the reason for every banned fix", () => {
  const text = read("design-stress/VIEWPORT.md");
  for (const rule of [
    "hide-overflow", "hide-content", "shrink-text", "device-breakpoint", "block-zoom", "viewport-width-unit", "important",
  ]) expect(text).toContain(`| \`${rule}\` |`);
});

test("the spec template has one relative import, the line to rewrite", () => {
  const imports = [...read("design-stress/stress.spec.ts.template").matchAll(/from "(\.[^"]*)"/g)].map((match) => match[1]);
  expect(imports).toEqual(["./stress"]);
});
