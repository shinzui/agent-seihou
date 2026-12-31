import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import {
  budgets, collectionNames, designSkillModules, fixedSkillNames, ownedValues, protocolFiles,
  skillModuleNames, workspaceNames, type DesignSkill, type DesignSkillModule, type OwnedValue,
} from "./design-skills";

const frontmatterKeys = ["name", "description", "argument-hint", "user-invocable", "disable-model-invocation"];
const attributionAddresses = [
  "https://github.com/emilkowalski/skills", "https://github.com/jakubkrehel/skills", "https://github.com/pbakaus/impeccable",
];
const unfinishedMarks = ["/Users/", "TODO", "TBD", "FIXME"];
const attributionFile = "ATTRIBUTION.md";

export function filesUnder(root: string): string[] {
  return readdirSync(root, { withFileTypes: true }).flatMap(entry => {
    const path = join(root, entry.name);
    return entry.isDirectory() ? filesUnder(path) : [path];
  }).sort();
}

const isMarkdown = (path: string) => path.endsWith(".md");
const isFile = (path: string) => existsSync(path) && statSync(path).isFile();
const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Blanks the content of fenced code blocks, so that line numbers survive, and reports bare fences.
function withoutFences(text: string) {
  const bareFences: number[] = [];
  let fence: string | undefined;
  const lines = text.split("\n").map((line, index) => {
    const mark = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (fence === undefined && mark) {
      fence = mark[1];
      if (mark[2].trim() === "") bareFences.push(index + 1);
      return "";
    }
    if (fence !== undefined) {
      if (mark && mark[1].startsWith(fence) && mark[2].trim() === "") fence = undefined;
      return "";
    }
    return line;
  });
  return { prose: lines.join("\n"), bareFences };
}

const withoutCodeSpans = (prose: string) => prose.replace(/(`+)(?:(?!\1)[^\n])+?\1/g, "");
const codeSpans = (prose: string) => [...prose.matchAll(/`([^`\n]+)`/g)].map(match => match[1]);

// Targets of the relative Markdown links outside code, without their fragments.
export function relativeLinks(text: string) {
  return [...withoutCodeSpans(withoutFences(text).prose).matchAll(/\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)]
    .map(match => match[1])
    .filter(target => !/^[a-z][a-z0-9+.-]*:/i.test(target) && !target.startsWith("#"))
    .map(target => target.split("#")[0]);
}

function parseFrontmatter(text: string) {
  const block = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!block) return undefined;
  const values: Record<string, string> = {};
  const malformed: string[] = [];
  for (const line of block[1].split("\n")) {
    const pair = line.match(/^([a-z][a-z-]*):\s+(\S.*)$/);
    if (!pair || /^[>|]/.test(pair[2])) malformed.push(line);
    else values[pair[1]] = pair[2].replace(/^"(.*)"$/, "$1");
  }
  return { values, malformed, body: text.slice(block[0].length) };
}

// The text below a second-level heading, up to the next heading of the same or a higher level.
function section(prose: string, title: string) {
  const lines = prose.split("\n");
  const start = lines.findIndex(line => line.trim() === `## ${title}`);
  if (start < 0) return undefined;
  const length = lines.slice(start + 1).findIndex(line => /^#{1,2}\s/.test(line));
  return lines.slice(start + 1, length < 0 ? undefined : start + 1 + length).join("\n");
}

const cells = (row: string) => row.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).map(cell => cell.trim());

function finishTableErrors(body: string) {
  const rows = body.split("\n").filter(line => line.trim().startsWith("|")).map(cells);
  if (rows.length < 3) return ["its \"Before you finish\" section has no table with a header and at least one row"];
  const errors: string[] = [];
  if (rows[0].join("|") !== "Search for|Then check")
    errors.push("its \"Before you finish\" table must have the header \"Search for\" and \"Then check\"");
  for (const row of rows) {
    if (row.length !== 2) errors.push(`its "Before you finish" table has a row with ${row.length} cells instead of 2: ${row[0]}`);
  }
  for (const row of rows.slice(2)) {
    if (!/`[^`]+`/.test(row[0])) errors.push(`its "Before you finish" table has a left cell without a code span: ${row[0]}`);
  }
  return errors;
}

function namesIn(text: string, names: readonly string[]) {
  return names.filter(name => new RegExp(`(?<![\\w])${escapeRegExp(name)}(?![\\w])`, "i").test(text));
}

const carries = (text: string, value: string) =>
  new RegExp(`(?<![\\d.])${escapeRegExp(value)}(?!\\d)`).test(text);

export function lintDesignSkills(
  root: string,
  modules: DesignSkillModule[] = designSkillModules,
  owned: OwnedValue[] = ownedValues,
): string[] {
  const errors: string[] = [];
  const protocolDirectory = join(root, "modules/design-skills/files/design");
  const skillDirectories = new Map<string, { directory: string; skill: DesignSkill }>();

  for (const name of protocolFiles) {
    if (!isFile(join(protocolDirectory, name))) errors.push(`modules/design-skills/files/design/${name}: protocol file is missing`);
  }

  for (const { module, skills, attribution } of modules) {
    const files = join(root, "modules", module, "files");
    const at = (path: string) => relative(root, path);
    if (!existsSync(files)) {
      errors.push(`modules/${module}/files: directory is missing`);
      continue;
    }
    for (const entry of readdirSync(files, { withFileTypes: true })) {
      if (!skills.some(skill => skill.name === entry.name)) errors.push(`${at(join(files, entry.name))}: not a registered skill`);
    }
    for (const skill of skills) {
      const directory = join(files, skill.name);
      if (!isFile(join(directory, "SKILL.md"))) {
        errors.push(`${at(directory)}: registered skill has no SKILL.md`);
        continue;
      }
      skillDirectories.set(skill.name, { directory, skill });
      errors.push(...lintSkill(directory, skill, at, protocolDirectory));
    }
    errors.push(...lintAttribution(files, attribution, skills, at));
  }

  for (const { value, owner } of owned) {
    const home = skillDirectories.get(owner);
    for (const [name, { directory, skill }] of skillDirectories) {
      if (name === owner || skill.draft) continue;
      for (const path of filesUnder(directory).filter(isMarkdown)) {
        if (path === join(protocolDirectory, "FLOOR.md")) continue;
        if (carries(readFileSync(path, "utf8"), value))
          errors.push(`${relative(root, path)}: states "${value}", which belongs to ${owner}`);
      }
    }
    if (home?.skill.draft) continue;
    if (!home || !filesUnder(home.directory).filter(isMarkdown).some(path => carries(readFileSync(path, "utf8"), value)))
      errors.push(`${owner}: owns "${value}" but does not state it`);
  }
  return errors;
}

function lintSkill(directory: string, skill: DesignSkill, at: (path: string) => string, protocolDirectory: string) {
  const errors: string[] = [];
  const skillPath = join(directory, "SKILL.md");
  const frontmatter = parseFrontmatter(readFileSync(skillPath, "utf8"));
  if (!frontmatter) errors.push(`${at(skillPath)}: no frontmatter`);
  else {
    const { values, malformed } = frontmatter;
    for (const line of malformed) errors.push(`${at(skillPath)}: frontmatter line is not a one-line key and value: ${line}`);
    for (const key of Object.keys(values)) {
      if (!frontmatterKeys.includes(key)) errors.push(`${at(skillPath)}: unknown frontmatter key ${key}`);
    }
    if (values.name !== skill.name) errors.push(`${at(skillPath)}: frontmatter name "${values.name}" differs from its directory "${skill.name}"`);
    if (!(fixedSkillNames as readonly string[]).includes(values.name ?? "")) errors.push(`${at(skillPath)}: "${values.name}" is not one of the fixed skill names`);
    const length = values.description?.length ?? 0;
    if (length < 60 || length > 400) errors.push(`${at(skillPath)}: description has ${length} characters, outside 60 to 400`);
  }
  if (skill.draft) return errors;

  const links = new Map<string, string[]>();
  let total = 0;
  for (const path of filesUnder(directory)) {
    const text = readFileSync(path, "utf8");
    const where = at(path);
    const isAttribution = basename(path) === attributionFile;

    for (const mark of unfinishedMarks) if (text.includes(mark)) errors.push(`${where}: contains ${mark}`);
    if (!isAttribution) for (const name of namesIn(text, collectionNames)) errors.push(`${where}: names the reference collection "${name}"`);
    for (const name of namesIn(text.replace(/mori:\/\/[\w./#-]+/g, ""), workspaceNames)) errors.push(`${where}: names the workspace product "${name}"`);
    if (!isMarkdown(path)) continue;

    const { prose, bareFences } = withoutFences(text);
    for (const line of bareFences) errors.push(`${where}:${line}: code fence has no language`);
    const headings = prose.split("\n").filter(line => /^#\s/.test(line)).length;
    if (headings !== 1) errors.push(`${where}: has ${headings} first-level headings instead of 1`);

    links.set(path, relativeLinks(text).flatMap(target => {
      const protocol = target.match(/^\.\.\/design\/([^/]+)$/)?.[1];
      if (protocol !== undefined && (protocolFiles as readonly string[]).includes(protocol)) {
        if (!isFile(join(protocolDirectory, protocol))) errors.push(`${where}: link ${target} does not resolve`);
        return [];
      }
      const resolved = resolve(dirname(path), target);
      if (relative(directory, resolved).startsWith("..")) {
        errors.push(`${where}: link ${target} leaves the skill directory`);
        return [];
      }
      if (!isFile(resolved)) {
        errors.push(`${where}: link ${target} does not resolve`);
        return [];
      }
      return [resolved];
    }));

    for (const span of codeSpans(prose)) {
      if (!/^design(-[a-z0-9]+)+$/.test(span)) continue;
      if (![...fixedSkillNames, ...skillModuleNames, "design-tokens", "design-lint"].includes(span))
        errors.push(`${where}: \`${span}\` is not a known skill or module name`);
    }
    if (isAttribution) continue;

    const bytes = Buffer.byteLength(text);
    total += bytes;
    const budget = basename(path) === "SKILL.md" ? (skill.kind === "entry" ? budgets.entrySkill : budgets.skill)
      : path === join(protocolDirectory, "FLOOR.md") ? budgets.floor
      : dirname(path) === protocolDirectory ? budgets.protocol : budgets.reference;
    if (bytes > budget) errors.push(`${where}: ${bytes} bytes, over its budget of ${budget}`);

    errors.push(...sectionErrors(path, prose, skill).map(error => `${where}: ${error}`));
  }
  if (total > budgets.directory) errors.push(`${at(directory)}: ${total} bytes of Markdown, over its budget of ${budgets.directory}`);

  const direct = links.get(skillPath) ?? [];
  const reachable = new Set([skillPath, ...direct, ...direct.flatMap(path => links.get(path) ?? [])]);
  for (const path of filesUnder(directory)) {
    if (!reachable.has(path)) errors.push(`${at(path)}: not reachable by links from SKILL.md`);
  }
  if (skill.kind === "entry") {
    const spans = codeSpans(withoutFences(readFileSync(skillPath, "utf8")).prose);
    for (const name of fixedSkillNames) if (!spans.includes(name)) errors.push(`${at(skillPath)}: the entry skill does not name \`${name}\``);
  }
  return errors;
}

function sectionErrors(path: string, prose: string, skill: DesignSkill) {
  const errors: string[] = [];
  const isSkillFile = basename(path) === "SKILL.md";
  const requireSection = (title: string) => {
    const body = section(prose, title);
    if (body === undefined) errors.push(`has no "${title}" section`);
    return body;
  };
  if (isSkillFile && skill.kind !== "procedure") {
    const body = requireSection("Reporting");
    if (body !== undefined && !relativeLinks(body).some(target => basename(target) === "REPORT.md"))
      errors.push("its \"Reporting\" section does not link to REPORT.md");
  }
  if (isSkillFile && skill.kind === "domain") requireSection("What counts as a finding");
  if (isSkillFile && skill.kind === "procedure") requireSection("What this changes");
  if (skill.kind === "domain") {
    const body = requireSection("Before you finish");
    if (body !== undefined) errors.push(...finishTableErrors(body));
  }
  return errors;
}

function lintAttribution(files: string, attribution: string, skills: DesignSkill[], at: (path: string) => string) {
  const path = join(files, attribution);
  if (!isFile(path)) return [`${at(path)}: attribution file is missing`];
  const errors: string[] = [];
  const text = readFileSync(path, "utf8");
  for (const part of [...attributionAddresses, "MIT", "Apache-2.0"]) if (!text.includes(part)) errors.push(`${at(path)}: does not mention ${part}`);
  const skillPath = join(dirname(path), "SKILL.md");
  const draft = skills.find(skill => skill.name === basename(dirname(path)))?.draft;
  if (!draft && isFile(skillPath)) {
    const lastLine = readFileSync(skillPath, "utf8").trimEnd().split("\n").at(-1) ?? "";
    if (!relativeLinks(lastLine).includes(basename(path))) errors.push(`${at(skillPath)}: its last line does not link to ${basename(path)}`);
  }
  return errors;
}
