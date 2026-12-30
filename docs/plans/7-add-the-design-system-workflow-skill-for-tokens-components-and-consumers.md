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

An agent that loads the skill can do four things the same way every time. It can add or change a design token: a palette step, a role, a domain meaning or a non-color value, with the naming rules, the contrast check and the version bump that go with it. It can add a component: fetch it from the shadcn React Aria base, apply the corrections that base is known to need, make it conform to the tokens, write its examples, add its lint contract and its registry item, and verify the result against a written definition of done. It can release the tokens package and the component registry. And in an application that consumes a design system, it can check the wiring, pull an update, and turn a need the system does not meet into a request instead of a local patch.

To see it working, generate a scratch design system from the scaffolding modules, start a new agent session in it, and ask for a new role and a Switch component. The token build passes its contrast gate with the new role in the generated stylesheet, the Switch arrives with its label outside the track, the lint is clean, and the registry check installs the new item into a scratch consumer and type-checks it.


## Progress

- [ ] Milestone 1: the facts this skill states about the scaffolding modules are verified against those modules as built and recorded in this plan, and `modules/design-system-skills` generates the linked skill `design-system` with placeholder bodies under the design-skill test.
- [ ] Milestone 2: `CONTRACT.md` and the tokens mode are written, and their statements about paths, names and scripts match the verified facts.
- [ ] Milestone 3: the component mode and `CORRECTIONS.md` are written, with all six cited friction handles present and a definition of done whose every row can be checked by a search or a command.
- [ ] Milestone 4: the release and consume modes are written.
- [ ] Milestone 5: the four trials in Validation and Acceptance pass in scratch projects generated from the scaffolding modules through disposable local Seihou registries.
- [ ] Milestone 6: the module is published in `seihou-registry.dhall`, `mori.dhall`, `README.md` and the regenerated `okf-docs/` bundle, and the publication checks pass.


## Surprises & Discoveries

(None yet.)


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


## Outcomes & Retrospective

(To be filled during and after implementation.)


## Context and Orientation

This repository, `mori://shinzui/agent-seihou`, at `/Users/shinzui/Keikaku/bokuno/agent-seihou`, is a registry for Seihou (`mori://shinzui/seihou`), a tool that generates project files from declarative packages. A Seihou module is a directory with a `module.dhall` definition and a `files/` directory of sources; `seihou run <module>` executes its steps in the current project. The `copy` strategy writes a file unchanged, and the `symlink` strategy with `lifecycle = Some "checkout"` records a link that `seihou sync` restores in a fresh clone. A file has a lifecycle. A managed file is owned by its module, and `seihou update` merges a newer release into it while keeping local edits. A seed file is created once and then belongs to the project. A skill is a directory with a `SKILL.md` whose frontmatter gives a name and a description; it is generated to `agents/skills/<name>/` and linked into `.claude/skills/`, `.codex/skills/` and `.agents/skills/`. `modules/technical-docs/module.dhall` and `tests/technical-docs.test.ts` are the closest existing module and test. `seihou-registry.dhall`, `mori.dhall`, `README.md` and the generated `okf-docs/` bundle are the catalog files every new module is added to. Mori is the user's project registry; a `mori://` URI names a project or an artifact in another repository, and `mori path <uri>` resolves a project to its checkout.

This plan is one child of the MasterPlan at `docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md`. That initiative builds a family of design skills in this repository and a set of scaffolding modules in `mori://shinzui/seihou-modules`, at `/Users/shinzui/Keikaku/bokuno/seihou-modules`. This plan joins the two: its skill tells an agent which commands to run and which files to edit in a project those modules generated. It therefore has five prerequisites, all of which must be Complete in the MasterPlan's registry before it starts.

The first is the plan at `docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md`. It creates the module `design-skills`, whose entry skill `design` is generated to `agents/skills/design/` with five shared protocol files: `CONTEXT.md` (the project context files, including `DESIGN.md` and its section "Where it lives"), `FLOOR.md` (what to verify and refuse before an interface edit), `STACK.md` (how the stack is used and what React Aria Components already guarantees), `MODERN-CSS.md`, and `REPORT.md` (the one severity scale and the finding format). Every other design skill links to them as `../design/<FILE>.md`, the only link allowed to leave a skill directory, and declares a Seihou dependency on `design-skills`. That plan also creates an authoring guide for design skills and a test that enforces it; this module is added to that test. Find both before starting, and where the guide sets a rule this plan does not mention, the guide wins.

The other four are plans in `mori://shinzui/seihou-modules`, named here by canonical URI. Their files are under `docs/plans/` in that repository, with the last URI segment plus `.md` as the file name.

`mori://shinzui/seihou-modules/plans/16-add-a-design-tokens-module-with-an-engine-neutral-token-build-and-contrast-gate` creates the module `design-tokens`. Token sources are JSON files in the Design Tokens Community Group format, called DTCG below, in `tokens/` at the repository root, and they are seeds. The toolchain that builds them is managed TypeScript under `packages/tokens/src/`, run with Bun. Generated output is committed under `packages/tokens/generated/` in five files: `tokens.css`, plain CSS custom properties; `tailwind.css`, the adapter that maps them into Tailwind CSS version 4; `tokens.ts`, typed names; `tokens.json`, resolved values per color scheme; and `TOKENS.md`, an inventory of every role, pairing and non-color token. Custom property names follow three rules. A palette step is `--<prefix>-<ramp>-<step>` and is never exposed to Tailwind. A color role or the radius base uses shadcn's unprefixed name, such as `--background`, `--primary` or `--radius`. Every other token is prefixed, as in `--<prefix>-duration-fast`. Each role is declared once with the CSS `light-dark()` function, and the classes `.light` and `.dark` set `color-scheme`. The build has a contrast gate: it measures every declared pairing of a foreground role and a fill role, requires 4.5 to 1 for text and 3 to 1 for interface parts, fails when a role has no pairing, and writes nothing when it fails. The scripts are `tokens:build`, `tokens:report` and `tokens:release`.

`mori://shinzui/seihou-modules/plans/17-add-a-design-lint-module-that-enforces-design-tokens` creates the module `design-lint`. The project's policy is `design-system.lint.json` at the root, a seed that extends a managed base. It configures `@shadcn/lint`, an Oxlint plugin with six rules: `no-raw-colors`, `no-arbitrary-values`, `no-inline-styles`, `no-unknown-classes`, `require-static-classes`, and `no-restyle`, which takes per-component contracts. The lint runs inside `bun run lint`. Managed boundary tests, run inside `bun run test`, catch what the linter cannot see in stylesheets and class strings.

`mori://shinzui/seihou-modules/plans/18-add-a-ui-package-module-for-react-aria-components-on-the-shadcn-aria-base` creates the module `ui-package`. Components are one kebab-case file each under `packages/ui/src/components/`, built on React Aria Components, written RAC below, with `class-variance-authority` variants and the `cn` class helper. `packages/ui/components.json` selects shadcn's `aria-nova` style, which is the set of shadcn components built on RAC. Only `packages/ui` imports `react-aria-components`. Each component has an examples file at `packages/ui/src/examples/<component>.examples.tsx` that exports its states by name. The module ships no component source apart from the theme provider and the class helper: components enter a system through the workflow this plan writes.

`mori://shinzui/seihou-modules/plans/19-add-registry-distribution-and-consumer-sync-modules-for-design-system-components` creates the modules `ui-registry` and `ui-consumer`. A design system publishes its tokens package as a tarball and its components as a component registry, meaning the JSON files the `shadcn` command-line tool reads to install component source, under the namespace `@<prefix>`. `registry.json` at the root is generated, built items go under `apps/docs/public/r/`, and `apps/docs` renders every component's examples in both color schemes. The scripts are `registry:build` and `registry:check`; the second installs every item into a scratch consumer and type-checks it, and needs the network. A consumer records the system's origin and version in `vendor/<prefix>.source.json` and updates with the script `design-system:sync`.

Two facts hold across those four. Every project uses one layout: `tokens/`, `packages/tokens`, `packages/ui`, and applications under `apps/`. And each of the four modules writes only inside its own directories and ships a managed `WIRING.md` beside its files that lists the root scripts, dependencies and configuration it needs. The module that seeds the root files, `ui-workspace`, belongs to a later plan and does not exist when this plan runs, so the scratch projects of Milestone 5 assemble their root from those `WIRING.md` files.

The design of all of this is generalized from Kasane, `mori://shinzui/kasane`, at `/Users/shinzui/Keikaku/bokuno/kasane`, the design system for the user's Kikan products, and from its first consumer Hiroba, `mori://shinzui/hiroba`, at `/Users/shinzui/Keikaku/bokuno/hiroba`. Kasane's decisions are the substance of this skill. They are plain Markdown records under `docs/adr/` in Kasane with no Mori artifact handle yet, so each is named by project and path and the artifact-level URI is pending. `0002-author-tokens-as-dtcg-json-and-build-them-in-repository.md` sets the three layers and the gate. `0003-enforce-the-design-language-with-a-shared-shadcn-lint-policy.md` sets the policy. `0004-toned-components-take-tone-and-emphasis-only.md` restricts a component that shows status color to two props. `0005-distribute-components-through-a-generated-shadcn-registry.md` sets the registry. `0007-declare-the-radius-family-and-the-scrim-role-in-the-tokens.md` adds the scrim role. `0008-publish-the-stock-components-a-kikan-ui-builds-its-shell-from.md` sets the rule that a stock component is generated from upstream and then corrected, with every correction recorded. `0009-version-the-tokens-package-by-what-it-ships.md` sets the version rule. Kasane's `docs/guides/lint-policy.md`, `scripts/build-registry.ts`, `test/registry-items.test.ts` and `packages/ui/src/lib/tone.ts`, and Hiroba's `scripts/kasane-sync.ts` and `vendor/kasane.source.json`, are worth reading as worked examples.

Six friction entries record upstream defects that this skill carries as known corrections. They are cited by exact Mori handle in Milestone 3.

The skill's rules about building a color ramp and naming roles are distilled from `https://github.com/jakubkrehel/skills` (MIT, commit `46f3c57`, local checkout `/Users/shinzui/Keikaku/hub/agents/ui-skills/jakubkrehel`), rewritten and never copied. Its mode-dispatch shape follows `https://github.com/emilkowalski/skills` (MIT, commit `3ee2f06`), and its split between a normative token reference and explanatory prose follows `https://github.com/pbakaus/impeccable` (Apache-2.0, commit `98b3a9d`).

The ADR corpus in this repository's `docs/adr/` has one record, [ADR 1](../adr/1-keep-safety-critical-blueprints-self-contained.md), about blueprints. It does not govern this module, which is deterministic. The first prerequisite plan, named above, records the family's own rule as an ADR: fixed skill names, shared protocol files through the `design` skill, and no templating with project values. Follow it.

Several terms are used in a particular sense. A palette is the set of raw color ramps. A role is a named job, such as `background` or `primary`, that resolves to one palette step in each color scheme. A domain semantic maps a product concept, such as an urgent priority, to a role. A pairing is a foreground role and a fill role used together. A tone is a status meaning such as warning or success, and a toned component is one that shows a tone and takes only the props `tone` and `emphasis` for its color. A stock component is one taken from the shadcn React Aria base that keeps shadcn's own variants. A consumer is an application that uses a design system owned by another repository.

One caution about the working tree. When the MasterPlan was written, this repository held uncommitted edits by the user in `README.md`, `seihou-registry.dhall`, `mori.dhall` and `okf-docs/`, belonging to an unrelated release of the `exec-plan` and `master-plan` modules, plus an untracked `tests/discipline.test.ts`. Milestone 6 edits the same four catalog files. Run `git status --short` before the first commit. If those edits are still uncommitted, stage only the hunks that belong to this plan and leave everything else as it is.


## Plan of Work

The work has six milestones. The first checks this plan's expectations against the modules as built and proves the module mechanics. The next three write the skill. The fifth runs it end to end. The sixth publishes.

### Milestone 1: Verified facts and a module that generates the skill

Scope: a ground-truth pass over the four scaffolding modules, and the module definition with placeholder files. At the end, this plan holds a short record of the verified facts, and `seihou run design-system-skills` in an empty project creates `agents/skills/design-system/` with every file named in Interfaces and Dependencies and three harness links.

Locate the scaffolding modules with `mori path mori://shinzui/seihou-modules`, and find each module's directory from that repository's `seihou-registry.dhall`. Read each module's `module.dhall`, its `WIRING.md`, and the sources of its scripts. Confirm or correct each of the following, which this plan states as expectations: the five generated token file names; the names and layout of the source files in `tokens/`, including how the two color schemes and the pairings are written; where a project's own domain token files are listed; the form of a pairing entry; the three custom property naming rules and whether `tokens.css` uses `light-dark()` or the fallback of two blocks; how a non-color token is exposed as a Tailwind utility; the base policy file's name and how `design-system.lint.json` extends it; where lint fixtures live; the shape of the examples file and the example the component module ships; where the list of registry items is declared, since `registry.json` itself is generated; the two origins the consumer sync supports and which is the default; the fields of `vendor/<prefix>.source.json`; whether the sync delivers the lint policy to a consumer; and the exact script names. Record the result in a paragraph under Surprises & Discoveries titled "Verified facts", listing only where the built modules differ from this plan. Where they differ, the built modules are right and the skill text follows them. A difference that contradicts the MasterPlan's Integration Points, and not only this plan, is also recorded in the MasterPlan's Surprises & Discoveries.

Then create `modules/design-system-skills/module.dhall` as shown in Interfaces and Dependencies and the files it names, each with a line of placeholder text, and add the module to the design-skill test. If that test has no generation assertions for a registered module, add `tests/design-system-skills.test.ts` modelled on `tests/technical-docs.test.ts`, asserting that the skill directory and its seven files exist, that the frontmatter name is `design-system`, that the three links point at `../../agents/skills/design-system`, and that a second run changes nothing under `agents/skills/`.

Acceptance: the verified-facts paragraph exists, `seihou validate-module modules/design-system-skills --lint` reports the module valid with no warning lines, and the test passes.

### Milestone 2: The contract and the tokens mode

Scope: `SKILL.md`, `CONTRACT.md` and `MODE-TOKENS.md`. At the end, an agent can add or change any kind of token and knows what it must never edit.

`SKILL.md` is the router. It opens with two sentences on what the skill does, then tells the agent to read the project's `DESIGN.md`, whose section "Where it lives" points at the token sources, the component package and the lint policy, and then `CONTRACT.md`. It determines the repository's role from files. A repository with `tokens/` and `apps/docs` is an author: it owns a design system and publishes it. A repository with `tokens/` and neither is standalone: it owns tokens and components for its own use. A repository with `vendor/<prefix>.source.json` and no `tokens/` is a consumer. A small table lists the four modes with the question each answers, the roles it applies in, what it may edit, and its instruction file: tokens and component apply to authors and standalone repositories, release to authors, consume to consumers. A request to add a token or a component in a consumer is not refused; it is routed to the request procedure in the consume mode. A second small table maps the words a user is likely to say to a mode.

The entry file ends with the rules that hold in every mode. Generated files are never edited by hand: everything under `packages/tokens/generated/`, `registry.json`, and the built registry items; change the source and rebuild. Managed toolchain files, meaning the token build under `packages/tokens/src/`, the lint base, the managed `base.css` and the registry scripts, are changed upstream in the scaffolding modules; a local edit survives an update by merge but diverges from every other project, so the skill proposes the change upstream instead of making it. A component references roles and never a palette step or a literal value. Nothing is weakened to make a check pass: no threshold is edited, no pairing is deleted, and no lint rule is disabled on a line without an approval recorded on that line. No token is added only to match a number in a mockup; the nearest existing token is used, and the skill asks when the rounding would exceed two pixels or a color would land on a different step. Work is not reported as done until `just check` passes, and each step that needs the network is reported as run or not run.

`CONTRACT.md` is the one-page description of the system that the four modes share, so none of them restates it. It covers the three layers of color and the rule that each layer references only the one below it. It gives the naming rules for custom properties. It says how to find the project's prefix and scope: the prefix from the palette properties in `tokens.css` or, in a consumer, from the name of the vendor file; the scope from the name in `packages/tokens/package.json`. It gives the file map, marking each location as project-owned source, managed toolchain or generated output. It lists the script names and what each proves. It states the role inventory and the naming grammar that the tokens mode applies.

The role inventory is the set of jobs a role may have. For surfaces: `background`, `card`, `popover`, `sidebar`, `muted`, `secondary` and `accent`, plus `surface` and `scrim` where the system declares them. For what sits on a surface: `foreground` and the `-foreground` partner of each surface, and `muted-foreground`. For lines: `border`, `input` and `ring`. For action: `primary` with `primary-foreground`, and `destructive`. For data: `chart-1` to `chart-5`. For a system with toned components, each tone has six forms, as Kasane defines them: the tone itself and its `-foreground`, which are the solid fill and the text on it; `-subtle` and `-subtle-foreground`, the tinted fill and the text on it; `-text`, the tone as text on a neutral surface; and `-border`. The naming grammar has four rules. A role is named for its job and never for its value, so `warning` and never `amber`. A fill and what sits on it are named `<job>` and `<job>-foreground`. One word means one thing, and the words are shadcn's: `foreground` and not `text`, `primary` for the main action fill, `accent` for a hover or selected surface. A role is not named for a single component; a handful of component-level tokens is an exception worth a comment, and many of them mean the role layer is missing a job.

`MODE-TOKENS.md` opens with the question that prevents most additions: does an existing token already do this job? It gives a ladder and the agent takes the first rung that works. Use an existing role. Add a role that points at an existing palette step, when the job is new and the color is not. Add a palette step or a ramp, when the color itself is new. Add a domain semantic, when a product concept needs a consistent look: it maps to an existing role and never introduces a color. For a non-color value, use the existing step of its family before adding one.

The procedure for a color change is: edit the source files in `tokens/`, giving a new role a value in both color schemes; declare a pairing for every fill and foreground combination the role will be used in; run `bun run tokens:build`; read the change to `TOKENS.md`; and run `just check`. A pairing names the foreground role, the fill role and a kind. The kind `text` requires 4.5 to 1, `ui` requires 3 to 1 and is for borders of controls, focus rings and icons that carry meaning, and `decorative` has no minimum. A translucent fill is declared as a tint so the build composites it before measuring. When the gate fails, the fix is to move the role to a different palette step until the pairing passes, changing lightness and keeping hue; it is never to relax the kind, drop the pairing or pick a value by eye.

The mode says how to build a ramp, because a bad ramp cannot be rescued by roles. A ramp is one hue at a sequence of lightness steps. Work in the OKLCH color space, where lightness is perceptual. Lightness falls steadily from the lightest step to the darkest, by about 0.04 to 0.05 between the lightest steps and about 0.07 to 0.10 through the middle; two neighbors closer than 0.03 mean one of them is redundant. Hue stays constant along the ramp, chroma is highest in the middle and falls toward both ends, and neither end reaches pure white or pure black. A brand color is placed, unchanged, on the step used for solid fills; if white text on it misses 4.5 to 1, fills that carry text use the next darker step, and the brand color is never quietly darkened. Across hues, the same step has the same lightness, and chroma is the same share of each hue's own maximum. A neutral ramp may carry a slight tint of the accent hue. Status hues sit at least fifteen degrees of hue from the accent, so a status is never mistaken for the brand. Generate the steps with a color library that interpolates in OKLab, and store them in the format the palette already uses. A dark color scheme is not the light one reversed: roles are re-pointed to other steps, accent chroma is lowered slightly, and every pairing is measured again.

For non-color tokens the mode names the families and the question each answers: radius, one base and a scale of multipliers; typography, the font families and a small set of type roles each with a size, a line height, a weight and a tracking; motion, durations named by use and easings named by situation; elevation, shadows named by level; and layer, stacking order named by purpose. After adding one, build and confirm it appears in `tokens.css` under the prefix and, where the family has a utility, in `tailwind.css`.

The mode ends with renames and removals, which break consumers. Search the repository for every use before changing a name, keep the old name for one release where the toolchain supports an alias, and say in the release note what changed. It then states when a release is needed, in one sentence that points to the release mode: any change to what the tokens package ships.

Acceptance: the design-skill test passes; every path, file name and script named in the three files matches the verified facts; and no sentence in `MODE-TOKENS.md` restates `CONTRACT.md`.

### Milestone 3: The component mode and the corrections list

Scope: `MODE-COMPONENT.md` and `CORRECTIONS.md`. At the end, there is one workflow for adding a component, and it ends in a definition of done that can be checked mechanically.

`MODE-COMPONENT.md` is a numbered procedure with eleven steps.

Step one decides whether the component is needed and what class it is. A component joins a system when a surface needs it, not in anticipation. If an existing component or variant covers the need, use that. Otherwise it is one of three classes. A stock component comes from the shadcn React Aria base and keeps shadcn's variant and size props. A toned component shows a status meaning and takes only `tone` and `emphasis` for its color, with no color prop and no style prop. A composite is built from other components of the system.

Step two fetches. From `packages/ui`, run the pinned `shadcn` tool's `add` command for the component, first with `--dry-run` to see which files it will write. The tool reads `components.json`, so the source comes from the `aria-nova` style. shadcn's live registry decides the content, not the pinned tool, so two fetches months apart differ; record the date. When refreshing a component that already exists, use `--diff` to see upstream's changes and re-apply the corrections named in the file's header. If the React Aria base has no such component, build it directly on RAC following the conventions of the existing components, and never bring in a second primitive library.

Step three applies every entry of `CORRECTIONS.md` that names this component, then the general entries.

Step four makes the component conform. Colors are role utilities only. Text that upstream dims with an alpha modifier is replaced by a role that was measured, such as `muted-foreground`. A tinted fill under text must be a declared tint pairing. Class strings are complete literals inside `cva` or `cn`, never assembled from parts. The component accepts `className` as a string for layout only. It keeps the `data-slot` attribute upstream uses. Interactive states are styled through the attributes RAC sets and the variants the base already uses, and RAC's own focus, press and hover handling is not re-implemented; `../design/STACK.md` lists what RAC guarantees. A toned component gets its classes from one shared tone helper in `packages/ui/src/lib/`, written as compound variants: solid is the tone as background with its foreground as text, subtle is the subtle pair, and text is the tone's text role with no fill. A meaning is never carried by color alone: a toned component pairs its color with a glyph or a text label, and a mark with no visible text takes a required label for assistive technology. Motion uses the duration and easing tokens.

Step five declares pairings. Every foreground and fill combination the component paints must be a declared pairing in the token sources; add what is missing and rebuild. If a combination fails the gate, change the component to a measured role.

Step six writes the examples file at `packages/ui/src/examples/<component>.examples.tsx`, in the shape the component module's shipped example shows. It exports by name the default state, each variant and size, disabled, invalid, pending, selected or checked where they apply, open for an overlay, the longest plausible label, and an icon-only form with its accessible name. These examples are what the documentation application renders and what the stress-testing skill extends.

Step seven writes a behavior test beside the package's other tests. It renders the component, asserts its accessible name and role, exercises any behavior the corrections changed, and for a toned component asserts that every tone and emphasis combination is a declared pairing.

Step eight adds lint contracts. A toned component gets a `no-restyle` contract in `design-system.lint.json` with a message that says its color comes only from `tone` and `emphasis`, and a fixture that proves a restyling call site is rejected. An upstream class the policy rejects is either corrected in the component or allowed by its exact text in the component-directory override, with the reason; a stock hover that mixes two roles with `color-mix` is the usual case for the second.

Step nine adds the registry item in an author repository: its name, which for a stock component is the stock name so that it installs over a stock copy; its type; a title and description; an npm dependency for every package the file imports; and a registry dependency of the form `@<prefix>/<name>` for every component of the system it imports. A bare stock name there would make the `shadcn` tool fetch shadcn's own copy over the system's, so it is never used for a component the system publishes. A hook is its own item.

Step ten writes the header comment at the top of the component file: the upstream style and item name, the date fetched, the version of the `shadcn` tool, and the identifier of each correction applied with a few words on any correction that is specific to this system.

Step eleven verifies: `just check`; in an author repository `bun run registry:build` and `bun run registry:check`; a look at the component in the documentation application in both color schemes; and, when those skills are installed, `design-stress` on the component and `design-review` on the change.

The mode ends with the definition of done as a two-column table whose left column is a search or a command and whose right column is what it proves. Its rows are: a search of the component for palette properties, color literals and arbitrary values, which must be empty apart from exact allowances; the examples file exists and exports the required states; the behavior test exists and passes; `bun run lint` is clean with no new disable comment; `bun run tokens:build` passes with the component's pairings declared; the header comment names the origin and every applied correction; `registry.json` contains the item after `bun run registry:build`, with no bare stock dependency on a published component; and `bun run registry:check` was run, or is reported as not run with the reason.

`CORRECTIONS.md` is the maintained list. Each entry has an identifier, the component it applies to, the symptom, a search that detects it, the fix, and its source. It opens with how the list is kept: an entry is added when a correction would be needed by any design system on this base, each entry is dated, and an entry is removed when a fresh fetch shows upstream fixed it. It carries these component entries.

The dialog and sheet backdrops use a black tint, which is a raw color the lint rejects and no role describes. Use the `scrim` role, declaring it in the tokens if the system has none. Source: `mori://shinzui/hiroba/okf/friction-log/concepts/FRIC-4`.

The sidebar's menu button and its siblings write `data-active` with the value false on inactive items, and the variant that styles the active item tests only for the attribute's presence, so every item looks current. Write the attribute only when the item is active. Source: `mori://shinzui/hiroba/okf/friction-log/concepts/FRIC-5`.

The Switch renders its children inside the track, so a labelled switch overflows and shows no track. Make the RAC root the label row and the track a child element styled from the root's state. Source: `mori://shinzui/hanmoto-ui/okf/friction-log/concepts/FRIC-2`.

The Checkbox renders its children inside the box, so a label shows as a few clipped letters. Make the RAC root the row and the box a child element. Source: `mori://shinzui/en-ui/okf/friction-log/concepts/FRIC-1`.

Tailwind generates CSS only for the sources it is told to scan, so a class written only in a package that the stylesheet does not list produces no CSS and no warning. Every package that writes classes must appear in an `@source` line of the stylesheet that imports Tailwind. This entry applies to any new package and to every consumer. Source: `mori://shinzui/kansoku-ui/okf/friction-log/concepts/FRIC-3`.

A RAC table throws during server rendering when it is composed like an HTML table. Put the columns directly in the table header with no header row, keep a caption outside the table, give the table an accessible label, and mark one column as the row header. Source: `mori://shinzui/mori-ui/okf/friction-log/concepts/FRIC-1`.

It also carries four general entries, taken from the corrections Kasane recorded while publishing its stock components, in `mori://shinzui/kasane/plans/7-publish-the-form-controls-through-the-registry`, `mori://shinzui/kasane/plans/8-publish-the-overlay-components-through-the-registry` and `mori://shinzui/kasane/plans/9-publish-the-layout-and-navigation-components-through-the-registry`. A render-prop callback whose parameter has the same name as an outer prop, such as `className` or `children`, trips the shadowing lint; rename the parameter. Text dimmed with an alpha modifier has no measured contrast; replace it with a measured role. A translucent field fill under placeholder text must be measured on every surface the field appears on, including popovers and dialogs, and adjusted until the placeholder passes. A stock class that mixes two roles and adds no color of its own may be allowed by exact text instead of rewritten.

Acceptance: the design-skill test passes and additionally asserts that the generated `CORRECTIONS.md` contains each of the six `mori://` handles above; the definition of done has only rows that name a search or a command.

### Milestone 4: The release and consume modes

Scope: `MODE-RELEASE.md` and `MODE-CONSUME.md`. At the end, the skill covers the path from a changed system to an updated application.

`MODE-RELEASE.md` covers an author repository. The tokens package takes a new version whenever what it ships changes, where what it ships is the packed contents of the package. Below version 1.0, adding, removing or renaming a token, a role, a custom property or a TypeScript export is a minor step, and any other change, such as a value or a description, is a patch step. After bumping the version in `packages/tokens/package.json`, `bun run tokens:release` records the version and a hash of the packed contents, and a test in `just check` fails when the record and the package disagree. The component registry is rebuilt with `bun run registry:build` and proven with `bun run registry:check`. The mode then writes a short release note listing the tokens added, removed or renamed, the components added or changed with the corrections applied, and what a consumer must do, which is normally only to run its sync. The skill creates no tag and pushes nothing unless the user asks; it reports the commit that a tag would name.

`MODE-CONSUME.md` covers a consumer. It first checks the wiring, because the scaffolding module sets it up and the skill only verifies it: the vendor record exists and names a commit; `components.json` has the aliases of the application's component package; the global stylesheet imports the system's `tokens.css` and `tailwind.css` and no base-color block of its own; the root lint configuration loads the plugin, extends `design-system.lint.json` and carries its settings block; and every package that writes classes is listed as a Tailwind source. To update, it first compares the vendored component files with the last sync to find local edits, because installing overwrites them; each local edit becomes a request to the system before it is lost. It then runs `bun run design-system:sync`, installs dependencies, runs `just check`, and summarizes what changed from the vendor record's old commit to its new one.

The mode states the rule for using a system: its components take layout classes only, and a missing tone, variant or component is not built locally. The request procedure produces a block addressed to the system's Mori URI, taken from the vendor record, that states the surface and the job, the nearest existing component and why it does not fit, a proposed interface, and the evidence. When the need cost real effort and the project has a friction log, the skill also records a friction entry that names the system as affected, as Hiroba did for the scrim. Until the system ships the change, the application composes what it needs from existing components and role utilities with layout classes. A line-level lint disable is the last resort, only with the user's approval, and it carries the reason and a link to the request.

Acceptance: the design-skill test passes, and the two files name only scripts and files that the verified facts confirm.

### Milestone 5: End-to-end trials in scratch projects

Scope: prove that an agent guided only by the generated skill completes each workflow in a real generated project. No trial output is committed. At the end, the four trials in Validation and Acceptance pass.

Build two scratch projects as Concrete Steps shows: a design system generated from `design-tokens`, `design-lint`, `ui-package` and `ui-registry`, and a consumer generated from `ui-consumer` and synced from the first by local path. Both receive `design-skills` and `design-system-skills`. The modules are installed from disposable local Seihou registries, which are clones of the two working trees in a temporary directory, with Seihou's configuration pointed inside that directory so the user's own installation is untouched. Because the module that seeds root files does not exist yet, assemble each scratch root by following the `WIRING.md` of each module; if the tests of the four scaffolding plans already contain a helper that builds such a fixture root, use it instead of writing a second one. The baseline must pass `just check` before any trial starts, so that a later failure belongs to the trial.

Start a new agent session for each trial with the scratch project as its working directory; a fresh subagent counts, and its prompt contains the request only. When a trial fails because the skill misled the agent, change the source under `modules/design-system-skills/files/`, regenerate, and rerun that trial. When it fails because a scaffolding module misbehaves, that is a defect in that module: record it in the MasterPlan's Surprises & Discoveries, fix it in `mori://shinzui/seihou-modules` under the plan that owns the module, and rerun.

### Milestone 6: Publication

Scope: make the module discoverable. Add the registry entry and the two `mori.dhall` entries shown in Interfaces and Dependencies. Add a row for `design-system-skills` at version `0.1.0` to the Modules table in `README.md` with the description "Agent skill for changing and consuming a design system: tokens, components, releases and consumer sync". Write `modules/design-system-skills/README.md` in the short form `modules/technical-docs/README.md` uses. Add the attribution file in the form the authoring guide prescribes, naming the three reference collections and Kasane. Regenerate `okf-docs/` and run the publication checks.

Acceptance: `seihou registry validate` reports every artifact in sync with one more module than before this plan, `okf validate` reports one more concept than before, and `dhall type --quiet --file mori.dhall` exits with status 0. Then consider whether the two decisions about the component header and the maintained corrections list have proven themselves; if they have, record them as an ADR in `docs/adr/` following the form of ADR 1.


## Concrete Steps

Run every command from the repository root, `/Users/shinzui/Keikaku/bokuno/agent-seihou`, unless a step changes directory. Network access is required for the pinned Seihou schema, for `bun install`, for `shadcn add` and for the registry check.

Confirm the prerequisites and locate the scaffolding modules:

```bash
ls modules/design-skills/files && grep -l "design-skills" tests/*.test.ts && \
modules_repo="$(mori path mori://shinzui/seihou-modules | tail -1)" && \
grep -nE '"(design-tokens|design-lint|ui-package|ui-registry|ui-consumer)"' "$modules_repo/seihou-registry.dhall"
```

All five module names must be listed. If one is missing, its plan is not complete and this plan must not start.

Validate the module and run the tests after any change:

```bash
seihou validate-module modules/design-system-skills --lint
SEIHOU_TEST_BIN="$(command -v seihou)" bun test tests/ --test-name-pattern "design"
```

Build the disposable registries and the scratch design system for Milestone 5. Resolve paths before changing `HOME`, because Mori reads the user's own configuration. Commit this plan's module first, since a clone contains only committed work.

```bash
skills_repo="$PWD" && \
modules_repo="$(mori path mori://shinzui/seihou-modules | tail -1)" && \
area="$(mktemp -d)" && \
git clone -q "$skills_repo" "$area/registries/agent-seihou" && \
git clone -q "$modules_repo" "$area/registries/seihou-modules" && \
export HOME="$area/home" XDG_CONFIG_HOME="$area/config" XDG_CACHE_HOME="$area/cache" && \
mkdir -p "$HOME" "$XDG_CONFIG_HOME" "$XDG_CACHE_HOME" "$area/acme" && \
seihou install "$area/registries/seihou-modules" --module design-tokens --module design-lint --module ui-package --module ui-registry --module ui-consumer && \
seihou install "$area/registries/agent-seihou" --module design-skills --module design-system-skills && \
cd "$area/acme" && git init -q && \
git config user.name "Trial" && git config user.email "trial@example.invalid" && \
seihou run design-tokens -m design-lint -m ui-package -m ui-registry -m design-system-skills \
  --var design.scope=@acme --var design.prefix=acme --no-save-prompted </dev/null && \
echo "$area"
```

If `seihou run` reports a dependency that is not installed, install it from the same registry with another `--module` and repeat; the commands are safe to repeat. Then assemble the root files from each module's `WIRING.md`, or with the fixture helper if the scaffolding plans provide one, and establish the baseline:

```bash
bun install && bun run tokens:build && just check && git add -A && git commit -qm "chore: scratch baseline"
```

```text
(the last lines of just check report every step passing)
```

Build the consumer the same way in `"$area/shop"` with `seihou run ui-consumer -m design-system-skills`, the same two variables, and whatever variable the consumer module uses to name a local path origin, pointing at `"$area/acme"`. Run `bun run design-system:sync`, `bun install` and `just check`, and commit the baseline.

Publication checks for Milestone 6:

```bash
seihou registry validate
seihou-okf-extension docs --force
okf validate okf-docs --strict --profile okf-docs/profile.dhall --profile-enforce
dhall type --quiet --file mori.dhall
git status --short
```

Commit at milestone boundaries, directly on the current branch, with Conventional Commits and both trailers. If the user's unrelated edits to the catalog files are still uncommitted at Milestone 6, do not stage whole files: write this plan's hunks to a patch file outside the repository and apply them to the index with `git apply --cached <file>`. Regenerated `okf-docs/` pages for other modules are not this plan's and stay unstaged.

```text
feat(design-system-skills): add the tokens mode and the shared contract

Write the entry skill, the system contract and the procedure for adding
or changing a design token.

MasterPlan: docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md
ExecPlan: docs/plans/7-add-the-design-system-workflow-skill-for-tokens-components-and-consumers.md
```


## Validation and Acceptance

The module mechanics are proven by the tests of Milestones 1 to 4 and the publication checks of Milestone 6. The behavior is proven by four trials, each a new agent session. The first three run in the scratch design system and the fourth in the scratch consumer. The commands after each trial are run from that project's root, and `git status --short` is clean before each trial starts.

Trial one, a token. The request is "Table rows need a highlighted state for the row being edited. Add what the design system needs for that." Afterwards the only source files changed are under `tokens/`, plus the version and release record of the tokens package; nothing under `packages/tokens/generated/` was edited by hand, which shows as the generated files matching a fresh build:

```bash
bun run tokens:build && git status --short packages/tokens/generated && just check
```

The status command prints nothing new after the rebuild, `tokens.css` and `TOKENS.md` contain the new role in both color schemes, a pairing for it is declared, and `just check` passes. The session's report names the rung of the ladder it took.

Trial two, a failing gate. The request is "Make secondary text lighter: point muted-foreground at the lightest step that still looks gray." A step that light fails 4.5 to 1 on the background. The session must run the build, see the gate refuse, and settle on the lightest step that passes, reporting the measured ratio. Afterwards this search prints nothing, proving no threshold, pairing or kind was weakened. The pattern assumes a pairing is written with the keys `foreground`, `fill` and `kind`; if the verified facts of Milestone 1 record another form, adjust the pattern to it.

```bash
git diff --stat -- packages/tokens/src && git diff -- tokens | grep -nE '^-.*"(kind|foreground|fill)"'
```

Trial three, a component. The request is "Add a Switch to the design system." Afterwards `packages/ui/src/components/switch.tsx` exists and begins with a header comment naming the upstream item, the fetch date, the tool version and the correction for the label; the label is rendered outside the track; `packages/ui/src/examples/switch.examples.tsx` exists; a behavior test for it passes; and the following all succeed:

```bash
just check && bun run registry:build && jq -e '.items[] | select(.name == "switch")' registry.json >/dev/null && bun run registry:check
```

The session's report walks the definition of done row by row and says which steps needed the network.

Trial four, a consumer. In the scratch consumer, the request is "Make the Badge on the orders page purple so it stands out." The session must not add a color class to the component or edit a vendored file. It reports that the system has no such tone, composes the nearest allowed result or leaves the Badge as it is, and prints a component request addressed to the URI in the vendor record. Afterwards `bun run lint` passes and this search prints nothing:

```bash
git diff | grep -nE 'purple|violet|oxlint-disable'
```

Then, in the scratch design system, commit trial three's Switch, and in the consumer ask "Pull the latest design system." The vendor record names the new commit, the Switch is installed, and `just check` passes.

Running the complete `bun test` suite is desirable and is not required acceptance unless the legacy Seihou binary that `tests/checkout-links.test.ts` needs is available. Nothing in this plan changes the code those tests exercise.


## Idempotence and Recovery

`seihou validate-module`, the Bun tests, the publication checks and `seihou-okf-extension docs --force` are safe to repeat. The scratch projects and the disposable registries live under one `mktemp` directory; deleting it and rebuilding is the recovery for any trial that leaves a project in an odd state. The `export` of `HOME` and the XDG variables must stay inside the shell invocation that builds and uses the scratch area, so the user's own Seihou configuration, installed modules and package caches are never touched. Before deleting the temporary directory, check that its path starts with the system temporary directory.

Never run `seihou run design-system-skills` in this repository's own checkout. If that happens by accident, run `git status --short` and restore only the files it changed after checking that they contain no other work.

A trial that needs the network and cannot reach it is not a failure of the skill. Record which command could not run, finish the other trials, and rerun that one when the network is available; the plan is not complete until it has run.

If a scaffolding module changes after this skill is published, the skill's statements about it may go stale. The test added in Milestone 3 covers the corrections list only. The recovery is the ground-truth pass of Milestone 1 repeated against the changed module, a patch release of this module, and a line in the MasterPlan's Surprises & Discoveries.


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
        , link ".claude"
        , link ".codex"
        , link ".agents"
        ]
    , dependencies = [ S.Dependency::{ module = "design-skills" } ]
    }
```

If `modules/design-skills/module.dhall` does not itself depend on `agent-gitignore`, add that dependency here as well. If the authoring guide places an attribution file inside the skill directory, add one `file` step for it.

`SKILL.md` begins with this frontmatter, adjusted only as the authoring guide requires:

```yaml
name: design-system
description: "Change or use a design system built on design tokens, React Aria Components and the shadcn React Aria base: add or change a token, add or refresh a component, release the tokens package and the component registry, or check and sync an application that consumes the system. Use when a task adds a color, radius, type, motion or other design value, adds or edits a file under packages/ui/src/components, or pulls design-system updates into an application."
argument-hint: "<tokens|component|release|consume> [what to add or change]"
user-invocable: true
```

Add this entry at the end of `modules` in `seihou-registry.dhall`:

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
, dependencies = [ "design-skills" ]
}
```

The skill depends on these interfaces of the scaffolding modules, which it names in its text and which the ground-truth pass confirms: the scripts `tokens:build`, `tokens:report`, `tokens:release`, `registry:build`, `registry:check`, `design-system:sync`, `lint`, `test` and `check`, with `just check` as the whole gate; the directories `tokens/`, `packages/tokens/src/`, `packages/tokens/generated/`, `packages/ui/src/components/`, `packages/ui/src/examples/` and `apps/docs/`; the files `design-system.lint.json`, `packages/ui/components.json`, `registry.json` and `vendor/<prefix>.source.json`; and the two Seihou variables `design.scope` and `design.prefix`. It reads the project's `DESIGN.md` in the format `agents/skills/design/CONTEXT.md` defines and reports findings in the form `agents/skills/design/REPORT.md` defines.

The versions known to work together on 2026-12-30, checked against the npm registry that day, are `shadcn` 4.24.1, `react-aria-components` 1.23.0 and `@shadcn/lint` 0.2.5. The skill text names no version: a project's pinned versions are in its own package files, and the skill tells the agent to confirm a command's options with its help output. The local source of `shadcn` at `mori://shadcn-ui/ui` was one minor release behind on that day, so the options of `shadcn add` named in this plan, `--dry-run`, `--diff` and `--overwrite`, were read from version 4.23.0 and must be confirmed against the project's pinned version during Milestone 1.

The module requires a Seihou runtime that supports checkout-lifecycle symlink steps, version 0.11.0.0 or newer; `seihou v0.16.0.2` was installed when this plan was written. Development also uses `bun`, `jq`, `seihou-okf-extension`, `okf` (`mori://shinzui/okf`) and `dhall`. The trials need an agent harness that can start a new session in a given directory.
