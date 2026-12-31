// The one place that lists the design skill modules. The lint in design-skill-lint.ts and the
// generation test in ../design-skills.test.ts both read it. A later skill module appends one entry
// to designSkillModules, may append rows to ownedValues, and changes nothing else here.
// The conventions are described in docs/guides/design-skill-authoring.md.

export const fixedSkillNames = [
  "design", "design-craft", "design-a11y", "design-motion", "design-review",
  "design-stress", "design-brief", "design-explore", "design-system",
] as const;

export const skillModuleNames = [
  "design-skills", "design-motion", "design-review", "design-direction", "design-system-skills",
] as const;

export const protocolFiles = ["CONTEXT.md", "FLOOR.md", "STACK.md", "MODERN-CSS.md", "REPORT.md"] as const;

// Bytes, for Markdown files only. ATTRIBUTION.md and non-Markdown support files are outside the budgets.
export const budgets = { entrySkill: 7000, skill: 6000, floor: 5000, protocol: 9000, reference: 9000, directory: 48000 };

// Products of this workspace that no skill file may name, except inside a mori:// URI.
export const workspaceNames = ["Kasane", "Hiroba", "Kikan"] as const;

// Reference collections and their authors, which only ATTRIBUTION.md may name.
export const collectionNames = [
  "emilkowalski", "Emil Kowalski", "jakubkrehel", "Jakub Krehel", "pbakaus", "impeccable",
] as const;

export type DesignSkill = {
  name: (typeof fixedSkillNames)[number];
  kind: "entry" | "domain" | "procedure";
  // A placeholder: the lint checks only its structure and frontmatter.
  draft?: boolean;
};

export type DesignSkillModule = {
  module: (typeof skillModuleNames)[number];
  // Modules copied into the test project first, in order.
  requires: string[];
  skills: DesignSkill[];
  // Path under files/, for example "design/ATTRIBUTION.md".
  attribution: string;
};

export type OwnedValue = { value: string; owner: (typeof fixedSkillNames)[number] };

export const ownedValues: OwnedValue[] = [
  { value: "4.5:1", owner: "design-a11y" },
  { value: "3:1", owner: "design-a11y" },
  { value: "24 by 24", owner: "design-a11y" },
];

export const designSkillModules: DesignSkillModule[] = [
  {
    module: "design-skills",
    requires: ["agent-gitignore"],
    attribution: "design/ATTRIBUTION.md",
    skills: [
      { name: "design", kind: "entry" },
      { name: "design-craft", kind: "domain" },
      { name: "design-a11y", kind: "domain" },
    ],
  },
  {
    module: "design-motion",
    requires: ["agent-gitignore", "design-skills"],
    attribution: "design-motion/ATTRIBUTION.md",
    skills: [{ name: "design-motion", kind: "domain" }],
  },
  {
    module: "design-review",
    requires: ["agent-gitignore", "design-skills"],
    attribution: "design-review/ATTRIBUTION.md",
    skills: [
      { name: "design-review", kind: "procedure" },
      { name: "design-stress", kind: "procedure" },
    ],
  },
  {
    module: "design-direction",
    requires: ["agent-gitignore", "design-skills"],
    attribution: "design-brief/ATTRIBUTION.md",
    skills: [
      { name: "design-brief", kind: "procedure" },
      { name: "design-explore", kind: "procedure" },
    ],
  },
  {
    module: "design-system-skills",
    requires: ["agent-gitignore", "design-skills"],
    attribution: "design-system/ATTRIBUTION.md",
    skills: [{ name: "design-system", kind: "procedure" }],
  },
];
