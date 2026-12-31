import { afterAll, expect, test } from "bun:test";
import { appendFileSync, cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { budgets, designSkillModules, type DesignSkillModule, type OwnedValue } from "./support/design-skills";
import { lintDesignSkills } from "./support/design-skill-lint";

const producer = resolve(import.meta.dir, "..");
const area = mkdtempSync(join(tmpdir(), "agent-seihou-design-skill-lint-"));
afterAll(() => rmSync(area, { recursive: true, force: true }));

test("every design skill in this repository follows the conventions", () => {
  expect(lintDesignSkills(producer)).toEqual([]);
});

// The mutations run on a copy of modules/design-skills beside a synthetic second module, so that they
// do not depend on how finished the real skills are.
const synthetic: DesignSkillModule = {
  module: "design-motion",
  requires: ["agent-gitignore", "design-skills"],
  attribution: "design-motion/ATTRIBUTION.md",
  skills: [{ name: "design-motion", kind: "domain" }],
};
const modules = [designSkillModules.find(entry => entry.module === "design-skills")!, synthetic];
const owned: OwnedValue[] = [{ value: "7 by 9", owner: "design-motion" }];

const finishTable = "## Before you finish\n\n| Search for | Then check |\n| --- | --- |\n| `alpha` | It is the first letter. |\n";
const skillText = `---
name: design-motion
description: "A synthetic domain skill that conforms to every convention, used only by the mutation tests."
user-invocable: true
---

# Synthetic

This skill exists to be broken. Use it in tests.

## What counts as a finding

Exact values are findings when missed. A box is 7 by 9.

Read [details](details.md) when a detail matters.

${finishTable}
## Reporting

Report as [REPORT.md](../design/REPORT.md) defines.

Sources are listed in [ATTRIBUTION.md](ATTRIBUTION.md).
`;
const attributionText = `# Attribution

- https://github.com/emilkowalski/skills, MIT
- https://github.com/jakubkrehel/skills, MIT
- https://github.com/pbakaus/impeccable, Apache-2.0
`;

let trees = 0;
const design = "modules/design-skills/files/design";
const motion = "modules/design-motion/files/design-motion";

function tree() {
  const root = join(area, `tree-${trees += 1}`);
  mkdirSync(join(root, motion), { recursive: true });
  cpSync(join(producer, "modules/design-skills"), join(root, "modules/design-skills"), { recursive: true });
  writeFileSync(join(root, motion, "SKILL.md"), skillText);
  writeFileSync(join(root, motion, "details.md"), `# Details\n\nOne detail.\n\n${finishTable}`);
  writeFileSync(join(root, motion, "ATTRIBUTION.md"), attributionText);
  expect(lintDesignSkills(root, modules, owned)).toEqual([]);
  return root;
}

function replace(path: string, from: string, to: string) {
  const text = readFileSync(path, "utf8");
  expect(text).toContain(from);
  writeFileSync(path, text.replace(from, to));
}

function mutation(name: string, breakIt: (root: string) => void, expected: string) {
  test(`the lint reports ${name}`, () => {
    const root = tree();
    breakIt(root);
    expect(lintDesignSkills(root, modules, owned).filter(error => error.includes(expected))).toHaveLength(1);
  });
}

test("a protocol link from another module resolves", () => { tree(); });

mutation("a frontmatter name that differs from its directory",
  root => replace(join(root, motion, "SKILL.md"), "name: design-motion", "name: design-review"),
  "frontmatter name \"design-review\" differs from its directory");
mutation("an unknown frontmatter key",
  root => replace(join(root, motion, "SKILL.md"), "user-invocable: true", "model: any"),
  "unknown frontmatter key model");
mutation("a description outside its length",
  root => replace(join(root, motion, "SKILL.md"), "A synthetic domain skill that conforms to every convention, used only by the mutation tests.", "Too short."),
  "description has 10 characters");
mutation("an unregistered skill directory",
  root => { mkdirSync(join(root, "modules/design-motion/files/design-extra")); },
  "design-extra: not a registered skill");
mutation("a link into another skill's reference file",
  root => appendFileSync(join(root, motion, "details.md"), "\nSee [color](../design-craft/color.md).\n"),
  "link ../design-craft/color.md leaves the skill directory");
mutation("a link to design that is not a protocol file",
  root => appendFileSync(join(root, motion, "details.md"), "\nSee [it](../design/SKILL.md).\n"),
  "link ../design/SKILL.md leaves the skill directory");
mutation("a link that does not resolve",
  root => appendFileSync(join(root, motion, "details.md"), "\nSee [it](missing.md).\n"),
  "link missing.md does not resolve");
mutation("a file that nothing links",
  root => writeFileSync(join(root, motion, "helper.ts"), "export {};\n"),
  "helper.ts: not reachable");
mutation("a FLOOR.md past its budget",
  root => appendFileSync(join(root, design, "FLOOR.md"), "x".repeat(budgets.floor)),
  `FLOOR.md: `);
mutation("a missing \"Before you finish\" section",
  root => replace(join(root, motion, "details.md"), finishTable, ""),
  "details.md: has no \"Before you finish\" section");
mutation("a table with three columns",
  root => replace(join(root, motion, "details.md"), "| `alpha` | It is the first letter. |", "| `alpha` | It is the first letter. | Extra |"),
  "a row with 3 cells instead of 2");
mutation("a left cell without a code span",
  root => replace(join(root, motion, "details.md"), "`alpha`", "alpha"),
  "a left cell without a code span");
mutation("a missing \"What counts as a finding\" section",
  root => replace(join(root, motion, "SKILL.md"), "## What counts as a finding", "## Findings"),
  "has no \"What counts as a finding\" section");
mutation("a \"Reporting\" section without its link",
  root => replace(join(root, motion, "SKILL.md"), "[REPORT.md](../design/REPORT.md)", "usual"),
  "does not link to REPORT.md");
mutation("a code fence with no language",
  root => appendFileSync(join(root, motion, "details.md"), "\n```\ncode\n```\n"),
  "code fence has no language");
mutation("a reference collection named in a skill file",
  root => appendFileSync(join(root, motion, "details.md"), "\nAs Impeccable says.\n"),
  "names the reference collection \"impeccable\"");
mutation("a workspace product named in a skill file",
  root => appendFileSync(join(root, motion, "details.md"), "\nAs in Kasane.\n"),
  "names the workspace product \"Kasane\"");
mutation("an unfinished mark",
  root => appendFileSync(join(root, motion, "details.md"), "\nTODO\n"),
  "contains TODO");
mutation("an unknown design skill name",
  root => appendFileSync(join(root, motion, "details.md"), "\nUse `design-polish`.\n"),
  "`design-polish` is not a known skill or module name");
mutation("an owned value outside its owner",
  root => appendFileSync(join(root, design, "STACK.md"), "\nA box is 7 by 9.\n"),
  "STACK.md: states \"7 by 9\", which belongs to design-motion");
mutation("an owned value removed from its owner",
  root => replace(join(root, motion, "SKILL.md"), "7 by 9", "small"),
  "design-motion: owns \"7 by 9\" but does not state it");
mutation("an entry skill that stops naming a sibling",
  root => {
    const path = join(root, design, "SKILL.md");
    writeFileSync(path, readFileSync(path, "utf8").replaceAll("`design-explore`", "exploration"));
  },
  "the entry skill does not name `design-explore`");
mutation("a missing protocol file",
  root => rmSync(join(root, design, "REPORT.md")),
  "design/REPORT.md: protocol file is missing");
mutation("an attribution that is not on the last line",
  root => appendFileSync(join(root, motion, "SKILL.md"), "\nOne more line.\n"),
  "its last line does not link to ATTRIBUTION.md");
mutation("an attribution without a license",
  root => replace(join(root, motion, "ATTRIBUTION.md"), "Apache-2.0", "a license"),
  "does not mention Apache-2.0");

test("a workspace product inside a mori URI, and an owned value in FLOOR.md, are accepted", () => {
  const root = tree();
  appendFileSync(join(root, motion, "details.md"), "\nSee mori://shinzui/kasane.\n");
  appendFileSync(join(root, design, "FLOOR.md"), "\nA box is 7 by 9.\n");
  expect(lintDesignSkills(root, modules, owned)).toEqual([]);
});

test("a support file that is not Markdown is accepted when it is linked", () => {
  const root = tree();
  mkdirSync(dirname(join(root, motion, "scripts/measure.ts")), { recursive: true });
  writeFileSync(join(root, motion, "scripts/measure.ts"), "// support\n".repeat(2000));
  appendFileSync(join(root, motion, "details.md"), "\nRun [the script](scripts/measure.ts).\n");
  expect(lintDesignSkills(root, modules, owned)).toEqual([]);
});

test("a draft skill is checked for structure and frontmatter only", () => {
  const root = tree();
  const draft = [modules[0], { ...synthetic, skills: [{ name: "design-motion", kind: "domain", draft: true } as const] }];
  writeFileSync(join(root, motion, "SKILL.md"), `${skillText.split("# Synthetic")[0]}# Placeholder\n`);
  expect(lintDesignSkills(root, modules, owned)).not.toEqual([]);
  expect(lintDesignSkills(root, draft, owned)).toEqual([]);
});
