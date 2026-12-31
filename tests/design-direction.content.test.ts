import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { relativeLinks } from "./support/design-skill-lint";

// Content that the shared design skill lint cannot know. The budgets, sections and links are the lint's.
const files = resolve(import.meta.dir, "../modules/design-direction/files");
const read = (path: string) => readFileSync(join(files, path), "utf8");
const frontmatter = (path: string) => read(path).split("---\n")[1] ?? "";

test("only a person can start design-explore", () => {
  expect(frontmatter("design-explore/SKILL.md")).toMatch(/^disable-model-invocation: true$/m);
  expect(frontmatter("design-brief/SKILL.md")).not.toContain("disable-model-invocation");
});

test("design-brief links the format file and its four modes", () => {
  const links = relativeLinks(read("design-brief/SKILL.md"));
  for (const link of ["../design/CONTEXT.md", "INIT.md", "BRIEF.md", "DOCUMENT.md", "LEARN.md"]) expect(links).toContain(link);
});

test("PICKER.md holds one tsx block that compiles and one css block", () => {
  const fences = /```([a-z]+)\n([\s\S]*?)\n```/g;
  const blocks = [...read("design-explore/PICKER.md").matchAll(fences)].map((match) => [match[1], match[2]!] as const);
  expect(blocks.map(([language]) => language)).toEqual(["tsx", "css"]);
  const [tsx, css] = blocks.map(([, source]) => source);
  new Bun.Transpiler({ loader: "tsx" }).transformSync(tsx!);
  for (const text of ["export function ExplorePicker", "export function useExploreVariant", "import.meta.env.DEV", "__variant"])
    expect(tsx).toContain(text);
  expect(css).toContain("color-scheme: light dark");
});

test("VARIANTS.md finds the ignore file with a command, which also works in a linked worktree", () => {
  expect(read("design-explore/VARIANTS.md")).toContain("git rev-parse --git-path info/exclude");
});
