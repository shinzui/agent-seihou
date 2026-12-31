import { expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

// Content that the shared design skill lint cannot know. The budgets, sections and links are the lint's.
const files = resolve(import.meta.dir, "../modules/design-system-skills/files/design-system");
const read = (name: string) => readFileSync(join(files, name), "utf8");

test("the skill directory holds exactly its files", () => {
  expect(readdirSync(files).sort()).toEqual([
    "ATTRIBUTION.md", "CONTRACT.md", "CORRECTIONS.md", "MODE-COMPONENT.md", "MODE-CONSUME.md",
    "MODE-RELEASE.md", "MODE-TOKENS.md", "SKILL.md",
  ]);
});

test("CORRECTIONS.md cites the friction entry behind each component correction", () => {
  const text = read("CORRECTIONS.md");
  for (const handle of [
    "mori://shinzui/hiroba/okf/friction-log/concepts/FRIC-4",
    "mori://shinzui/hiroba/okf/friction-log/concepts/FRIC-5",
    "mori://shinzui/hanmoto-ui/okf/friction-log/concepts/FRIC-2",
    "mori://shinzui/en-ui/okf/friction-log/concepts/FRIC-1",
    "mori://shinzui/kansoku-ui/okf/friction-log/concepts/FRIC-3",
    "mori://shinzui/mori-ui/okf/friction-log/concepts/FRIC-1",
  ]) expect(text).toContain(handle);
});

test("every row of the definition of done names a command or a search", () => {
  const text = read("MODE-COMPONENT.md");
  const section = text.slice(text.indexOf("## Definition of done"));
  const rows = section.split("\n").filter((line) => line.startsWith("|")).slice(2);
  expect(rows.length).toBeGreaterThan(8);
  for (const row of rows) expect(row.split("|")[1]).toMatch(/`[^`]+`/);
});
