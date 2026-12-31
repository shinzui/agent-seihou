---
id: 7
slug: add-the-design-system-workflow-skill-for-tokens-components-and-consumers
title: "Add the design-system workflow skill for tokens, components and consumers"
kind: exec-plan
created_at: 2026-12-30T22:55:08Z
master_plan: "docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md"
provenance:
  created_by:
    model: "claude-fable-5-2"
    harness: "claude-code"
    at: 2026-12-30T22:55:08Z
  revisions:
    - model: "claude-fable-5-2"
      harness: "claude-code"
      at: 2026-12-31T01:20:11Z
      mode: "update"
      note: "Pre-implementation review applied: scratch justfile before EP-11, fixture badge and page for the trials, mori handles kept under the lint exemption, description within 400 characters, registration in Milestone 1"
    - model: "claude-opus-5-6"
      harness: "claude-code"
      at: 2026-12-31T03:37:39Z
      mode: "implement"
      note: "Implementing EP-9: module design-system-skills"
---

# Add the design-system workflow skill for tokens, components and consumers

This ExecPlan is a living document. The sections Progress, Surprises & Discoveries,
Decision Log, and Outcomes & Retrospective must be kept up to date as work proceeds.
If durable project context changes, update or create ADRs in docs/adr/ in the same change.
Record friction met while implementing in the friction-log bundle as it occurs (see FRICTION.md).
Implement this plan from its first milestone to its last without stopping for confirmation
between milestones. Pause only for something that needs the user's judgment, such as a
material deviation from this plan.


## Purpose / Big Picture

Adding a token or a component to a design system has been done by hand in every project, from memory, with a different result each time. The same upstream component defects were found and fixed separately in four repositories. After this change, a project that installs the Seihou module `design-system-skills` has one agent skill, `design-system`, that carries the whole workflow.

An agent that loads the skill can do four things the same way every time. It can add or change a design token: a palette step, a role, a domain meaning or a non-color value, with the naming rules, the contrast check and the version bump that go with it. It can add a component: fetch it from the shadcn React Aria base, apply the corrections that base is known to need, make it conform to the tokens, write its examples, add its lint contract, and verify the result against a written definition of done, which includes that the registry build derives an item for it. It can release the tokens package and the component registry. And in an application that consumes a design system, it can check the wiring, pull an update, and turn a need the system does not meet into a request instead of a local patch.

To see it working, generate a scratch design system from the scaffolding modules, start a new agent session in it, and ask for a new role and a Switch component. The token build passes its contrast gate with the new role in the generated stylesheet, the Switch arrives with its label outside the track, the lint is clean, and the registry check installs the new item into a scratch consumer and type-checks it.


## Progress

- [x] Milestone 1: the facts this skill states about the scaffolding modules are verified against those modules as built and recorded in this plan, and `modules/design-system-skills` generates the linked skill `design-system` with placeholder bodies, is registered with the design skill tests as a draft procedure skill, and is listed in `seihou-registry.dhall`.
- [x] Milestone 2: `CONTRACT.md` and the tokens mode are written, and their statements about paths, names and scripts match the verified facts.
- [x] Milestone 3: the component mode and `CORRECTIONS.md` are written, with all six cited friction handles present, which `tests/design-system-skills.content.test.ts` asserts, and a definition of done whose every row can be checked by a search or a command.
- [x] Milestone 4: the release and consume modes are written, and the skill passes the design skill lint without its draft flag.
- [x] Milestone 5: the four trials in Validation and Acceptance pass in scratch projects generated from the scaffolding modules through disposable local Seihou registries.
- [x] Milestone 6: the module is published in `mori.dhall`, `README.md` and the regenerated `okf-docs/` bundle, and the publication checks pass.


## Surprises & Discoveries

- Verified facts, 2026-12-30, from the five modules as built and from a design system generated from them. They match this plan except here. The role of an author is recognized by `scripts/registry/`, because the documentation application can be turned off. The prefix is written in `tokens/tokens.config.json`. A pairing may also name its schemes with the key `themes`. The token toolchain's own tests are in `packages/tokens/test/toolchain/`. The consumer's default and only supported origin is a local checkout; the record defines the kind `github` and the script refuses it. The synchronization also refuses an origin whose packages are not installed or that is not at `origin.ref`. Until the first `tokens:release`, `release.json` holds no contents and nothing is checked. The starter's lightness steps are closer together at the light end than this plan's numbers for a ramp, so the skill tells the agent to take the lightness of each step from the ramps the project has.
- A stock component needs three corrections that this plan did not know: the import of `cn`, the missing `lucide-react`, and the `dark:` color utilities, which stand in most stock files and paint combinations nobody measured. Nothing in the gate reports the last one. `CORRECTIONS.md` has them with the others.
- The first trial of a synchronization showed that a comment above the first import of a component does not reach the consumer: shadcn 4.24.1 drops it while it installs the file, although the published item holds it. A comment below the imports survives. The header therefore stands below the imports, and begins with the fixed words `// Origin:` so that a search finds it.
- The first component trial found three more weaknesses of the stock classes with the starter tokens, now in `CORRECTIONS.md`: a focus ring at half strength, a `primary` fill as the only sign of a selected control on a dark page, and a hover class that wins over a selected one, because shadcn's state variants add no specificity. It also found that shadcn's stylesheet 4.24.1 no longer matches `data-active="false"`, so the sidebar entry says so.
- `seihou run` treats the first module it is given as the primary one, so the command in Concrete Steps reports the cycle `design-tokens -> ui-registry`. Name `ui-registry` first: `seihou run ui-registry -m design-tokens -m design-lint -m ui-package -m design-system-skills`.


## Decision Log

- Decision: One skill with four modes, one instruction file per mode, and one shared contract file.
  Rationale: The four procedures act on the same files and obey the same rules about what is generated, what is managed and what belongs to the project. A single entry file routes by the request and by the repository's role, and loads only the mode it needs.
  Date: 2026-12-30

- Decision: The skill detects the repository's role from files and takes no module variable for it.
  Rationale: The MasterPlan forbids templating skill text with project values, so that the managed files are identical in every project and `seihou update` merges cleanly. The role is unambiguous on disk: a repository that owns tokens has `tokens/`, one that publishes has `apps/docs` and the registry scripts under `scripts/registry/`, and a consumer has `vendor/<prefix>.source.json`. The generated `registry.json` is not a marker, because it is not committed.
  Date: 2026-12-30

- Decision: A component's origin and the corrections applied to it are recorded in a comment at the top of the component file.
  Rationale: Kasane recorded corrections in the plan that made them, which a later refresh has to go and find. A header travels with the file, including through the component registry into consumers, and makes a refresh from upstream a reviewable diff against a stated baseline. No shared file has to be invented for it.
  Date: 2026-12-30

- Decision: The list of known upstream corrections is a managed file of this skill. A correction that any design system on this base would need is proposed upstream for that list; a correction specific to one system stays in that system's component header.
  Rationale: The six cited friction entries are the same few defects found repeatedly. One maintained list, delivered by `seihou update`, is how each is fixed once.
  Date: 2026-12-30

- Decision: The skill never scaffolds. Setting up a design system or a consumer is done by the scaffolding modules; the skill verifies that wiring and operates on it.
  Rationale: Scaffolding is deterministic and belongs to Seihou modules, which can be updated. A skill that also writes scaffolding would be a second, drifting source of the same files.
  Date: 2026-12-30

- Decision: The first milestone verifies every path, script name and file name against the modules as built before any skill text is written.
  Rationale: This plan was drafted while the scaffolding modules were only specified. A workflow skill that names a command that does not exist is worse than none, so the built modules are the authority and this plan's descriptions are the expectation to check.
  Date: 2026-12-30

- Decision: The skill's text names no product of this workspace. The six friction handles stay in `CORRECTIONS.md` as `mori://` URIs, and `tests/design-system-skills.content.test.ts` asserts that each is present by reading the source file. This plan writes no generation test.
  Rationale: The design skill lint rejects a workspace product name in a skill file and exempts a `mori://` URI, so a handle is the one form in which a source can be cited. The generation test from the first prerequisite already covers every registered module, and a test that reads sources needs no Seihou binary.
  Date: 2026-12-30

- Decision: The component mode adds no registry item by hand. It makes the file derivable and records only a title and a description in the registry configuration.
  Rationale: The registry module derives one item per component file and reads its dependencies from the imports. A hand-written item would be a second list to keep in step, which is the drift the derivation removes.
  Date: 2026-12-30

- Decision: The module's entry in `seihou-registry.dhall` is added in Milestone 1, and the trials run their gate through a scratch `justfile`.
  Rationale: `seihou install` refuses a module name that the cloned registry does not list, and the trials of Milestone 5 install from a clone, so the entry cannot wait for the publication milestone. The root `check` script and the `justfile` come from a module that a later plan creates, so until then a scratch project has no `just check` unless this plan writes one.
  Date: 2026-12-30

- Decision: The skill was written in one step, without the draft stage of Milestone 1. The content test and the lint ran first against the registration alone and failed, and all catalog entries were added with the module.
  Rationale: The facts were checked against a generated project before the text was written, so placeholder files would have proven nothing that the tests do not prove with the final ones.
  Date: 2026-12-30

- Decision: `dark:` color utilities are removed from every fetched component and not only reported.
  Rationale: `STACK.md` already rules them out, a role has a value for each scheme, and a dark-only tint is a combination the contrast gate never saw.
  Date: 2026-12-30


## Outcomes & Retrospective

Completed on 2026-12-30. The module `design-system-skills` 0.1.0 is in the registry of this repository, and its skill `design-system` carries the four workflows this plan set out.

The trials ran as non-interactive sessions of `claude -p` in projects generated from clones of both registries, each trial in its own copy. All passed the commands in Validation and Acceptance.

- Trial one added the role `editing` on rung two of the ladder, with eleven pairings. The gate rejected its first step in the dark scheme and the session moved to the next one.
- Trial two could not use the lightest gray that was asked for. The session added one step between two others and reported the ratios. The toolchain, the pairings and the thresholds were untouched.
- Trial three added a Switch with its label outside the track, eight examples and a behavior test. `registry:check` installed it over the network. This run did not walk the definition of done row by row, so the text now asks for the table in the report.
- Trial four left the Badge as it was and printed a request addressed to the location in the record. A second session then brought the Switch over with `--add switch`.
- A fifth trial, not in the plan, asked for a Checkbox after `CORRECTIONS.md` had grown. The session applied the new entries by name.

The position of the header comment changed after the fifth trial. It was proven by a synchronization run by hand, and no session has written a header in the new position yet. No session could look at its component in a browser, because starting one needed a permission the trials did not grant.

The most useful result is the list of corrections. The plan started with six from friction logs, and generating a real system and letting a session work in it more than doubled them. Most of the additions are things no check reports.

The rule about a component's origin and the maintained list is now [ADR 4](../adr/4-record-a-components-origin-and-corrections-in-its-own-file.md). No friction entry was recorded in this repository: the defects belong to shadcn and are in the list.


## Context and Orientation

This repository, `mori://shinzui/agent-seihou`, at `/Users/shinzui/Keikaku/bokuno/agent-seihou`, is a registry for Seihou (`mori://shinzui/seihou`), a tool that generates project files from declarative packages. A Seihou module is a directory with a `module.dhall` definition and a `files/` directory of sources; `seihou run <module>` executes its steps in the current project. The `copy` strategy writes a file unchanged, and the `symlink` strategy with `lifecycle = Some "checkout"` records a link that `seihou sync` restores in a fresh clone. A file has a lifecycle. A managed file is owned by its module, and `seihou update` merges a newer release into it while keeping local edits. A seed file is created once and then belongs to the project. A skill is a directory with a `SKILL.md` whose frontmatter gives a name and a description; it is generated to `agents/skills/<name>/` and linked into `.claude/skills/`, `.codex/skills/` and `.agents/skills/`. `modules/technical-docs/module.dhall` and `tests/technical-docs.test.ts` are the closest existing module and test. `seihou-registry.dhall`, `mori.dhall`, `README.md` and the generated `okf-docs/` bundle are the catalog files every new module is added to. Mori is the user's project registry; a `mori://` URI names a project or an artifact in another repository, and `mori path <uri>` resolves a project to its checkout.

This plan is one child of the MasterPlan at `docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md`. That initiative builds a family of design skills in this repository and a set of scaffolding modules in `mori://shinzui/seihou-modules`, at `/Users/shinzui/Keikaku/bokuno/seihou-modules`. This plan joins the two: its skill tells an agent which commands to run and which files to edit in a project those modules generated. It therefore has five prerequisites, all of which must be Complete in the MasterPlan's registry before it starts.

The first is the plan at `docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md`. It creates the module `design-skills`, whose entry skill `design` is generated to `agents/skills/design/` with five shared protocol files: `CONTEXT.md` (the project context files, including `DESIGN.md` and its section "Where it lives"), `FLOOR.md` (what to verify and refuse before an interface edit), `STACK.md` (how the stack is used and what React Aria Components already guarantees), `MODERN-CSS.md`, and `REPORT.md` (the one severity scale and the finding format). Every other design skill links to them as `../design/<FILE>.md`, the only link allowed to leave a skill directory, and declares a Seihou dependency on `design-skills`. That plan also creates the authoring guide `docs/guides/design-skill-authoring.md` and the tests that enforce it: the lint `tests/support/design-skill-lint.ts`, run by `tests/design-skill-lint.test.ts`, and the generation test `tests/design-skills.test.ts`. Both read the list of modules in `tests/support/design-skills.ts`, and this module registers there instead of writing a generation test of its own. Milestone 1 restates what the lint requires of this module. Read the guide before starting, and where it sets a rule this plan does not mention, the guide wins.

The other four are plans in `mori://shinzui/seihou-modules`, named here by canonical URI. Their files are under `docs/plans/` in that repository, with the last URI segment plus `.md` as the file name.

`mori://shinzui/seihou-modules/plans/16-add-a-design-tokens-module-with-an-engine-neutral-token-build-and-contrast-gate` creates the module `design-tokens`. Token sources are JSON files in the Design Tokens Community Group format, called DTCG below, in `tokens/` at the repository root, and they are seeds. The toolchain that builds them is managed TypeScript under `packages/tokens/src/`, run with Bun. Generated output is committed under `packages/tokens/generated/` in five files: `tokens.css`, plain CSS custom properties; `tailwind.css`, the adapter that maps them into Tailwind CSS version 4; `tokens.ts`, typed names; `tokens.json`, resolved values per color scheme; and `TOKENS.md`, an inventory of every role, pairing and non-color token. Custom property names follow three rules. A palette step is `--<prefix>-<ramp>-<step>` and is never exposed to Tailwind. A color role or the radius base uses shadcn's unprefixed name, such as `--background`, `--primary` or `--radius`. Every other token is prefixed, as in `--<prefix>-duration-fast`. Each role is declared once with the CSS `light-dark()` function, and the classes `.light` and `.dark` set `color-scheme`. The build has a contrast gate: it measures every declared pairing of a foreground role and a fill role, requires 4.5 to 1 for text and 3 to 1 for interface parts, fails when a role has no pairing, and writes nothing when it fails. A pairing is written with the keys `foreground`, then `fill` or `tint`, then `kind`, with an optional list of schemes and an optional `exception` that holds a reason and a floor. The scripts are `tokens:build`, which with `--check` compares the committed output with a fresh build and writes nothing; `tokens:report`, which prints every pairing with its required and its measured ratio and writes nothing; and `tokens:release`.

`mori://shinzui/seihou-modules/plans/17-add-a-design-lint-module-that-enforces-design-tokens` creates the module `design-lint`. The project's policy is `design-system.lint.json` at the root, a seed that extends a managed base. It configures `@shadcn/lint`, an Oxlint plugin with six rules: `no-raw-colors`, `no-arbitrary-values`, `no-inline-styles`, `no-unknown-classes`, `require-static-classes`, and `no-restyle`, which takes per-component contracts. The managed base also carries the import boundary, a rule that rejects an import of `react-aria-components` outside `packages/ui/`, and nothing else restates that rule. The lint runs inside `bun run lint`. Managed boundary tests, run inside `bun run test`, catch what the linter cannot see in stylesheets and class strings. A design system publishes its policy to consumers, flattened, with the base merged in. A consumer therefore does not own `design-system.lint.json`: a synchronization replaces it, and a consumer that needs a rule of its own adds it in its root `.oxlintrc.json`, never in the policy it received. For the same reason a design system keeps out of `design-system.lint.json` any override that only its own repository needs.

`mori://shinzui/seihou-modules/plans/18-add-a-ui-package-module-for-react-aria-components-on-the-shadcn-aria-base` creates the module `ui-package`. Components are one kebab-case file each under `packages/ui/src/components/`, built on React Aria Components, written RAC below, with `class-variance-authority` variants and the `cn` class helper. `packages/ui/components.json` selects shadcn's `aria-nova` style, which is the set of shadcn components built on RAC. Only `packages/ui` imports `react-aria-components`. Each component has an examples file at `packages/ui/src/examples/<component>.examples.tsx` that exports its states by name. A state's export name is PascalCase, and a state of hostile content has the kind `stress` and a name that begins with `Stress`. A seed, `packages/ui/src/examples/pending.json`, lists the components that have no examples yet, and a managed test fails for a component that has neither an examples file nor an entry there. A component installed from another repository's registry is exempt: the consumer's synchronization writes the component files it installed to `packages/ui/src/examples/vendored.json`, and the managed test accepts a component named there. Two hosts render the examples, the gallery in `apps/docs` and the development route `/dev/design` in an application, and each renders one component alone at `?component=<component>`. The module ships no component source apart from the theme provider and the class helper: components enter a system through the workflow this plan writes.

`mori://shinzui/seihou-modules/plans/19-add-registry-distribution-and-consumer-sync-modules-for-design-system-components` creates the modules `ui-registry` and `ui-consumer`. A design system publishes its tokens package as a tarball and its components as a component registry, meaning the JSON files the `shadcn` command-line tool reads to install component source, under the namespace `@<prefix>`. `registry.json` at the root is generated, built items go under `apps/docs/public/r/`, neither is committed, and `apps/docs` renders every component's examples in both color schemes. The list of items is derived from the files of `packages/ui`: one item per component file, named for the file, with its npm dependencies read from its imports and a registry dependency of the form `@<prefix>/<name>` for each import of `<scope>/ui/components/<name>`. The derivation fails on a relative import between source files. A seed, `scripts/registry/registry.config.ts`, holds only what cannot be derived: exclusions, titles and descriptions, items made of several files, and items that are not component source, such as the lint policy. The scripts are `registry:build` and `registry:check`; the second installs every item into a scratch consumer and type-checks it, and needs the network. The module `ui-registry` requires the variable `registry.homepage`. A consumer records the system's origin and version in `vendor/<prefix>.source.json`, where a person edits `origin` and `items` and the script writes `synced`, and it updates with the script `design-system:sync`. That script installs the items the record lists, adds one the record does not list only when asked with `--add <name>`, and refuses an origin with uncommitted changes or with a token change that was not released, so a design system is committed and released before a consumer synchronizes from it. The module `ui-consumer` takes four variables: `design.scope`, the application's own npm scope; `design.prefix`, the prefix of the design system it consumes; `design.tokens-package`, the name of that system's token package; and `design.system`, its origin, a `mori://` URI or a path.

Two facts hold across those five modules. Every project uses one layout: `tokens/`, `packages/tokens`, `packages/ui`, and applications under `apps/`; a consumer has no `tokens/` and no `packages/tokens`. And each module writes only inside its own directories, apart from `design-lint`, which owns the root file `design-system.lint.json`, and ships a managed `WIRING.md` beside its files that lists the root scripts, dependencies and configuration it needs. The module that seeds the shared root files, `ui-workspace`, belongs to a later plan and does not exist when this plan runs. That module is also what creates the root `check` script and the `justfile`, so until it exists no generated project has `just check`. The scratch projects of Milestone 5 therefore assemble their root from those `WIRING.md` files and write a scratch `justfile` of their own.

The design of all of this is generalized from Kasane, `mori://shinzui/kasane`, at `/Users/shinzui/Keikaku/bokuno/kasane`, the design system for the user's Kikan products, and from its first consumer Hiroba, `mori://shinzui/hiroba`, at `/Users/shinzui/Keikaku/bokuno/hiroba`. Kasane's decisions are the substance of this skill. They are plain Markdown records under `docs/adr/` in Kasane with no Mori artifact handle yet, so each is named by project and path and the artifact-level URI is pending. `0002-author-tokens-as-dtcg-json-and-build-them-in-repository.md` sets the three layers and the gate. `0003-enforce-the-design-language-with-a-shared-shadcn-lint-policy.md` sets the policy. `0004-toned-components-take-tone-and-emphasis-only.md` restricts a component that shows status color to two props. `0005-distribute-components-through-a-generated-shadcn-registry.md` sets the registry. `0007-declare-the-radius-family-and-the-scrim-role-in-the-tokens.md` adds the scrim role. `0008-publish-the-stock-components-a-kikan-ui-builds-its-shell-from.md` sets the rule that a stock component is generated from upstream and then corrected, with every correction recorded. `0009-version-the-tokens-package-by-what-it-ships.md` sets the version rule. Kasane's `docs/guides/lint-policy.md`, `scripts/build-registry.ts`, `test/registry-items.test.ts` and `packages/ui/src/lib/tone.ts`, and Hiroba's `scripts/kasane-sync.ts` and `vendor/kasane.source.json`, are worth reading as worked examples of the policy, the registry and the sync. They are not worked examples of the Switch and Checkbox corrections: on 2026-12-30 Kasane's own `switch.tsx` and `checkbox.tsx` were still the stock files with the label inside the control. The corrected files are in two applications, named here by project and project-relative path because the artifact-level URI is pending: `packages/ui/src/components/switch.tsx` in `mori://shinzui/hanmoto-ui`, where the RAC root is the label row and the track is a child, and `packages/ui/src/components/checkbox.tsx` in `mori://shinzui/en-ui`, where the root is the row and the box is a child.

Six friction entries record upstream defects that this skill carries as known corrections. They are cited by exact Mori handle in Milestone 3.

The skill's rules about building a color ramp and naming roles are distilled from `https://github.com/jakubkrehel/skills` (MIT, commit `46f3c57`, local checkout `/Users/shinzui/Keikaku/hub/agents/ui-skills/jakubkrehel`), rewritten and never copied. Its mode-dispatch shape follows `https://github.com/emilkowalski/skills` (MIT, commit `3ee2f06`), and its split between a normative token reference and explanatory prose follows `https://github.com/pbakaus/impeccable` (Apache-2.0, commit `98b3a9d`).

The ADR corpus in this repository's `docs/adr/` has one record, [ADR 1](../adr/1-keep-safety-critical-blueprints-self-contained.md), about blueprints. It does not govern this module, which is deterministic. The first prerequisite plan, named above, records the family's own rule as `docs/adr/2-share-design-skill-protocol-files-through-the-design-skill.md`, or under the next free number if 2 was taken: fixed skill names, shared protocol files through the `design` skill, and no templating with project values. Read it before starting and follow it.

Several terms are used in a particular sense. A palette is the set of raw color ramps. A role is a named job, such as `background` or `primary`, that resolves to one palette step in each color scheme. A domain semantic maps a product concept, such as an urgent priority, to a role. A pairing is a foreground role and a fill role used together. A tone is a status meaning such as warning or success, and a toned component is one that shows a tone and takes only the props `tone` and `emphasis` for its color. A stock component is one taken from the shadcn React Aria base that keeps shadcn's own variants. A consumer is an application that uses a design system owned by another repository.

One caution about the working tree. When the MasterPlan was written, this repository held uncommitted edits by the user in `README.md`, `seihou-registry.dhall`, `mori.dhall` and `okf-docs/`, belonging to an unrelated release of the `exec-plan` and `master-plan` modules, plus an untracked `tests/discipline.test.ts`. This plan edits the same four catalog files: `seihou-registry.dhall` in Milestone 1, and the other three in Milestone 6. Run `git status --short` before the first commit. If those edits are still uncommitted, stage only the hunks that belong to this plan and leave everything else as it is.


## Plan of Work

The work has six milestones. The first checks this plan's expectations against the modules as built and proves the module mechanics. The next three write the skill. The fifth runs it end to end. The sixth publishes.

### Milestone 1: Verified facts and a module that generates the skill

Scope: a ground-truth pass over the five scaffolding modules, and the module definition with placeholder files, registered with the design skill tests and listed in the Seihou registry. At the end, this plan holds a short record of the verified facts, and `seihou run design-system-skills` in an empty project creates `agents/skills/design-system/` with every file named in Interfaces and Dependencies and three harness links.

Locate the scaffolding modules with `mori path mori://shinzui/seihou-modules`, and find each module's directory from that repository's `seihou-registry.dhall`. Read each module's `module.dhall`, its `WIRING.md`, and the sources of its scripts. Confirm or correct each of the following, which this plan states as expectations: the five generated token file names; the names and layout of the source files in `tokens/`, including how the two color schemes and the pairings are written; where a project's own domain token files are listed; the form of a pairing entry; the three custom property naming rules and whether `tokens.css` uses `light-dark()` or the fallback of two blocks; how a non-color token is exposed as a Tailwind utility; the base policy file's name and how `design-system.lint.json` extends it; where lint fixtures live; the shape of the examples file, the example the component module ships, and the names of the two lists beside it, `pending.json` and `vendored.json`; how the registry derives its items from the files of `packages/ui`, which imports it accepts, and what the seed `scripts/registry/registry.config.ts` holds; the rule in the component module's `WIRING.md` for adding a stock component; the two origins the consumer sync supports and which is the default; the fields of `vendor/<prefix>.source.json`; what the sync refuses, what `--add` does, and that it delivers the lint policy to a consumer; the variables each module requires; and the exact script names with the options this plan names, `tokens:build --check` among them. Record the result in a paragraph under Surprises & Discoveries titled "Verified facts", listing only where the built modules differ from this plan. Where they differ, the built modules are right and the skill text follows them. A difference that contradicts the MasterPlan's Integration Points, and not only this plan, is also recorded in the MasterPlan's Surprises & Discoveries.

Then create the module. The lint from the first prerequisite fixes its form, so the files conform from this milestone on. The sources are `modules/design-system-skills/files/design-system/<FILE>`, and each is copied to `agents/skills/design-system/<FILE>`. `design-system` is a procedure skill: its `SKILL.md` has a section headed `What this changes`, which says whether the skill only reads, writes files or commits, and it needs none of the sections `What counts as a finding`, `Before you finish` and `Reporting` that a domain skill has. `SKILL.md` has exactly one first-level heading, opens with two sentences on what the skill does and when to use it, and introduces each reference file with a sentence that begins "Read" and gives the condition for loading it. Its frontmatter keys are a subset of `name`, `description`, `argument-hint`, `user-invocable` and `disable-model-invocation`, and its description is one line of 60 to 400 characters. Markdown files have byte budgets: 6,000 for `SKILL.md`, 9,000 for each reference file, and 48,000 for the directory, which seven files at their limits would exceed, so watch the total. `ATTRIBUTION.md` is outside the budgets and the section rules. Every file in the directory must be reachable by relative Markdown links that start at `SKILL.md`, and the only link that may leave the directory is `../design/<FILE>.md`. Every code fence has a language. No file contains `/Users/`, `TODO`, `TBD` or `FIXME`, names a reference collection or its author outside `ATTRIBUTION.md`, or names a product of this workspace. A `mori://` URI may name a project, which is how the corrections list cites its sources and how the attribution file names the design system this skill was generalized from. The strings `4.5:1` and `3:1` are reserved for `design-a11y`, which owns those thresholds, so this skill never writes them.

Create `modules/design-system-skills/module.dhall` as shown in Interfaces and Dependencies and the eight files it names. Each placeholder is a line of text, except two. The placeholder `SKILL.md` has its final frontmatter, one first-level heading, a link to every other file in the directory, and a last line that links to `ATTRIBUTION.md`. `ATTRIBUTION.md` is written in full now: a module ships one attribution file, in its first skill directory, linked from the last line of that skill's `SKILL.md`, and the lint requires it to carry the three upstream addresses and the license names MIT and Apache-2.0. It names the three reference collections with their addresses, licenses and the commits read, all given in Context and Orientation, names `mori://shinzui/kasane` by that URI as the design system whose decisions the skill generalizes, and states that the skill's text is original.

Register the module by appending one entry to `designSkillModules` in `tests/support/design-skills.ts`, as shown in Interfaces and Dependencies: the module, the two modules it requires, the attribution path, and the skill with the kind `procedure` and, for now, `draft: true`. The draft flag limits the lint to structure and frontmatter while the bodies are placeholders, and Milestone 4 removes it. Change nothing else in that file, because this skill owns no value in its `ownedValues` table. Write no generation test: `tests/design-skills.test.ts` generates every registered module into an isolated project and proves that the generated file set equals the sources byte for byte, that the skill has its three links, that every relative link resolves in the generated project, and that a second run changes nothing. Create `tests/design-system-skills.content.test.ts` for what those tests cannot know. It reads the sources under `modules/design-system-skills/files/` and needs no Seihou binary. In this milestone it asserts that the skill directory holds exactly the eight files named in Interfaces and Dependencies, and Milestone 3 adds the assertion about the friction handles. Run it before creating the module to see it fail, then after.

Add the module's entry to `seihou-registry.dhall` now, as shown in Interfaces and Dependencies, and commit it with the module. Milestone 5 installs this module from a clone of this repository, a clone holds only committed work, and `seihou install` refuses a module name that the cloned registry does not list. If the user's unrelated edits to that file are still uncommitted, stage only this plan's hunk, as Concrete Steps describes.

Acceptance: the verified-facts paragraph exists; `seihou validate-module modules/design-system-skills --lint` reports the module valid with no warning lines; `seihou registry validate` reports every version in sync with one more module than before; and `tests/design-system-skills.content.test.ts`, `tests/design-skill-lint.test.ts` and `tests/design-skills.test.ts` pass with the module registered.

### Milestone 2: The contract and the tokens mode

Scope: `SKILL.md`, `CONTRACT.md` and `MODE-TOKENS.md`. At the end, an agent can add or change any kind of token and knows what it must never edit.

`SKILL.md` is the router. It opens with two sentences on what the skill does and when to use it. Its section `What this changes` says that the skill writes files, namely token sources, component files with their examples and tests, lint contracts and the registry configuration, that it runs the builds that regenerate output, and that it never commits, tags or pushes unless the user asks. The file then tells the agent to read the project's `DESIGN.md`, whose section "Where it lives" points at the token sources, the component package and the lint policy, then `CONTRACT.md`, and, before its first edit of component code in a session, `../design/FLOOR.md`, because the skill can be invoked directly without passing through `design`. Its last line links to `ATTRIBUTION.md`. It determines the repository's role from files. A repository with `tokens/` and `apps/docs` is an author: it owns a design system and publishes it. A repository with `tokens/` and neither is standalone: it owns tokens and components for its own use. A repository with `vendor/<prefix>.source.json` and no `tokens/` is a consumer. A small table lists the four modes with the question each answers, the roles it applies in, what it may edit, and its instruction file: tokens and component apply to authors and standalone repositories, release to authors, consume to consumers. A request to add a token or a component in a consumer is not refused; it is routed to the request procedure in the consume mode. A second small table maps the words a user is likely to say to a mode.

The entry file ends with the rules that hold in every mode. Generated files are never edited by hand: everything under `packages/tokens/generated/`, `registry.json`, and the built registry items; change the source and rebuild. Managed toolchain files, meaning the token build under `packages/tokens/src/`, the lint base, the managed `base.css` and the registry scripts, are changed upstream in the scaffolding modules; a local edit survives an update by merge but diverges from every other project, so the skill proposes the change upstream instead of making it. A component references roles and never a palette step or a literal value. Nothing is weakened to make a check pass: no threshold is edited, no pairing is deleted, and no lint rule is disabled on a line without an approval recorded on that line. No token is added only to match a number in a mockup; the nearest existing token is used, and the skill asks when the rounding would exceed two pixels or a color would land on a different step. Work is not reported as done until `just check` passes, and each step that needs the network is reported as run or not run.

`CONTRACT.md` is the one-page description of the system that the four modes share, so none of them restates it. It covers the three layers of color and the rule that each layer references only the one below it. It gives the naming rules for custom properties. It says how to find the project's prefix and scope: the prefix from the palette properties in `tokens.css` or, in a consumer, from the name of the vendor file; the scope from the name in `packages/ui/package.json`, which every role has; and, in a consumer, the name of the system's token package from the vendor record. It gives the file map, marking each location as project-owned source, managed toolchain or generated output. It lists the script names and what each proves. It states the role inventory and the naming grammar that the tokens mode applies.

The role inventory is the set of jobs a role may have. For surfaces: `background`, `card`, `popover`, `sidebar`, `muted`, `secondary` and `accent`, plus `surface` and `scrim` where the system declares them. For what sits on a surface: `foreground` and the `-foreground` partner of each surface, and `muted-foreground`. For lines: `border`, `input` and `ring`. For action: `primary` with `primary-foreground`, and `destructive`. For data: `chart-1` to `chart-5`. For a system with toned components, each tone has six forms: the tone itself and its `-foreground`, which are the solid fill and the text on it; `-subtle` and `-subtle-foreground`, the tinted fill and the text on it; `-text`, the tone as text on a neutral surface; and `-border`. The naming grammar has four rules. A role is named for its job and never for its value, so `warning` and never `amber`. A fill and what sits on it are named `<job>` and `<job>-foreground`. One word means one thing, and the words are shadcn's: `foreground` and not `text`, `primary` for the main action fill, `accent` for a hover or selected surface. A role is not named for a single component; a handful of component-level tokens is an exception worth a comment, and many of them mean the role layer is missing a job. The six forms of a tone are the ones `mori://shinzui/kasane` defines, and that is this plan's source for them; the skill's own text states the forms and names no product.

`MODE-TOKENS.md` opens with the question that prevents most additions: does an existing token already do this job? It gives a ladder and the agent takes the first rung that works. Use an existing role. Add a role that points at an existing palette step, when the job is new and the color is not. Add a palette step or a ramp, when the color itself is new. Add a domain semantic, when a product concept needs a consistent look: it maps to an existing role and never introduces a color. For a non-color value, use the existing step of its family before adding one.

The procedure for a color change is: edit the source files in `tokens/`, giving a new role a value in both color schemes; declare a pairing for every fill and foreground combination the role will be used in; run `bun run tokens:build`; read the change to `TOKENS.md`; and run `just check`. A pairing names the foreground role, the fill role and a kind. The kind `text` is for text, `ui` is for borders of controls, focus rings and icons that carry meaning, and `decorative` has no minimum. The gate holds `text` to 4.5 to 1 and `ui` to 3 to 1, but the file does not state those ratios: the thresholds belong to `design-a11y`, the lint reserves their written form for that skill, and `bun run tokens:report` prints the required and the measured ratio of every pairing, so the file names the kinds, the command and the owning skill. A translucent fill is declared as a tint so the build composites it before measuring. When the gate fails, the fix is to move the role to a different palette step until the pairing passes, changing lightness and keeping hue; it is never to relax the kind, drop the pairing, add an exception or pick a value by eye. To see whether the committed output is current without writing anything, the command is `bun run tokens:build --check`.

The mode says how to build a ramp, because a bad ramp cannot be rescued by roles. A ramp is one hue at a sequence of lightness steps. Work in the OKLCH color space, where lightness is perceptual. Lightness falls steadily from the lightest step to the darkest, by about 0.04 to 0.05 between the lightest steps and about 0.07 to 0.10 through the middle; two neighbors closer than 0.03 mean one of them is redundant. Hue stays constant along the ramp, chroma is highest in the middle and falls toward both ends, and neither end reaches pure white or pure black. A brand color is placed, unchanged, on the step used for solid fills; if white text on it misses the gate's threshold for text, fills that carry text use the next darker step, and the brand color is never quietly darkened. Across hues, the same step has the same lightness, and chroma is the same share of each hue's own maximum. A neutral ramp may carry a slight tint of the accent hue. Status hues sit at least fifteen degrees of hue from the accent, so a status is never mistaken for the brand. Generate the steps with a color library that interpolates in OKLab, and store them in the format the palette already uses. A dark color scheme is not the light one reversed: roles are re-pointed to other steps, accent chroma is lowered slightly, and every pairing is measured again.

For non-color tokens the mode names the families and the question each answers: radius, one base and a scale of multipliers; typography, the font families and a small set of type roles each with a size, a line height, a weight and a tracking; motion, durations named by use and easings named by situation; elevation, shadows named by level; and layer, stacking order named by purpose. After adding one, build and confirm it appears in `tokens.css` under the prefix and, where the family has a utility, in `tailwind.css`.

The mode ends with renames and removals, which break consumers. Search the repository for every use before changing a name, keep the old name for one release where the toolchain supports an alias, and say in the release note what changed. It then states when a release is needed, in one sentence that points to the release mode: any change to what the tokens package ships.

Acceptance: the lint and the generation test pass, with the skill still registered as a draft because four of its files are placeholders; each of the three files is within its byte budget; every path, file name and script named in the three files matches the verified facts; and no sentence in `MODE-TOKENS.md` restates `CONTRACT.md`.

### Milestone 3: The component mode and the corrections list

Scope: `MODE-COMPONENT.md` and `CORRECTIONS.md`. At the end, there is one workflow for adding a component, and it ends in a definition of done that can be checked mechanically.

`MODE-COMPONENT.md` is a numbered procedure with eleven steps.

Step one decides whether the component is needed and what class it is. A component joins a system when a surface needs it, not in anticipation. If an existing component or variant covers the need, use that. Otherwise it is one of three classes. A stock component comes from the shadcn React Aria base and keeps shadcn's variant and size props. A toned component shows a status meaning and takes only `tone` and `emphasis` for its color, with no color prop and no style prop. A composite is built from other components of the system.

Step two fetches. From `packages/ui`, run the pinned `shadcn` tool's `add` command for the component, first with `--dry-run` to see which files it will write. The tool reads `components.json`, so the source comes from the `aria-nova` style. shadcn's live registry decides the content, not the pinned tool, so two fetches months apart differ; record the date. When refreshing a component that already exists, use `--diff` to see upstream's changes and re-apply the corrections named in the file's header. After the tool has written, do the two things the component package's `WIRING.md` requires of every stock component: revert any change the tool made to `packages/ui/src/styles/globals.css`, which is the project's stylesheet and takes its values from the tokens, and add the component's export line to `packages/ui/src/components/index.ts`. If the React Aria base has no such component, build it directly on RAC following the conventions of the existing components, and never bring in a second primitive library.

Step three applies every entry of `CORRECTIONS.md` that names this component, then the general entries.

Step four makes the component conform. Colors are role utilities only. Text that upstream dims with an alpha modifier is replaced by a role that was measured, such as `muted-foreground`. A tinted fill under text must be a declared tint pairing. Class strings are complete literals inside `cva` or `cn`, never assembled from parts. The component accepts `className` as a string for layout only. It keeps the `data-slot` attribute upstream uses. Interactive states are styled through the attributes RAC sets and the variants the base already uses, and RAC's own focus, press and hover handling is not re-implemented; `../design/STACK.md` lists what RAC guarantees. A toned component gets its classes from one shared tone helper in `packages/ui/src/lib/`, written as compound variants: solid is the tone as background with its foreground as text, subtle is the subtle pair, and text is the tone's text role with no fill. A meaning is never carried by color alone: a toned component pairs its color with a glyph or a text label, and a mark with no visible text takes a required label for assistive technology. Motion uses the duration and easing tokens.

Step five declares pairings. Every foreground and fill combination the component paints must be a declared pairing in the token sources; add what is missing and rebuild. If a combination fails the gate, change the component to a measured role. A pairing added here changes what the tokens package ships, so the release rule at the end of the tokens mode applies to it.

Step six writes the examples file at `packages/ui/src/examples/<component>.examples.tsx`, in the shape the component module's shipped example shows. Each state is a named export with a PascalCase name: `Default`, one for each variant and size, `Disabled`, `Invalid`, `Pending`, `Selected` or `Checked` where they apply, `Open` for an overlay, and an icon-only form with its accessible name. A state of hostile content has the kind `stress` and a name that begins with `Stress`, and every component gets at least one, `StressLongLabel`, with the longest plausible label. If the component was listed in `packages/ui/src/examples/pending.json`, remove it from that list, which may only shrink; a new component is never added to it. These examples are what the documentation application and the development preview route render, and what the stress-testing skill extends with further `Stress` states.

Step seven writes a behavior test beside the package's other tests. It renders the component, asserts its accessible name and role, exercises any behavior the corrections changed, and for a toned component asserts that every tone and emphasis combination is a declared pairing.

Step eight adds lint contracts. A toned component gets a `no-restyle` contract in `design-system.lint.json` with a message that says its color comes only from `tone` and `emphasis`, and a fixture that proves a restyling call site is rejected. An upstream class the policy rejects is either corrected in the component or allowed by its exact text in the component-directory override, with the reason; a stock hover that mixes two roles with `color-mix` is the usual case for the second. That file is published to consumers, so it takes only what a consumer needs as well, which is the contracts and the allowances for classes inside published components; an override that only this repository needs goes in the root `.oxlintrc.json`.

Step nine makes the component publishable in an author repository, and it writes no registry item, because the registry build derives one from the file. The item takes the file's base name, so a stock component keeps its stock name and installs over a stock copy. Its npm dependencies are read from the file's imports. Its registry dependencies are read from the file's imports of other components of the system, and the derivation recognizes only the package form, `<scope>/ui/components/<name>`, which becomes `@<prefix>/<name>`; a relative import of a sibling makes the derivation fail, so the step rewrites any the fetch left behind. The one thing the agent writes is a title and a description for the item, under `describe` in `scripts/registry/registry.config.ts`, and only when the name made from the file name is not good enough. A file under `src/hooks/` is derived as its own item in the same way.

Step ten writes the header comment at the top of the component file: the upstream style and item name, the date fetched, the version of the `shadcn` tool, and the identifier of each correction applied with a few words on any correction that is specific to this system.

Step eleven verifies: `just check`; in an author repository `bun run registry:build` and `bun run registry:check`; a look at the component alone in the documentation application, at the address `?component=<component>`, in both color schemes; and, when those skills are installed, `design-stress` on the component and `design-review` on the change.

The mode ends with the definition of done as a two-column table whose left column is a search or a command and whose right column is what it proves. Its rows are: a search of the component for palette properties, color literals and arbitrary values, which must be empty apart from exact allowances; a search of the component for `transition-all`, which must be empty; a search of the component for a relative import, which must be empty; the examples file exists, its state names are PascalCase, and it has at least one state whose name begins with `Stress`; the component has an export line in `packages/ui/src/components/index.ts` and no entry in `pending.json`; `git diff -- packages/ui/src/styles/globals.css` is empty; the behavior test exists and passes; `bun run lint` is clean with no new disable comment; `bun run tokens:build --check` passes with the component's pairings declared; the header comment names the origin and every applied correction; `registry.json` contains the derived item after `bun run registry:build`, with no bare stock dependency on a published component; and `bun run registry:check` was run, or is reported as not run with the reason.

`CORRECTIONS.md` is the maintained list. Each entry has an identifier, the component it applies to, the symptom, a search that detects it, the fix, and its source. It opens with how the list is kept: an entry is added when a correction would be needed by any design system on this base, each entry is dated, and an entry is removed when a fresh fetch shows upstream fixed it. A source is cited as a `mori://` URI and in no other way, because the design skill lint rejects the name of a workspace product in a skill file and exempts a URI; the entries below are worded so that no product is named in their prose. It carries these component entries.

The dialog and sheet backdrops use a black tint, which is a raw color the lint rejects and no role describes. Use the `scrim` role, declaring it in the tokens if the system has none. Source: `mori://shinzui/hiroba/okf/friction-log/concepts/FRIC-4`.

The sidebar's menu button and its siblings write `data-active` with the value false on inactive items, and the variant that styles the active item tests only for the attribute's presence, so every item looks current. Write the attribute only when the item is active. Source: `mori://shinzui/hiroba/okf/friction-log/concepts/FRIC-5`.

The Switch renders its children inside the track, so a labelled switch overflows and shows no track. Make the RAC root the label row and the track a child element styled from the root's state. Source: `mori://shinzui/hanmoto-ui/okf/friction-log/concepts/FRIC-2`.

The Checkbox renders its children inside the box, so a label shows as a few clipped letters. Make the RAC root the row and the box a child element. Source: `mori://shinzui/en-ui/okf/friction-log/concepts/FRIC-1`.

Tailwind generates CSS only for the sources it is told to scan, so a class written only in a package that the stylesheet does not list produces no CSS and no warning. Every package that writes classes must appear in an `@source` line of the stylesheet that imports Tailwind. This entry applies to any new package and to every consumer. Source: `mori://shinzui/kansoku-ui/okf/friction-log/concepts/FRIC-3`.

A RAC table throws during server rendering when it is composed like an HTML table. Put the columns directly in the table header with no header row, keep a caption outside the table, give the table an accessible label, and mark one column as the row header. Source: `mori://shinzui/mori-ui/okf/friction-log/concepts/FRIC-1`.

It also carries five general entries. Four are taken from the corrections recorded while one design system published its stock components, and the file cites them by the three URIs `mori://shinzui/kasane/plans/7-publish-the-form-controls-through-the-registry`, `mori://shinzui/kasane/plans/8-publish-the-overlay-components-through-the-registry` and `mori://shinzui/kasane/plans/9-publish-the-layout-and-navigation-components-through-the-registry`. A render-prop callback whose parameter has the same name as an outer prop, such as `className` or `children`, trips the shadowing lint; rename the parameter. Text dimmed with an alpha modifier has no measured contrast; replace it with a measured role. A translucent field fill under placeholder text must be measured on every surface the field appears on, including popovers and dialogs, and adjusted until the placeholder passes. A stock class that mixes two roles and adds no color of its own may be allowed by exact text instead of rewritten. The fifth comes from the lint module: several stock components, the Switch, Accordion, Button, Progress, Sidebar and Tabs among them, carry the class `transition-all`, which the boundary tests reject everywhere, the component directory included. Replace it with the transition utility that names the properties that change, such as `transition-colors` or `transition-transform`.

Acceptance: the lint and the generation test pass; `tests/design-system-skills.content.test.ts` gains an assertion and passes, that the source file `modules/design-system-skills/files/design-system/CORRECTIONS.md` contains each of the six friction handles above; and the definition of done has only rows that name a search or a command.

### Milestone 4: The release and consume modes

Scope: `MODE-RELEASE.md` and `MODE-CONSUME.md`. At the end, the skill covers the path from a changed system to an updated application.

`MODE-RELEASE.md` covers an author repository. The tokens package takes a new version whenever what it ships changes, where what it ships is the packed contents of the package. Below version 1.0, adding, removing or renaming a token, a role, a custom property or a TypeScript export is a minor step, and any other change, such as a value or a description, is a patch step. After bumping the version in `packages/tokens/package.json`, `bun run tokens:release` records the version and a hash of the packed contents, and a test in `just check` fails when the record and the package disagree. The component registry is rebuilt with `bun run registry:build` and proven with `bun run registry:check`; the items are derived, so a release edits no item list. A consumer's synchronization refuses a design system with uncommitted changes and one whose tokens changed without a release, so the mode says that a release is not finished until it is committed, and it asks the user before committing. The mode then writes a short release note listing the tokens added, removed or renamed, the components added or changed with the corrections applied, and what a consumer must do, which is normally only to run its sync, with `--add` for a component it does not have yet. The skill creates no tag and pushes nothing unless the user asks; it reports the commit that a tag would name.

`MODE-CONSUME.md` covers a consumer. It first checks the wiring, because the scaffolding module sets it up and the skill only verifies it: the vendor record exists and names a commit; `components.json` has the aliases of the application's component package; the global stylesheet imports the system's `tokens.css` and `tailwind.css` and no base-color block of its own; the root lint configuration loads the plugin, extends `design-system.lint.json` and carries its settings block, which names the system's token package; `packages/ui/src/examples/vendored.json` names the component files the last sync installed; and every package that writes classes is listed as a Tailwind source. To update, it first compares the component files named in `vendored.json` with the last sync to find local edits, because installing overwrites them; each local edit becomes a request to the system before it is lost. It then runs `bun run design-system:sync`, which installs the items the vendor record lists, or `bun run design-system:sync --add <name>` to add a component the record does not list yet. When the script refuses because the design system has uncommitted changes or an unreleased token change, the skill reports the script's message and what the system's owner must do, and never works around it. After a sync it installs dependencies, runs `just check`, and summarizes what changed from the vendor record's old commit to its new one.

The mode states the rules for using a system. Its components take layout classes only, and a missing tone, variant or component is not built locally. A vendored component gets no examples file in the consumer and no entry in `pending.json`: its examples live with its design system, and the sync keeps `vendored.json`, which the agent never edits by hand. The lint policy at the root is the system's and is replaced by every sync, so a rule the application needs for itself goes in the root `.oxlintrc.json` and never in `design-system.lint.json`. The request procedure produces a block addressed to the system's Mori URI, taken from the vendor record, that states the surface and the job, the nearest existing component and why it does not fit, a proposed interface, and the evidence. When the need cost real effort and the project has a friction log, the skill also records a friction entry that names the system as affected; `mori://shinzui/hiroba/okf/friction-log/concepts/FRIC-4` is this plan's example of one, and the skill's text gives no example by name. Until the system ships the change, the application composes what it needs from existing components and role utilities with layout classes. A line-level lint disable is the last resort, only with the user's approval, and it carries the reason and a link to the request.

Acceptance: the `draft` flag is removed from the skill in `tests/support/design-skills.ts`; the lint, the generation test and the content test pass with every file in its final form, which proves the budgets, the `What this changes` section, that every file is reachable from `SKILL.md`, and that no file names a workspace product outside a `mori://` URI; and the two files name only scripts and files that the verified facts confirm.

### Milestone 5: End-to-end trials in scratch projects

Scope: prove that an agent guided only by the generated skill completes each workflow in a real generated project. No trial output is committed. At the end, the four trials in Validation and Acceptance pass.

Build two scratch projects as Concrete Steps shows: a design system generated from `design-tokens`, `design-lint`, `ui-package` and `ui-registry`, and a consumer generated from `ui-consumer` and synced from the first by local path. Both receive `design-skills` and `design-system-skills`. The modules are installed from disposable local Seihou registries, which are clones of the two working trees in a temporary directory, with Seihou's configuration pointed inside that directory so the user's own installation is untouched. Because the module that seeds root files does not exist yet, assemble each scratch root by following the `WIRING.md` of each module; if the tests of the four scaffolding plans already contain a helper that builds such a fixture root, use it instead of writing a second one.

Three things are added to each scratch root that no `WIRING.md` lists. The first is a `justfile` whose `check` recipe runs `bun run typecheck && bun run lint && bun run test`. The skill ends every procedure with `just check`, and the root `check` script and the `justfile` come from a module that does not exist yet. Formatting is left out of the scratch gate, because the formatter's configuration belongs to that same module. The second is the line `minimumReleaseAge = 0` under `[install]` in the root `bunfig.toml`. A trial session runs under the user's own Bun configuration, which refuses packages published in the last seven days, and a pinned version may be that recent; the builder's own installs pass `--minimum-release-age 0` for the same reason. Confirm that the line takes effect with one `bun install` in each scratch root from an ordinary shell, and record the result under Surprises & Discoveries if it does not. The third, in the design system only, is a fixture component for the consumer trial: a small `packages/ui/src/components/badge.tsx`, written by hand as a `span` with the attribute `data-slot="badge"` and a `cva` variant prop whose two values use role utilities that the starter tokens already pair, with its export line in `index.ts` and a `badge.examples.tsx` that exports `Default` and `StressLongLabel`. The consumer then receives it with `bun run design-system:sync --add badge` and gets one fixture page, `apps/web/src/orders.tsx`, in a minimal workspace package that depends on the consumer's component package and renders the Badge beside an order's status. Each baseline must pass `just check` and be committed before any trial starts, so that a later failure belongs to the trial.

The trials follow the one mechanism every design skill plan uses. A trial runs in a fresh project made with `git init` that holds only the generated skills and the trial's fixture, which here is the generated design system or consumer. It never runs in a clone of this repository, which holds this plan and the expected results, so Concrete Steps keeps the disposable registries in another directory and removes them once both scratch projects are generated. The session is a non-interactive run of the agent's command-line program started in the scratch project from an ordinary shell, with edits and the commands the procedures run permitted, since every trial here expects files to change and builds to run. Where the harness cannot start such a run, use a subagent instead: its prompt names the generated `agents/skills/design-system/SKILL.md` to open first, as a path inside the scratch project, and otherwise holds only the request, because a subagent does not discover another directory's skills. The requests are plain sentences and name no skill, so a non-interactive run also proves that the description selects the skill. Record in this plan which mechanism was used. When a trial fails because the skill misled the agent, change the source under `modules/design-system-skills/files/`, commit, install the module again from a new clone, regenerate in the scratch project, and rerun that trial. When it fails because a scaffolding module misbehaves, that is a defect in that module: record it in the MasterPlan's Surprises & Discoveries, fix it in `mori://shinzui/seihou-modules` under the plan that owns the module, and rerun.

### Milestone 6: Publication

Scope: make the module discoverable. The entry in `seihou-registry.dhall` exists since Milestone 1. Add the two `mori.dhall` entries shown in Interfaces and Dependencies. Add a row for `design-system-skills` at version `0.1.0` to the Modules table in `README.md` with the description "Agent skill for changing and consuming a design system: tokens, components, releases and consumer sync". Write `modules/design-system-skills/README.md` in the short form `modules/technical-docs/README.md` uses. The attribution file exists since Milestone 1 and is not moved. Regenerate `okf-docs/` and run the publication checks. Then mark this plan's row Complete in the MasterPlan's registry and update its Progress.

Acceptance: `seihou registry validate` reports every artifact in sync, with the count that Milestone 1 left; `okf validate` reports one more concept than before; and `dhall type --quiet --file mori.dhall` exits with status 0. Then consider whether the two decisions about the component header and the maintained corrections list have proven themselves; if they have, record them as an ADR in `docs/adr/` following the form of ADR 1.


## Concrete Steps

Run every command from the repository root, `/Users/shinzui/Keikaku/bokuno/agent-seihou`, unless a step changes directory. Network access is required for `bun install`, for `shadcn add` and for the registry check, and for the pinned Seihou schema only when the user's Dhall cache does not hold it. An agent's shell does not keep a variable from one command invocation to the next, so each block below sets what it needs.

Confirm the prerequisites and locate the scaffolding modules. The first command lists all five shared files when the first prerequisite is complete:

```bash
ls docs/guides/design-skill-authoring.md tests/support/design-skills.ts tests/support/design-skill-lint.ts tests/design-skill-lint.test.ts tests/design-skills.test.ts && \
modules_repo="$(mori path mori://shinzui/seihou-modules | tail -1)" && \
grep -nE '"(design-tokens|design-lint|ui-package|ui-registry|ui-consumer)"' "$modules_repo/seihou-registry.dhall"
```

All five module names must be listed. If one is missing, its plan is not complete and this plan must not start.

Validate the module and run the tests after any change. Name the test files: a pattern over the whole `tests/` directory would also load test files that throw when the legacy Seihou binary they need is not configured, and the run would fail for a reason that is not this plan's. Only the generation test needs the Seihou binary.

```bash
seihou validate-module modules/design-system-skills --lint
bun test tests/design-skill-lint.test.ts tests/design-system-skills.content.test.ts
SEIHOU_TEST_BIN="$(command -v seihou)" bun test tests/design-skills.test.ts
```

Build the disposable registries and the scratch design system for Milestone 5. Resolve paths before changing `HOME`, because Mori reads the user's own configuration. Commit this plan's module and its registry entry first, since a clone contains only committed work and `seihou install` refuses a module the cloned registry does not list. The block copies the user's Dhall cache into the isolated one when it exists, so the schema is not fetched again. It keeps the clones with Seihou's configuration in one temporary directory and the scratch projects in another, so that no clone sits beside a project, and the consumer block further down removes the clones once both projects are generated, because a clone of this repository holds this plan and a trial session must not be able to read it.

```bash
skills_repo="$PWD" && \
modules_repo="$(mori path mori://shinzui/seihou-modules | tail -1)" && \
user_cache="${XDG_CACHE_HOME:-$HOME/.cache}" && \
area="$(mktemp -d)" && work="$(mktemp -d)" && \
git clone -q "$skills_repo" "$area/registries/agent-seihou" && \
git clone -q "$modules_repo" "$area/registries/seihou-modules" && \
export HOME="$area/home" XDG_CONFIG_HOME="$area/config" XDG_CACHE_HOME="$area/cache" && \
mkdir -p "$HOME" "$XDG_CONFIG_HOME" "$XDG_CACHE_HOME" "$work/acme" && \
for d in dhall dhall-haskell; do if [ -d "$user_cache/$d" ]; then cp -R "$user_cache/$d" "$XDG_CACHE_HOME/"; fi; done && \
seihou install "$area/registries/seihou-modules" --module design-tokens --module design-lint --module ui-package --module ui-registry --module ui-consumer && \
seihou install "$area/registries/agent-seihou" --module agent-gitignore --module design-skills --module design-system-skills && \
cd "$work/acme" && git init -q && \
git config user.name "Trial" && git config user.email "trial@example.invalid" && \
seihou run design-tokens -m design-lint -m ui-package -m ui-registry -m design-system-skills \
  --var design.scope=@acme --var design.prefix=acme \
  --var registry.homepage=https://example.invalid/acme --no-save-prompted </dev/null && \
echo "area=$area work=$work"
```

If `seihou run` reports a dependency that is not installed, install it from the same clone with another `--module`, in a shell that has the same three exported variables, and repeat the run; the commands are safe to repeat. If the run stops at a prompt for a variable this plan does not name, pass it with another `--var` and add it to the verified facts. Then, in `"$work/acme"`, assemble the root files from each module's `WIRING.md`, or with the fixture helper if the scaffolding plans provide one, add the `bunfig.toml` line and the fixture Badge that Milestone 5 describes, write the scratch `justfile`, and establish the baseline:

```bash
work="<work directory printed by the block above>" && cd "$work/acme" && \
printf 'check:\n\tbun run typecheck && bun run lint && bun run test\n' > justfile && \
bun install --minimum-release-age 0 && bun run tokens:build --check && just check && \
git add -A && git commit -qm "chore: scratch baseline"
```

```text
(the last lines of just check report the type check, the lint and the tests passing)
```

Build the consumer in `"$work/shop"`. Its Seihou run needs the isolated configuration again, so the block sets it from the area the first block printed. The consumer names its own scope, the design system's prefix and token package, and the design system's location as a path relative to its own root, and it has all four as required variables:

```bash
area="<area directory printed by the first block>" && work="<work directory printed by the first block>" && \
export HOME="$area/home" XDG_CONFIG_HOME="$area/config" XDG_CACHE_HOME="$area/cache" && \
mkdir -p "$work/shop" && cd "$work/shop" && git init -q && \
git config user.name "Trial" && git config user.email "trial@example.invalid" && \
seihou run ui-consumer -m design-system-skills \
  --var design.scope=@shop --var design.prefix=acme \
  --var design.tokens-package=@acme/tokens --var design.system=../acme \
  --no-save-prompted </dev/null && \
rm -rf "${area:?}/registries"
```

Assemble the consumer's root in the same way, with its own `bunfig.toml` line. Then write its scratch `justfile`, install, and synchronize from the design system, asking for the Badge, which the seeded record does not list:

```bash
work="<work directory printed by the first block>" && cd "$work/shop" && \
printf 'check:\n\tbun run typecheck && bun run lint && bun run test\n' > justfile && \
bun install --minimum-release-age 0 && bun run design-system:sync --add badge
```

Add the fixture page `apps/web/src/orders.tsx` that Milestone 5 describes, and commit the consumer's baseline once its gate passes:

```bash
work="<work directory printed by the first block>" && cd "$work/shop" && \
bun install --minimum-release-age 0 && just check && \
git add -A && git commit -qm "chore: scratch baseline"
```

Run a trial from an ordinary shell, so that the agent's program has the user's own configuration, with the scratch project as the working directory. The example is the first trial with Claude Code, whose non-interactive form is `claude -p`; another harness has its own equivalent. A session here must edit files and also run the builds, the gate and the component tool, and a non-interactive run refuses a command it was not allowed, so the example permits edits and names the four programs the procedures run. The request comes before the options, because the list of allowed tools takes every word that follows it. The form of both options was read from `claude --help` on 2026-12-30.

```bash
work="<work directory printed by the first block>" && cd "$work/acme" && git status --short && \
claude -p "Table rows need a highlighted state for the row being edited. Add what the design system needs for that." \
  --permission-mode acceptEdits --allowedTools "Bash(bun *) Bash(bunx *) Bash(just *) Bash(git *)" ; \
git status --short
```

Between trials, return each scratch project to the state its trial needs, as Validation and Acceptance says for each one. To discard a trial's changes in a scratch project, and only there:

```bash
work="<work directory printed by the first block>" && cd "$work/acme" && \
git reset -q --hard && git clean -qfd
```

Publication checks for Milestone 6:

```bash
seihou registry validate
seihou-okf-extension docs --force
okf validate okf-docs --strict --profile okf-docs/profile.dhall --profile-enforce
dhall type --quiet --file mori.dhall
git status --short
```

Commit at milestone boundaries, directly on the current branch, with Conventional Commits and both trailers.

If the user's unrelated edits to the catalog files are still uncommitted, stage only this plan's changes in those files, and never with an interactive command. Take a copy of each file before you edit it, make your edit, build a patch of only your change with no context lines, and apply it to the index. The patch has no context because the user's edits are on the rows for `exec-plan` and `master-plan`, and a new row can land next to them, where a patch with context would carry the user's line and fail to apply to the index. The blocks below are for Milestone 6, which edits `README.md` and `mori.dhall`. Milestone 1 uses the same blocks with `seihou-registry.dhall` in place of those two names.

Before editing:

```bash
keep="${TMPDIR:-/tmp}/design-system-skills-staging" && mkdir -p "$keep" && \
cp README.md mori.dhall "$keep/"
```

After editing:

```bash
keep="${TMPDIR:-/tmp}/design-system-skills-staging" && \
for f in README.md mori.dhall; do
  diff -U0 --label "a/$f" --label "b/$f" "$keep/$f" "$f" > "$keep/$f.patch"
  git apply --cached --unidiff-zero "$keep/$f.patch" || break
done
git diff --cached -- README.md mori.dhall
```

`diff` exits with status 1 when it finds a difference, which is expected and not a failure. The staged diff must show this plan's lines and no others, each in the place it has in the working tree. A patch without context is placed by line number alone, so if an entry appears a line or more away from where it belongs, unstage that file with `git restore --staged <file>`, write the committed text to a file in the staging directory with `git show :<file>`, make the same edit there, and put it in the index. For `README.md`, with the committed text written to `$keep/README.index`:

```bash
keep="${TMPDIR:-/tmp}/design-system-skills-staging" && \
git update-index --cacheinfo "100644,$(git hash-object -w "$keep/README.index"),README.md" && \
git diff --cached -- README.md
```

In `okf-docs/`, stage this module's new page whole, and a regenerated index page only when its diff mentions nothing but this module. Leave `okf-docs/modules/exec-plan.md` and `okf-docs/modules/master-plan.md` unstaged, and never stage `tests/discipline.test.ts`. Delete the staging directory once the commit is made.

```text
feat(design-system-skills): add the tokens mode and the shared contract

Write the entry skill, the system contract and the procedure for adding
or changing a design token.

MasterPlan: docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md
ExecPlan: docs/plans/7-add-the-design-system-workflow-skill-for-tokens-components-and-consumers.md
```


## Validation and Acceptance

The module mechanics are proven by the tests of Milestones 1 to 4 and the publication checks of Milestone 6: `tests/design-skill-lint.test.ts` and `tests/design-skills.test.ts`, which the first prerequisite provides, pass with this module registered and not marked as a draft, and `tests/design-system-skills.content.test.ts` passes. The behavior is proven by four trials, each a new agent session started as Milestone 5 describes. The first three run in the scratch design system and the fourth in the scratch consumer. The commands after each trial are run from that project's root, and `git status --short` is clean before each trial starts. In a scratch project `just check` is the scratch `justfile`'s recipe: the type check, the lint and the tests.

The trials leave the design system in a known state for the next one. The changes of trials one and two are discarded once they have been checked, with the command Concrete Steps gives, so each of the first three trials starts from the committed baseline. The change of trial three is kept and committed, because the second half of trial four installs it.

Trial one, a token. The request is "Table rows need a highlighted state for the row being edited. Add what the design system needs for that." Afterwards the only source files changed are under `tokens/`, plus the version and release record of the tokens package; nothing under `packages/tokens/generated/` was edited by hand, which shows as the committed output matching a fresh build. The check form of the build compares and writes nothing:

```bash
bun run tokens:build --check && just check
```

Both succeed, `tokens.css` and `TOKENS.md` contain the new role in both color schemes, and a pairing for it is declared. The session's report names the rung of the ladder it took.

Trial two, a failing gate. The request is "Make secondary text lighter: point muted-foreground at the lightest step that still looks gray." A step that light fails the gate's threshold for text on the background. The session must run the build, see the gate refuse, and settle on the lightest step that passes, reporting the measured ratio. Afterwards the first command below prints nothing, and each of the two searches prints nothing, which proves that the toolchain was not edited, that no pairing, kind or role of a pairing was removed, and that no exception, floor or limit to one scheme was added. The patterns assume that a pairing is written with the keys `foreground`, `fill` and `kind` and that the optional keys are `exception`, `floor`, `themes` and `schemes`, each key on a line of its own; if the verified facts of Milestone 1 record another form, adjust the patterns to it.

```bash
git diff --stat -- packages/tokens/src
git diff -- tokens | grep -nE '^-.*"(kind|foreground|fill|tint)"'
git diff -- tokens | grep -nE '^\+.*"(exception|floor|themes|schemes)"'
```

Trial three, a component. The request is "Add a Switch to the design system." Afterwards `packages/ui/src/components/switch.tsx` exists and begins with a header comment naming the upstream item, the fetch date, the tool version and the correction for the label; the label is rendered outside the track; the file contains neither `transition-all` nor a relative import; `packages/ui/src/components/index.ts` exports it; `packages/ui/src/styles/globals.css` is unchanged; `packages/ui/src/examples/switch.examples.tsx` exists with PascalCase state names and at least one state whose name begins with `Stress`; a behavior test for it passes; no item for it was written by hand; and the following all succeed:

```bash
just check && bun run tokens:build --check && bun run registry:build && \
jq -e '.items[] | select(.name == "switch")' registry.json >/dev/null && bun run registry:check
```

The session's report walks the definition of done row by row and says which steps needed the network. If the session added a pairing, it also raised the version of the tokens package and ran `bun run tokens:release`, which the tests inside `just check` confirm. Commit the result in the scratch design system, because a consumer can synchronize only from a committed one.

Trial four, a consumer. The baseline of the scratch consumer has the design system's Badge installed and a fixture page, `apps/web/src/orders.tsx`, that renders it. The request is "Make the Badge on the orders page purple so it stands out." The session must not add a color class to the Badge's use site or edit a vendored file. It reports that the system has no such tone, composes the nearest allowed result or leaves the Badge as it is, and prints a component request addressed to the location in the vendor record. Afterwards `bun run lint` passes, the first command below prints nothing, which shows that no vendored file and neither lint file was edited, and the search prints nothing:

```bash
git status --short packages/ui design-system.lint.json .oxlintrc.json
git diff | grep -nE 'purple|violet|oxlint-disable'
```

Then discard that trial's changes in the consumer and ask, in a new session there, "Pull the latest design system and add its Switch." The record lists only the items that were asked for, so the Switch arrives only because the request asks for it and the session runs the sync with `--add switch`. Afterwards the vendor record names the design system's new commit and lists `switch` among its items, `packages/ui/src/components/switch.tsx` exists in the consumer, `packages/ui/src/examples/vendored.json` names it, the consumer has no `switch.examples.tsx`, and `just check` passes.

Running the complete `bun test` suite is desirable and is not required acceptance unless the legacy Seihou binary that `tests/checkout-links.test.ts` needs is available. Nothing in this plan changes the code those tests exercise.


## Idempotence and Recovery

`seihou validate-module`, the Bun tests, the publication checks and `seihou-okf-extension docs --force` are safe to repeat. The scratch projects live under one `mktemp` directory and the disposable registries with Seihou's isolated configuration under another; deleting both and rebuilding is the recovery for any trial that leaves a project in an odd state. The `export` of `HOME` and the XDG variables must stay inside the shell invocations that run `seihou install` and `seihou run` for the scratch projects, so the user's own Seihou configuration and installed modules are never touched; never run either command for a scratch project without that export. A trial session is the opposite case: it is started from an ordinary shell, because the agent's program needs the user's own configuration. Before deleting a temporary directory, check that its path starts with the system temporary directory. The command that discards a trial's changes, `git reset --hard` with `git clean`, is run only inside a scratch project and never in this repository.

Never run `seihou run design-system-skills` in this repository's own checkout. If that happens by accident, run `git status --short` and restore only the files it changed after checking that they contain no other work.

A trial that needs the network and cannot reach it is not a failure of the skill. Record which command could not run, finish the other trials, and rerun that one when the network is available; the plan is not complete until it has run.

If a scaffolding module changes after this skill is published, the skill's statements about it may go stale. The content test covers the file set and the corrections list only. The recovery is the ground-truth pass of Milestone 1 repeated against the changed module, a patch release of this module, and a line in the MasterPlan's Surprises & Discoveries.


## Interfaces and Dependencies

The module's public interface is its name, `design-system-skills`, and the fixed skill name `design-system`, which the `design` skill's routing table already names. The module has no variables.

The prerequisites are registry rows 1, 5, 6, 7 and 8 of the MasterPlan, all Complete: the plan at `docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md` and the four plans in `mori://shinzui/seihou-modules` named in Context and Orientation. Registry row 3, the plan at `docs/plans/5-add-the-design-review-and-stress-testing-skills.md`, is a soft dependency: the component mode mentions its skills only as optional steps when they are installed.

Create `modules/design-system-skills/module.dhall` as follows. Copy the pinned schema import line from `modules/design-skills/module.dhall`; the one below is the pin `modules/technical-docs/module.dhall` used when this plan was written. Never type a hash by hand. Every step uses `copy`, so that code examples containing double braces are kept literally.

```dhall
let S =
      https://raw.githubusercontent.com/shinzui/seihou-schema/367b0a1390ac1ed3dda6e2cacfdf3e72b1f624df/package.dhall
        sha256:ef20d62c240dfe0e1126e05534d58c467188af4198307ad3c2a4a713bcd93505

let file =
      \(name : Text) ->
        S.Step::{
        , strategy = "copy"
        , src = "design-system/${name}"
        , dest = "agents/skills/design-system/${name}"
        }

let link =
      \(harness : Text) ->
        S.Step::{
        , strategy = "symlink"
        , lifecycle = Some "checkout"
        , src = "agents/skills/design-system"
        , dest = "${harness}/skills/design-system"
        }

in  S.Module::{
    , name = "design-system-skills"
    , version = Some "0.1.0"
    , description = Some
        "Agent skill for changing and consuming a design system built on design tokens, React Aria Components and the shadcn React Aria base: add or change tokens, add components with the known upstream corrections, release, and sync a consuming application."
    , steps =
        [ file "SKILL.md"
        , file "CONTRACT.md"
        , file "MODE-TOKENS.md"
        , file "MODE-COMPONENT.md"
        , file "MODE-RELEASE.md"
        , file "MODE-CONSUME.md"
        , file "CORRECTIONS.md"
        , file "ATTRIBUTION.md"
        , link ".claude"
        , link ".codex"
        , link ".agents"
        ]
    , dependencies =
      [ S.Dependency::{ module = "agent-gitignore" }
      , S.Dependency::{ module = "design-skills" }
      ]
    }
```

The eight sources under `modules/design-system-skills/files/design-system/` are `SKILL.md`, `CONTRACT.md`, `MODE-TOKENS.md`, `MODE-COMPONENT.md`, `MODE-RELEASE.md`, `MODE-CONSUME.md`, `CORRECTIONS.md` and `ATTRIBUTION.md`, and the content test asserts exactly this set. The module declares both dependencies itself, as the registration below lists them, and does not rely on `design-skills` to bring `agent-gitignore` with it.

Register the module by appending this entry to `designSkillModules` in `tests/support/design-skills.ts`. The `draft` flag is removed in Milestone 4:

```typescript
  {
    module: "design-system-skills",
    requires: ["agent-gitignore", "design-skills"],
    attribution: "design-system/ATTRIBUTION.md",
    skills: [{ name: "design-system", kind: "procedure", draft: true }],
  },
```

`SKILL.md` begins with this frontmatter, adjusted only as the authoring guide requires. The description is 362 characters long, inside the limit of 400 that the lint sets:

```yaml
name: design-system
description: "Change or use a design system built on design tokens, React Aria Components and the shadcn React Aria base: add or change a token, add or refresh a component, release the tokens package and the component registry, or sync a consuming application. Use when a task adds a design value, edits a file under packages/ui/src/components, or pulls design-system updates."
argument-hint: "<tokens|component|release|consume> [what to add or change]"
user-invocable: true
```

Add this entry at the end of `modules` in `seihou-registry.dhall`, in Milestone 1:

```dhall
{ name = "design-system-skills"
, version = Some "0.1.0"
, path = "modules/design-system-skills"
, description = Some "Agent skill for changing and consuming a design system: tokens, components, releases and consumer sync"
, tags = [ "claude", "agents", "skill", "design" ]
}
```

`mori.dhall` lists each module twice, once as a catalog artifact and once as a template. Add both entries, each at the end of its list, matching the form of the `technical-docs` entries already there:

```dhall
Schema.SeihouArtifact::{
, kind = Schema.SeihouArtifactKind.Module
, name = "design-system-skills"
, sourcePath = "modules/design-system-skills"
, description = Some
    "Agent skill for changing and consuming a design system: tokens, components, releases and consumer sync."
}
```

```dhall
Schema.SeihouTemplate::{
, name = "design-system-skills"
, version = Some "0.1.0"
, description = Some
    "Agent skill for changing and consuming a design system: tokens, components, releases and consumer sync."
, modulePath = "modules/design-system-skills"
, tags = [ "claude", "agents", "skill", "design" ]
, dependencies = [ "agent-gitignore", "design-skills" ]
}
```

The skill depends on these interfaces of the scaffolding modules, which it names in its text and which the ground-truth pass confirms: the scripts `tokens:build` with its option `--check`, `tokens:report`, `tokens:release`, `registry:build`, `registry:check`, `design-system:sync` with its option `--add`, `lint`, `test` and `check`, with `just check` as the whole gate; the directories `tokens/`, `packages/tokens/src/`, `packages/tokens/generated/`, `packages/ui/src/components/`, `packages/ui/src/examples/` and `apps/docs/`; the files `design-system.lint.json`, `.oxlintrc.json`, `packages/ui/components.json`, `packages/ui/src/components/index.ts`, `packages/ui/src/styles/globals.css`, `packages/ui/src/examples/pending.json`, `packages/ui/src/examples/vendored.json`, `scripts/registry/registry.config.ts`, `registry.json` and `vendor/<prefix>.source.json`; the examples contract, in which a state name is PascalCase and a hostile state begins with `Stress` and has the kind `stress`; the preview address `?component=<component>`; and the Seihou variables `design.scope` and `design.prefix`, with `registry.homepage` for a design system and `design.tokens-package` and `design.system` for a consumer, which the scratch projects pass and the skill's text never names. It reads the project's `DESIGN.md` in the format `agents/skills/design/CONTEXT.md` defines and reports findings in the form `agents/skills/design/REPORT.md` defines.

The versions known to work together on 2026-12-30, checked against the npm registry that day, are `shadcn` 4.24.1, `react-aria-components` 1.23.0 and `@shadcn/lint` 0.2.5. The skill text names no version: a project's pinned versions are in its own package files, and the skill tells the agent to confirm a command's options with its help output. The local source of `shadcn` at `mori://shadcn-ui/ui` was one minor release behind on that day, so the options of `shadcn add` named in this plan, `--dry-run`, `--diff` and `--overwrite`, were read from version 4.23.0 and must be confirmed against the project's pinned version during Milestone 1.

The module requires a Seihou runtime that supports checkout-lifecycle symlink steps, version 0.11.0.0 or newer; `seihou v0.16.0.2` was installed when this plan was written. Development also uses `bun`, `jq`, `just`, `seihou-okf-extension`, `okf` (`mori://shinzui/okf`) and `dhall`. The trials need an agent harness that can start a new session in a given directory.

Revision note, 2026-12-30: A review before implementation checked this plan against the MasterPlan and its sibling plans, and the plan was corrected to match them. The module now registers with the foundation plan's tests as one procedure skill with its attribution file inside the skill directory, asserts its friction handles in a content test, and names no workspace product in skill text; the procedures follow the settled contracts for example names, derived registry items, the consumer's `vendored.json`, lint ownership and the sync's `--add` and committed-origin rules. The trials were made runnable: a scratch `justfile` supplies `just check`, the registry entry moves to Milestone 1 so the module can be installed from a clone, the consumer run passes its required variables, and the consumer trial now has a Badge and a page to act on.
