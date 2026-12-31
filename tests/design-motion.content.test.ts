import { expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { relativeLinks } from "./support/design-skill-lint";

// Content that the shared design skill lint cannot know. The budgets, sections and links are the lint's.
const directory = resolve(import.meta.dir, "../modules/design-motion/files/design-motion");
const read = (name: string) => readFileSync(join(directory, name), "utf8");

test("SKILL.md lets the model invoke it, and links every file directly", () => {
  const text = read("SKILL.md");
  expect(text).toMatch(/^name: design-motion$/m);
  expect(text).not.toContain("disable-model-invocation");
  const links = relativeLinks(text);
  for (const name of readdirSync(directory)) if (name !== "SKILL.md") expect(links).toContain(name);
  expect(links).toContain("../design/REPORT.md");
});

// The other side of this agreement is the token seeds of the design-tokens module in
// mori://shinzui/seihou-modules. A change is made in both.
test("VALUES.md carries the starter motion tokens with their values", () => {
  const text = read("VALUES.md");
  for (const token of [
    "duration-fast: 120ms",
    "duration-base: 200ms",
    "duration-slow: 320ms",
    "duration-slower: 500ms",
    "ease-out: cubic-bezier(0.23, 1, 0.32, 1)",
    "ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)",
    "ease-sheet: cubic-bezier(0.32, 0.72, 0, 1)",
  ]) expect(text).toContain(token);
});

test("RULES.md defers feature status and reduced motion to their owners", () => {
  const text = read("RULES.md");
  expect(relativeLinks(text)).toContain("../design/MODERN-CSS.md");
  expect(text).toContain("base.css");
});

test("ENTER-EXIT.md names what React Aria Components sets", () => {
  const text = read("ENTER-EXIT.md");
  for (const name of ["data-entering", "data-exiting", "--trigger-anchor-point", "--disclosure-panel-height", "duration-fast"])
    expect(text).toContain(name);
});

test("REVIEW.md reports in the shared format and reads the stylesheet and the provider", () => {
  const text = read("REVIEW.md");
  expect(relativeLinks(text)).toContain("../design/REPORT.md");
  for (const name of ["base.css", "ThemeProvider"]) expect(text).toContain(name);
});

test("no file is templated", () => {
  for (const name of readdirSync(directory)) expect(read(name)).not.toContain("{{");
});
