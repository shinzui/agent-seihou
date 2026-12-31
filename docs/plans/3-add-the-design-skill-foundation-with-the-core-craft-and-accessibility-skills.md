---
id: 3
slug: add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills
title: "Add the design skill foundation with the core craft and accessibility skills"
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
      note: "Pre-implementation review applied: lint takes module and owned-value lists and resolves protocol links across modules; trials run in a fresh project; zero-context staging; protocol files aligned with the MasterPlan"
    - model: "claude-opus-5-6"
      harness: "claude-code"
      at: 2026-12-31T01:53:39Z
      mode: "implement"
      note: "Implementing EP-1: module design-skills, lint, generation test and trials"
---

# Add the design skill foundation with the core craft and accessibility skills

This ExecPlan is a living document. The sections Progress, Surprises & Discoveries,
Decision Log, and Outcomes & Retrospective must be kept up to date as work proceeds.
If durable project context changes, update or create ADRs in docs/adr/ in the same change.
Record friction met while implementing in the friction-log bundle as it occurs (see FRICTION.md).
Implement this plan from its first milestone to its last without stopping for confirmation
between milestones. Pause only for something that needs the user's judgment, such as a
material deviation from this plan.


## Purpose / Big Picture

An agent asked to build or change a user interface in this workspace has nothing that tells it how this stack is meant to be used. It does not know that React Aria Components already handles keyboard navigation and focus, that colors must come from design tokens, which typography and layout values are exact requirements, or how to report a defect. The result differs from project to project and from session to session.

After this change, running `seihou run design-skills` in any project installs three agent skills. `design` is the entry point: it reads the project's design context, applies a short list of checks before any interface edit, and routes to the other design skills. `design-craft` holds the rules for typography, color use, layout, surfaces, icons and interface text. `design-a11y` holds the accessibility requirements that the component library does not already meet. Beside them sit five shared protocol files that every later design skill links to, so that the whole family uses one description of the stack, one policy for modern CSS, and one report format.

This plan also creates the conventions for writing design skills and a test that enforces them, because four later plans add six more skills on top of this one.

You can see it working in three ways. The generation test creates a scratch project and proves the three skills and their links appear. The skill lint proves every skill file follows the conventions, and proves it by breaking a copy on purpose. Trial sessions prove behavior: an agent asked to make text "a bit lighter gray" uses the muted text role instead of typing a color, and an agent shown a file with planted defects reports them in one format, cites accessibility criteria by number, and does not flag the planted non-defects.


## Progress

- [x] Milestone 1 (2026-12-30): the module `design-skills` generates three linked skills, the entry skill and the five protocol files carry their content, the authoring guide exists, and both the skill lint and the generation test pass. `validate-module --lint` is clean, the lint file has 30 passing tests including 25 mutations, the generation test has 4, and removing the draft flags made the first lint test fail.
- [x] Milestone 2 (2026-12-30): `design-craft` carries its five reference files and passes the lint without the draft flag.
- [x] Milestone 3 (2026-12-30): `design-a11y` carries its five reference files and passes the lint without the draft flag.
- [x] Milestone 4 (2026-12-30): the six trials in Validation and Acceptance pass against the planted-defect fixture. The craft trial found 11 of 11 defects and flagged none of the 4 non-defects; the accessibility trial found 7 of 7. Trials 4 and 6 were run twice, for the reasons in Surprises & Discoveries.
- [x] Milestone 5 (2026-12-30): the module is published in the registry, the Mori manifest, the README and the generated documentation, and the decision record is written.


## Surprises & Discoveries

- The trials ran as `claude -p` (Claude Code 2.1.358) with the slash-command form of each request, which a non-interactive run accepts. Each trial had its own fresh project, so the six ran in parallel and nothing had to be restored between them. The variables that mark a child of the running session (`CLAUDECODE`, `CLAUDE_CODE_SESSION_ID` and similar) were unset.
- The fourth trial first found six of seven defects and rejected the seventh correctly: a 16 pixel button that stands alone meets the spacing exception of WCAG 2.5.8. The fixture was wrong, not the skill. It now has two such buttons 20 pixels apart, and the second run reported both.
- The sixth trial first chose the grid-row technique without naming its tier, because `MODERN-CSS.md` had the technique in a note and not in its table. It is now a row, widely available since 2025-04-27 (`grid-animation` in `web-features`), and the second run named the tier.
- Sessions reported defects outside their skill's areas in a closing remark. That is useful and stays within `REPORT.md`, because the areas are marked not reviewed and the remarks do not enter the verdict.


## Decision Log

- Decision: Every file in the module uses the `copy` strategy, including each `SKILL.md`. The module declares no variables.
  Rationale: The MasterPlan forbids templating skill text with project values, so that the managed files are identical in every project and `seihou update` merges cleanly. The `template` strategy also fails on any double brace it cannot resolve, and these skills must be able to write `style={{` as something to search for.
  Date: 2026-12-30

- Decision: Four section headings are fixed words: `What counts as a finding`, `Before you finish` and `Reporting`, and in a procedure skill `What this changes`. The table under `Before you finish` always has the header `Search for` and `Then check`.
  Rationale: A heading that carries its own point reads better, but a test cannot find it. Fixed headings let the lint prove that every skill states its calibration, its self-check and its report format.
  Date: 2026-12-30

- Decision: The authoring guide lives at `docs/guides/design-skill-authoring.md`. Each skill module generates one `ATTRIBUTION.md`, into its first skill directory, linked from the last line of that skill's `SKILL.md`.
  Rationale: The guide governs five modules, so it does not belong inside one of them. The attribution travels with the generated skills because that is where a reader of the skills would look for their sources.
  Date: 2026-12-30

- Decision: Accessibility is part of the checks made before every edit, and it has its own skill.
  Rationale: One reference collection keeps accessibility out of design-time guidance on the theory that it makes output timid. The user's stated goal is great usability, and here most accessibility behavior is already supplied by the component library, so the remaining rules are few and concrete. The skills say "defer to RAC" for what the library guarantees and teach only what is left.
  Date: 2026-12-30

- Decision: Line length is stated in characters, 60 to 75 for prose, with two starting widths: 60ch for proportional typefaces and 68ch for monospace typefaces.
  Rationale: The sources disagree between 55ch, 65ch and 65 to 75ch. The `ch` unit is the width of the digit zero, which is wider than the average letter in a proportional face and exactly one character in a monospace face. Several products in this workspace are set entirely in a monospace face.
  Date: 2026-12-30

- Decision: The list of things to refuse does not include "monospace type as decoration" or a list of overused typefaces.
  Rationale: `mori://shinzui/kansoku-ui/okf/adrs/concepts/ADR-6` makes a monospace face the only typeface of a product on purpose. Typeface choice belongs to a project's `DESIGN.md`. The skills instead forbid proposing a new typeface unless asked.
  Date: 2026-12-30

- Decision: Each numeric threshold has one owning skill. `FLOOR.md` is the only other file allowed to repeat it, and the lint checks that it does not drift.
  Rationale: A check that runs before every edit is useless without the numbers, and a number written in two places drifts. A short table of owned values in the lint keeps the copies honest.
  Date: 2026-12-30

- Decision: A derived color made with `color-mix()` is allowed inside a component for a transient state, mixing two role tokens, and never for text. Token values themselves are always resolved colors.
  Rationale: The token build has a contrast gate, a step that refuses to write output when a foreground role and a background role that are used together miss their required ratio, and it can only measure resolved values. Kasane (`mori://shinzui/kasane`), the design system this stack was generalized from, already permits one such mix in its lint policy, so the rule matches existing practice.
  Date: 2026-12-30

- Decision: Contrast is judged by the WCAG 2.2 ratios only.
  Rationale: The token build's gate uses those ratios, and a second metric in the skills would produce findings the gate cannot confirm.
  Date: 2026-12-30

- Decision: The list of escalation triggers in `REPORT.md` has fifteen entries. Two of them are specific to this stack: a pointer target below the minimum size, and a change that fails the project gate.
  Rationale: The MasterPlan fixes that such a list exists and that its entries are always high, and leaves the entries to this plan. Target size is a level AA criterion in WCAG 2.2. The lint rejects a raw value where a token belongs, and it rejects a breach of a component contract, which is an entry in the project's lint policy that restricts how one component may be restyled. Neither can be merged, so calling it anything but high would contradict the gate.
  Date: 2026-12-30

- Decision: The planted-defect fixture is committed under `tests/fixtures/design-skills/`.
  Rationale: The trials must be repeatable when a skill's wording changes. No other plan uses the fixture: the review skill in `docs/plans/5-add-the-design-review-and-stress-testing-skills.md` has fixtures of its own.
  Date: 2026-12-30

- Decision: A link to `../design/<FILE>.md` is checked against `modules/design-skills/files/design/`, whichever module the linking skill is in.
  Rationale: In a generated project the skill directories are siblings, but in this repository each module has its own `files/` directory. Read literally from another module, the same link points at a file that does not exist, so a lint that passes this plan's three skills would fail every later module.
  Date: 2026-12-30

- Decision: The lint takes the list of modules and the table of owned values as parameters, and its mutation tests run against a temporary tree that holds a copy of `modules/design-skills` and a synthetic second module.
  Rationale: A mutation that needs a finished domain skill cannot run while the real domain skills are drafts, which made Milestone 1 impossible to accept as first written. The synthetic module removes that dependence and proves, before four later plans rely on it, that the lint accepts a skill in another module.
  Date: 2026-12-30

- Decision: Trials run in a fresh project made with `git init`, as a non-interactive run of the agent's command-line program, and never in a clone of this repository.
  Rationale: A clone holds this plan, the fixture's list of planted defects and three unrelated skills, so a session could read the expected answers, and the fixture's `DESIGN.md` would not sit at the root where the skills look for it. A subagent does not discover another directory's skills, so it is only the fallback, and its prompt names the `SKILL.md` to open.
  Date: 2026-12-30

- Decision: The nine report areas are reviewed in the order accessibility, tokens, components, layout, writing, typography, color, surfaces and motion, and a report has six parts in a fixed order.
  Rationale: A failure against the token or component contract is foundational in the way an accessibility failure is, so both come before polish. Fixing the areas and the parts in `REPORT.md` lets the review skill report its conformance checks under tokens or components instead of adding an area of its own.
  Date: 2026-12-30

- Decision: `Where it lives` in `DESIGN.md` uses exactly seven labels, each with a path, and holds no commands. A line is written only for something the project has, so a project that consumes a design system drops the Token sources line and points its other two token lines into the installed token package.
  Rationale: Skills find everything through this list, so it must have one shape in every project. The commands are the same fixed script names everywhere and need no record per project. A consumer has no token sources, but it does have the generated reference and stylesheet inside the package it installed.
  Date: 2026-12-30

- Decision: `STACK.md` describes both forms of color scheme, names the managed `base.css` and what it already supplies, and names the utility forms for duration, easing and layer tokens.
  Rationale: The skill text is identical in every project, and a project may use either form of color scheme. An agent that does not know `base.css` handles text wrapping, the focus ring and reduced motion would add them again in each component. The token reference lists tokens and not utilities, so the skills must name the utility forms themselves.
  Date: 2026-12-30

- Decision: A feature of limited availability that is a single declaration other browsers drop without harm needs no `@supports` wrapper.
  Rationale: The Baseline lookup put `text-wrap: pretty` and `overscroll-behavior` in the limited tier, and the craft rules and `base.css` ask for both everywhere. Wrapping a declaration that an older browser already ignores adds noise and changes nothing.
  Date: 2026-12-30


## Outcomes & Retrospective

Completed on 2026-12-30. `seihou run design-skills` installs three skills and five protocol files, a lint and a generation test hold them to written conventions, and six fresh agent sessions behaved as Purpose promised.

The mutation tests with a synthetic second module paid for themselves at once: the lint was accepted before the domain skills existed, and it already covers modules that later plans add. The trials changed one protocol file and one fixture, and no rule.

What remains open: the protocol files describe token, lint and component contracts that plans in `mori://shinzui/seihou-modules` are still building, so a mismatch found there becomes a patch release here. The proposed seventh trial, in a second harness, was not run. The full `bun test` suite was not run, because it needs the legacy Seihou binary. No friction was recorded under this plan.


## Context and Orientation

This repository, `mori://shinzui/agent-seihou`, is a registry for Seihou (`mori://shinzui/seihou`), a tool that generates project files from declarative packages. A Seihou module is a directory holding a `module.dhall` definition, written in the Dhall configuration language, and a `files/` directory of sources. Running `seihou run <module>` in a project executes the module's steps there. A step with the `copy` strategy writes a source file unchanged. A step with the `symlink` strategy and `lifecycle = Some "checkout"` records a symbolic link that `seihou sync` can restore in a fresh clone. Files written by ordinary steps are managed: when the module is released again, `seihou update` merges the new version into the project's copy with a three-way merge.

A skill is a directory containing a `SKILL.md` file whose YAML frontmatter gives a name and a description. A coding agent loads a skill when a request matches the description or when the user invokes it by name. In this repository's convention the real files are generated to `agents/skills/<name>/` in the consuming project, and three links expose them to the agent harnesses: `.claude/skills/<name>`, `.codex/skills/<name>` and `.agents/skills/<name>`. A harness is the program that runs the agent, such as Claude Code or Codex.

The closest existing example is `modules/technical-docs/`. Its `module.dhall` generates six skills from one module, links each one three times, and depends on `modules/agent-gitignore`, which adds the harness directories to the project's `.gitignore`. Its acceptance test is `tests/technical-docs.test.ts`, which drives the real `seihou` binary in an isolated temporary Git project. This plan follows that module with three differences: there is no name prefix variable, every file is copied instead of templated, and each skill has its own set of files instead of a `SKILL.md` and one shared file.

Four catalog files list what the registry publishes. `seihou-registry.dhall` is the authoritative index. `mori.dhall` describes the project to Mori, the user's project registry, and names a skill module such as `technical-docs` twice: once as a `Schema.SeihouArtifact` in `seihouCatalog.artifacts` and once as a `Schema.SeihouTemplate` in `templates`. A `mori://` URI names a project or an artifact in another repository, and `mori path <uri>` prints where it is on disk. `README.md` has a Modules table. `okf-docs/` is a generated documentation bundle in the Open Knowledge Format and is never edited by hand. On 2026-12-30, with `seihou v0.16.0.2`, the unmodified checks reported the following.

```text
OK: 8 modules, 1 recipe, 4 blueprints, 1 prompt, 0 judgements, all versions in sync.
OK: 15 concepts (okf_version 0.2)
```

When this plan was written, the working tree held uncommitted edits by the user in `README.md`, `seihou-registry.dhall`, `mori.dhall`, `okf-docs/modules/exec-plan.md`, `okf-docs/modules/master-plan.md` and files under `modules/exec-plan/` and `modules/master-plan/`, plus an untracked `tests/discipline.test.ts`. They belong to an unrelated release. Do not modify, stage or commit them. Milestone 5 says how to stage only this plan's changes in the three shared catalog files.

This plan is the first child of the MasterPlan at `docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md`. That document coordinates thirteen plans across three repositories. Everything this plan needs from it is restated here.

The MasterPlan fixes nine skill names so that skills can name one another. This plan creates three of them in the module `design-skills`: `design`, `design-craft` and `design-a11y`. Later plans create the rest: the skill `design-motion` in a module of the same name; `design-review` and `design-stress` in the module `design-review`; `design-brief` and `design-explore` in the module `design-direction`; and `design-system` in the module `design-system-skills`. Every one of those modules declares a Seihou dependency on `design-skills`, so the three skills here are always present when any other is.

Five shared protocol files exist once, in the `design` skill directory: `CONTEXT.md`, `FLOOR.md`, `STACK.md`, `MODERN-CSS.md` and `REPORT.md`. Every other design skill links to them with the relative path `../design/<FILE>.md`. That path works because skill directories are siblings under `agents/skills/` and under each harness directory. It is the one link allowed to leave a skill's own directory.

The skills are written for one stack, and these terms describe it. React Aria Components, written RAC below, is Adobe's library of accessible, unstyled React components (`mori://adobe/react-spectrum`; `mori path mori://adobe/react-spectrum` prints a directory, and the source is the `react-spectrum` directory inside it). shadcn/ui (`mori://shadcn-ui/ui`) is a collection of copyable components; its React Aria base is the set built on RAC, in a style named `aria-nova`. A project keeps those wrapped components in a component package at `packages/ui`, and application code imports from that package, never from `react-aria-components` directly. The package's global stylesheet, `packages/ui/src/styles/globals.css`, imports the token stylesheets and a managed stylesheet named `base.css`, which holds the element defaults every project needs: text wrapping, the focus ring, reduced-motion handling and the mobile-web baseline.

A design token is a named design value. Color tokens have three layers: a palette of raw ramps, roles that give a palette step a job in each color scheme, and domain semantics that name product concepts. Color roles and the radius base use shadcn's variable names without a prefix, such as `--background`, `--primary`, `--muted-foreground`, `--ring` and `--radius`. Palette steps and every other token carry a project prefix, as in `--<prefix>-duration-fast`. The token build writes the token stylesheet, `packages/tokens/generated/tokens.css`, and a generated inventory of every token, `packages/tokens/generated/TOKENS.md`, which this plan calls the token reference. The stylesheet expresses color scheme in one of two forms, chosen per project: each role declared once with the CSS `light-dark()` function, which is the default, or two blocks of values under `:root` and `.dark`. A pairing is a foreground role and a background role that are used together, and the contrast gate is the step of the token build that refuses to write output when a pairing misses its required contrast ratio. The styling engine is the technology that turns tokens into styles; today it is Tailwind CSS version 4, where duration, easing and layer tokens are used as the utilities `duration-<name>`, `ease-<name>` and `z-<name>`.

`@shadcn/lint` is an Oxlint plugin with six rules that reject raw colors, arbitrary values, inline styles, unknown classes, dynamic class names and restyling of design-system components. The project's lint policy is `design-system.lint.json` at the repository root, and a component contract is an entry in it that restricts how one design-system component may be restyled. The project gate is `just check`, which runs type checking, lint, the format check and tests. The script names behind it are the same in every project: `typecheck`, `lint`, `format:check` and `test`.

A project either owns its design system or consumes one from another repository. A consumer has no `tokens/` directory and no `packages/tokens`. It installs the system's token package, with its `generated/` directory, under `node_modules`, and it records where the system came from in `vendor/<prefix>.source.json`, whose `origin.location` field holds the system's `mori://` URI or a path. Kasane (`mori://shinzui/kasane`) is the design system for the user's Kikan products and the system this stack was generalized from, and Hiroba (`mori://shinzui/hiroba`) is the first application that consumes it. No skill file names any of the three.

A surface is one screen or page. The MasterPlan gives every surface one of three kinds, and the kind selects which rules apply: operate, where someone completes a task; read, where someone reads; and persuade, where a page asks someone to decide.

The modules that create tokens, the lint policy and the component package are built by later plans in `mori://shinzui/seihou-modules`. They do not exist yet. The protocol files here describe the contract those plans must meet, as the MasterPlan states it. Where a real project differs, the skills tell the agent to trust the project's own `DESIGN.md` and `components.json`.

These RAC facts were checked on 2026-12-30 against `react-aria-components` 1.23.0 in that source, and `STACK.md` relies on them. The paths in this paragraph are relative to its `react-spectrum` directory. A component exposes its state as data attributes, among them `data-hovered`, `data-pressed`, `data-focused`, `data-focus-visible`, `data-disabled`, `data-pending`, `data-selected`, `data-invalid`, `data-required`, `data-readonly`, `data-open`, `data-expanded`, `data-entering`, `data-exiting`, `data-placement` and `data-orientation` (`packages/dev/s2-docs/pages/react-aria/styling.mdx`). `Button` accepts `isPending` and disables interaction while it is set (`packages/react-aria-components/src/Button.tsx`). `Form` defaults `validationBehavior` to `native`, invalid fields block submission, errors appear after a value is committed or the form is submitted, and server errors are passed through `validationErrors` (`packages/react-aria-components/src/Form.tsx` and `packages/dev/s2-docs/pages/react-aria/forms.mdx`). `Popover` and `Tooltip` set the custom property `--trigger-anchor-point`. The tooltip warm-up delay is 1500 milliseconds with a 500 millisecond cooldown. `composeRenderProps` is exported for merging a wrapper's classes with a caller's. Hover handling ignores emulated mouse events from touch. The toast components are still exported with an `UNSTABLE_` prefix. The library is tested with VoiceOver, JAWS, NVDA and TalkBack and ships strings for more than thirty locales (`packages/dev/s2-docs/pages/react-aria/quality.mdx`). Recheck any of these that the implementation restates, because the installed version in a project may be newer.

The ADR corpus in `docs/adr/` contains one record, [ADR 1](../adr/1-keep-safety-critical-blueprints-self-contained.md), about keeping safety-critical blueprints self-contained. It does not govern this module, which is deterministic and runs no commands. Three records elsewhere shape the content. `mori://shinzui/keiro-ui/okf/adrs/concepts/ADR-8` chooses shadcn on the React Aria base. `mori://shinzui/kansoku-ui/okf/adrs/concepts/ADR-6` makes a monospace face the only typeface of one product. The record `docs/adr/0001-adopt-the-kikan-ui-stack-and-lint-the-design-language.md` in `mori://shinzui/kasane` adopts the stack and the linter; Kasane's records have no Mori artifact handle yet, so it is named by project URI and path, and the artifact-level URI is pending.

Three open-source skill collections were studied as reference, and their substance is carried in this plan in rewritten form so that none needs rereading. They are `https://github.com/emilkowalski/skills` (MIT, read at commit `3ee2f06`), `https://github.com/jakubkrehel/skills` (MIT, read at commit `46f3c57`) and `https://github.com/pbakaus/impeccable` (Apache-2.0, read at commit `98b3a9d`). Local checkouts for optional further reading are under `/Users/shinzui/Keikaku/hub/agents/ui-skills/`, in the directories `emilkowalkski`, `jakubkrehel` and `impeccable`. Do not copy sentences or tables from them. Their rules assume other component libraries and a JavaScript animation library, and much of what they teach is already supplied here by RAC or by CSS.


## Plan of Work

All new skill text is authored under `modules/design-skills/files/`. Nothing is written to `agents/skills/` in this repository. Work through the milestones in order. After Milestone 1, every change is checked by the skill lint and the generation test.

The module's source tree is as follows. Each file is copied to `agents/skills/<directory>/<file>` in the consuming project.

```text
modules/design-skills/
  module.dhall
  README.md
  files/
    design/        SKILL.md CONTEXT.md FLOOR.md STACK.md MODERN-CSS.md REPORT.md ATTRIBUTION.md
    design-craft/  SKILL.md typography.md color.md layout.md surfaces.md writing.md
    design-a11y/   SKILL.md focus-and-keyboard.md forms.md pointer-and-targets.md announcements-and-time.md zoom-and-motion.md
```

Write every rule in your own words, in plain imperative sentences, with exact values and units. State a rule in CSS terms first and give the Tailwind utility in parentheses or in a paragraph that begins "Tailwind engine:". Name no project, no absolute path and no reference collection in skill text. A `mori://` URI is the one form in which a skill file may name a project.


### Milestone 1: The foundation

Scope: build the delivery mechanism, the conventions, the test that enforces them, the five protocol files and the entry skill. `design-craft` and `design-a11y` exist as stubs with valid frontmatter and a one-line body. At the end, `seihou validate-module modules/design-skills --lint` reports the module valid, and `tests/design-skill-lint.test.ts` and `tests/design-skills.test.ts` pass. The later skill plans build on this milestone's outputs, but each of them needs this whole plan complete before it starts.

Create `modules/design-skills/module.dhall` as shown in Interfaces and Dependencies, and the source files in the tree above.

Create `docs/guides/design-skill-authoring.md`. It is the contributor's guide for all five design skill modules, and it states the following conventions.

A module's sources are `modules/<module>/files/<skill>/<FILE>`, one directory per skill, and each file is copied to `agents/skills/<skill>/<FILE>` in a project. Each module ships one `ATTRIBUTION.md`, in its first skill directory.

There are three kinds of skill. An entry skill routes; `design` is the only one. A domain skill holds knowledge and is invoked by the agent when a request matches; the domain skills are `design-craft`, `design-a11y` and `design-motion`. A procedure skill carries out a named piece of work, such as a review; the procedure skills are `design-review`, `design-stress`, `design-brief`, `design-explore` and `design-system`. A procedure skill is marked `disable-model-invocation: true` when it writes throwaway code, runs for a long time or commits, because only a person knows those are wanted.

Each rule has one owning skill, and other skills name the owner in backticks instead of restating the rule. The guide records the ownership map. `design` owns project context, the pre-edit checks, the stack description, the modern-CSS policy and the report format. `design-craft` owns typography, color use, layout, surfaces, icons and interface text. `design-a11y` owns every accessibility threshold and criterion, including contrast, target size, and the requirement that motion respects the user's preference. `design-motion` owns whether to animate, durations, easing, enter and exit, choreography, gestures and the technique for writing motion that degrades well under reduced motion. `design-review` owns the review procedure, and `design-stress` owns hostile-content, state, viewport and layout-shift testing. `design-brief` owns writing the context files, and `design-explore` owns variants and research. `design-system` owns creating and changing tokens and components, the component definition of done, and the list of known upstream defects.

Reduced motion is the one rule with three owners, and the guide says so. The requirement is `design-a11y`'s and the technique is `design-motion`'s, as above. The stylesheet mechanism belongs to neither skill: it is the managed `base.css`, which under that preference already limits which properties may transition and removes the travel, zoom, spin and blur of the enter and exit utilities from `tw-animate-css`, the animation utility package the stack uses. The skills therefore ask for a gate of their own only on keyframes written by hand, on motion driven by script, and in a project whose stylesheet lacks that block, and a review reads `base.css` before it reports movement that ignores the preference.

A skill's `SKILL.md` follows one shape. It opens with two sentences that say what the skill does and when to use it, never why the topic matters. A domain skill then has a section headed `What counts as a finding`, which says which values are exact, which are starting points, that a consistent project convention wins over a starting point, and when to report nothing. A procedure skill instead has a section headed `What this changes`, which says whether it only reads, writes files, or commits. Next come the rules, under headings that state their point. Each reference file is introduced by a sentence that begins "Read" and gives the condition for loading it, and neither file restates the other. In a domain skill, `SKILL.md` and every Markdown reference file has a section headed `Before you finish`, which holds a two-column table with the header `Search for` and `Then check`; the left cell is a code span to search the changed code for, never the principle again. The entry skill and every domain skill have a section headed `Reporting`, which is one sentence that links to `REPORT.md`. A skill that edits interface code tells the agent to read `FLOOR.md` before the first edit of a session if it has not already, because a skill can be invoked directly without passing through `design`. The last line links to the attribution file where the skill directory has one. `ATTRIBUTION.md` is not a reference file, and none of these rules apply to it.

A rule names its context and its escape condition before its value. Something RAC guarantees is written as "defer to RAC" with the component's name, never re-taught. A mistake seen twice becomes a row in a `Before you finish` table or a check in the lint, never another sentence of warning.

Markdown files have byte budgets, because an agent pays for every file it loads. The entry skill's `SKILL.md` is at most 7,000 bytes. Any other `SKILL.md` is at most 6,000. `FLOOR.md` is at most 5,000, because it is read before every edit. Every other protocol file and every reference file is at most 9,000. The Markdown files of a skill directory are at most 48,000 in total. `ATTRIBUTION.md` and support files that are not Markdown are outside the budgets and the section rules, because the first is not loaded to do work and the second is run, not read.

The guide says how a skill's behavior is proven, because every skill plan uses trials and they share one mechanism. A trial runs in a fresh project made with `git init` that holds only the generated skills and the trial's fixture. It never runs in a clone of this repository, which holds the plans, their expected answers and other skills. The session is a non-interactive run of the agent's command-line program started in that directory, with edits permitted where the trial expects them. Where the harness cannot start one, a subagent is used instead, and its prompt names the generated `SKILL.md` to open first and otherwise holds only the request, because a subagent does not discover another directory's skills.

The guide ends with how to add a skill module. Declare the dependency on `design-skills`. Append one entry to `designSkillModules` in `tests/support/design-skills.ts`, giving the module, the modules it requires, which are `agent-gitignore` and `design-skills`, the attribution path, and each skill's name and kind. Append the values the skill owns to `ownedValues` when it has any, and change nothing else in that file. Register a skill that is still a placeholder with `draft: true`, and remove the flag before the plan completes. Write the attribution file. Write no generation test, because `tests/design-skills.test.ts` already proves the file set, the links and a clean second run for every registered module. Where content must be asserted that the lint cannot know, such as a string one file must carry, add `tests/<module>.content.test.ts`, which reads the module's source files and needs no Seihou binary. Make the catalog changes listed in Milestone 5 of this plan. The guide also states the version rule: a wording change is a patch release, a new rule or file is a minor release, and renaming a skill or removing a file is a major release.

Create `tests/support/design-skills.ts`, the one place that lists the design skill modules, with the types, the two lists of forbidden names and the first entry shown in Interfaces and Dependencies. Mark `design-craft` and `design-a11y` with `draft: true` for this milestone.

Create `tests/support/design-skill-lint.ts`, exporting `lintDesignSkills(root, modules = designSkillModules, owned = ownedValues)`, which returns a list of error messages, empty when everything conforms. `root` is a repository root, `modules` is the list of modules to check, and `owned` is the table of owned values; the defaults are the real ones, and the mutation tests pass their own. For a skill marked as a draft the lint applies only the structure and frontmatter checks to that skill's files, and it does not require an owned value to appear in an owner that is a draft. It checks the following.

Structure: every registered skill has `modules/<module>/files/<skill>/SKILL.md`, and no directory under `files/` is unregistered. Frontmatter: the keys are a subset of `name`, `description`, `argument-hint`, `user-invocable` and `disable-model-invocation`; `name` equals the directory and is one of the nine fixed names; `description` is one line of 60 to 400 characters. Heading: exactly one first-level heading. Links: every relative Markdown link resolves to a file that exists, and it stays inside the skill's own directory unless its target is `../design/` followed by one of the five protocol file names. Such a link is checked against `modules/design-skills/files/design/`, whichever module the linking skill is in, because in this repository each module has its own `files/` directory and only a generated project has the skill directories side by side. Reachability: every file in a skill directory is linked from `SKILL.md` or from a file that `SKILL.md` links. A skill directory may also hold support files that are not Markdown, such as a script or a template, because later skill modules ship them; such a file must be reachable in the same way and passes the hygiene check, and the budgets and the Markdown-only checks do not apply to it. Names: a code span whose whole content matches `design` followed by hyphenated lowercase words must be one of the nine skill names, one of the five skill module names, or `design-tokens` or `design-lint`. Routing: the entry skill names all nine fixed skill names in code spans, so that later plans never edit it. Sections: an entry or domain `SKILL.md` has a `Reporting` section that links to `REPORT.md`; a domain `SKILL.md` has `What counts as a finding`; a domain `SKILL.md` and each of its Markdown reference files has `Before you finish` with the fixed two-column header, two cells in every row, and a code span in every left cell; a procedure `SKILL.md` has `What this changes`. `ATTRIBUTION.md` is not a reference file and is outside the section rules. Budgets: the byte limits above, for Markdown files other than `ATTRIBUTION.md`. Hygiene: every code fence has a language; no file contains `/Users/`, `TODO`, `TBD` or `FIXME`; outside `ATTRIBUTION.md` no file names a reference collection or its author; and no file names a product of this workspace. Both sets of names are closed lists in `tests/support/design-skills.ts`, `collectionNames` and `workspaceNames`, matched as whole words without regard to case, and a name inside a `mori://` URI is exempt from the second. Owned values: each value in the `owned` table belongs to one skill and may appear only in that skill's files and in `design/FLOOR.md`, and it must appear in the owner; the real table starts with `4.5:1`, `3:1` and `24 by 24`, all owned by `design-a11y`. Protocol files: all five exist under `modules/design-skills/files/design/`. Attribution: each module's registered file exists, is linked from the last line of that skill's `SKILL.md`, and contains the three upstream addresses and the words MIT and Apache-2.0.

Create `tests/design-skill-lint.test.ts`. Its first test asserts that `lintDesignSkills` returns no errors for this repository with the default arguments. The remaining tests are mutations, and they must not depend on how finished the real skills are. Each builds a temporary tree: a copy of `modules/design-skills`, and beside it a synthetic second module, `modules/design-motion`, that holds one domain skill which conforms and is not a draft. That skill has a `SKILL.md` with the three fixed sections and a link to `../design/REPORT.md`, one reference file with a `Before you finish` table, and an `ATTRIBUTION.md` that carries the three addresses and both license names and is linked from the last line of `SKILL.md`. The test passes the lint a list that holds the real entry for `design-skills` and an entry for the synthetic module. It first asserts that the tree has no errors, which proves that a protocol link from another module resolves, and then breaks one thing and asserts that the specific error appears. Cover at least these: a frontmatter name that differs from its directory; a link from one skill into another skill's reference file; a link to `../design/` followed by a name that is not a protocol file; a file that nothing links; a `FLOOR.md` padded past its budget; the synthetic reference file with its `Before you finish` section removed; its table given three columns; a code fence with no language; a mention of a reference collection in a skill file; a workspace product name in a skill file, together with the same name inside a `mori://` URI, which must pass; an owned value written into `design/STACK.md`; and an owned value removed from its owner. The last two pass an `owned` table with one value that the synthetic skill carries and owns, so they do not depend on `design-a11y`. This test needs no Seihou binary.

Create `tests/design-skills.test.ts`, the generation test, following the isolation pattern of `tests/technical-docs.test.ts`: a temporary area removed in `afterAll`; `HOME`, `XDG_CONFIG_HOME` and `XDG_CACHE_HOME` pointed inside it; a fresh `git init` project; the binary named by `SEIHOU_TEST_BIN` run with empty standard input; and a thrown error when that variable is unset or is not an absolute path to an existing file. Before the first run it copies the `dhall` and `dhall-haskell` directories from the user's own cache directory, which is `$XDG_CACHE_HOME` or `~/.cache` when that is unset, into the isolated cache when they exist. Every `module.dhall` imports a Dhall schema by address, and with the copy the test fetches nothing; it needs the network only when the user's cache lacks them. For every module in `tests/support/design-skills.ts` it copies the module and the modules it requires into the project's `.seihou/modules/`, runs `seihou run <module> --no-save-prompted`, and asserts the following. The directories under `agents/skills/` are exactly the registered skills of the module and of every design skill module it requires. The set of files under each generated skill directory equals the set under `modules/<module>/files/<skill>/`, byte for byte, which proves that `module.dhall` lists every source file. Each skill has three discovery links whose target is `../../agents/skills/<name>` and through which `SKILL.md` can be read. Every relative link in every generated Markdown file resolves inside the generated project. A second run leaves every byte under `agents/skills/` unchanged.

Now write the content. `ATTRIBUTION.md` names the three collections with their addresses, licenses and the commits read, says the skills are original text informed by them and by this workspace's own records, and notes that one collection's mobile references derive from `ehmo/platform-design-skills` under MIT.

`design/SKILL.md` is the entry skill. Its frontmatter is given in Interfaces and Dependencies. Its body covers the following, in this order.

It starts with what to do first. Read `PRODUCT.md` and `DESIGN.md` at the repository root if they exist, and the brief for the surface if one exists, as `CONTEXT.md` describes. When there is no `DESIGN.md` but there is a `vendor/<prefix>.source.json`, the project consumes a design system, and the agent reads that system's own `DESIGN.md` through the file's `origin.location` value. Decide the surface's kind. Read `FLOOR.md` immediately before any edit to JSX, a stylesheet or a token, including a small refinement, and skip it for work that only plans. Read `STACK.md` the first time in a session that component code is touched. Read `MODERN-CSS.md` when choosing a CSS feature or writing a stylesheet.

It then routes. The routing table lists all nine skill names from the start and says "if installed" for each one outside this module, so that later plans never edit it. A question of how something looks or reads goes to `design-craft`. Anything a person interacts with also goes through `design-a11y`. Whether and how something moves goes to `design-motion`. Judging a change or a whole surface goes to `design-review`. Trying to break a component with hostile content, states and viewport widths goes to `design-stress`. A new surface, or a project with no context files, goes to `design-brief`. Wanting several directions to choose from, or to learn how others solved a problem, goes to `design-explore`. A missing token, a new component, or a change to either goes to `design-system`. The skill says how to tell whether a sibling is installed, which is that `agents/skills/<name>/SKILL.md` exists, and names the Seihou module that provides each one. When a sibling is missing, the agent says so in one line and continues with the rules it has. When `design-brief` is missing and the surface is new, the agent asks at most three questions, the surface's kind, who it is for and the one job it must do, and records the answers in its reply.

It states the rules that hold everywhere. Every design value comes from a token; when none fits, the agent says so and routes to `design-system` instead of typing a value. An existing component is reused before a new one is written. Behavior is left to RAC. A fix takes the earliest step that works on the fix ladder, which `REPORT.md` defines. The request sets the scope: a refinement preserves the design it finds and a redesign replaces it, and the agent does not upgrade one into the other. Work is finished only when every state exists: default, hover, focus, pressed, disabled, loading, empty and error. A report says how each claim was verified.

It ends with a section headed `Reporting`, one sentence that links to `REPORT.md`, and its last line links to `ATTRIBUTION.md`.

`CONTEXT.md` defines the project context files, which the `design-brief` skill will write and every skill reads.

`PRODUCT.md` holds product truth and no visual decisions. Its sections are Platform, Users, Purpose, Positioning, Operating context, Constraints, Voice, Accessibility commitments and Principles. Users, Purpose and Accessibility commitments are required; the others are omitted when there is nothing true to say. `DESIGN.md` holds durable visual decisions in prose. Its sections are Overview, Color, Typography, Layout, Elevation and shape, Motion, Components, Rules, Do and don't, and Where it lives. A rule under Rules has a short name in bold. It names the token for anything a token carries and gives an exact number only for a decision no token carries, and it never restates a token's value. A rule may be followed by an HTML comment that records its source in the user's words and the date; the `design-brief` skill writes that comment, and readers ignore it. Only Where it lives is required. It is a list that uses exactly seven fixed labels, each followed by a path in a code span. A line is written only for something the project has, so a project with no component examples yet has no such line, and a reader treats a missing line as a missing thing. No other label belongs there, and neither does a second kind of entry such as a command, because the commands are the fixed script names that `STACK.md` gives. Under the second-level heading `Where it lives`, the list reads as follows.

```markdown
- Token sources: `tokens/`
- Token reference: `packages/tokens/generated/TOKENS.md`
- Token stylesheet: `packages/tokens/generated/tokens.css`
- Components: `packages/ui/src/components/`
- Component examples: `packages/ui/src/examples/`
- Global stylesheet: `packages/ui/src/styles/globals.css`
- Lint policy: `design-system.lint.json`
```

A project that consumes a design system from another repository has a short `DESIGN.md`. A section titled Design system names that system by the `origin.location` value of `vendor/<prefix>.source.json`, which is the system's `mori://` URI or a path, and the rest records only what the system leaves open. The consumer's Where it lives list has no Token sources line, and its Token reference and Token stylesheet lines point into the `generated/` directory of the installed token package, wherever the package manager put it under `node_modules`. The system's own `DESIGN.md`, read through `origin.location`, decides every visual question the project's file leaves alone. `DESIGN.md` never repeats a token's value; it links to the token reference, which is generated.

A surface brief lives at `docs/design/briefs/<slug>.md` with these sections in this order: Surface, which says what it is and where it lives in the code; Kind; Audience and job; Constraints; Content and states, an inventory of the real content and the states that must be designed; Direction; Out of scope; Open questions; and Status, which is proposed or confirmed with the date. Direction holds a direction contract of about a hundred and fifty words in six short blocks, each a decision and never a mood: Thesis, First view, Structure, System, States and Avoid. This file owns the shape of a brief, and the `design-brief` skill owns the procedure for writing one. A review snapshot lives at `docs/design/reviews/<date>-<slug>.md`, with the date as year, month and day, and holds a report in the format `REPORT.md` defines. On a visual question `DESIGN.md` wins. On a product or voice question `PRODUCT.md` wins. On one surface's strategy its brief wins. When a surface has no brief, its kind is the default stated in the application's `SITE.md`, a file some scaffolds write beside the application as `apps/<app>/SITE.md`, when that file exists; otherwise the agent decides the kind from what the person does on the surface and says which it chose.

The file defines the three kinds and what each selects. On an operate surface familiarity is the goal: standard controls, a fixed type scale, restrained color, and motion only for feedback and state. On a read surface the measure, rhythm and hierarchy of text come first. On a persuade surface the brief may ask for expression that the other two would refuse, and the first screen must make one claim.

It says how to load the files: read a file whole when it is short, and otherwise read its headings and then the section the task needs. It says what to do when they are missing: a narrow change proceeds and the reply mentions the absence once; a new surface is routed to `design-brief`. When `DESIGN.md` is missing and `vendor/<prefix>.source.json` exists, the project consumes a design system and nothing has written its own file yet, so the agent reads the consumed system's own `DESIGN.md` through `origin.location`, using a path as it is and resolving a `mori://` URI to a directory with `mori path`. When Where it lives is missing, find `components.json` anywhere outside `node_modules` and read the stylesheet path and aliases from it, and look for `tokens/` and `design-system.lint.json` at the root.

`FLOOR.md` has two lists and a closing line. It must fit its budget, so each item is one sentence.

The first list is what must be true after the edit. Every color, radius, shadow, font, duration and easing comes from a token, with no color literal, no arbitrary value other than a layout size, and no inline style for a static value. Components come from the component package, and application code does not import `react-aria-components`. Every interactive element has its default, hover, focus, pressed and disabled states, and every region that depends on data has its loading, empty and error states. Text meets 4.5:1 against the background it actually sits on, large text and the boundaries of controls meet 3:1, and both color schemes were checked. Every focusable element shows a visible focus indicator. Every pointer target is at least 24 by 24 CSS pixels. Every control has an accessible name. The layout holds at 320 CSS pixels wide and at 200% zoom with no horizontal scrolling, and text can grow without being clipped. Body text is at least 16 pixels, and a text input is at least 16 pixels on a touch device. Movement has a purpose, respects the reduced-motion preference, and never uses `transition: all`. A control's label names its action, and an error says what happened and how to recover. Nothing conveys meaning by color alone.

The second list is what to refuse unless the brief or `DESIGN.md` asks for it by name. A grid of identical cards that each hold an icon, a heading and a line of text. A card inside a card. Gradient-filled text. Blur or glass used as decoration. A glow, meaning a colored shadow with no offset. A colored bar down one side of a rounded box. A small label above every heading, and numbered section labels. Emoji or Unicode symbols used as icons. A modal for something that fits in the page, and a confirmation dialog where undo is possible. A spinner in the middle of content where a stable layout or a skeleton fits. Bouncing or elastic easing. An entrance animation on every element, or a reveal on every scrolled section. A placeholder used as a label. A submit button disabled as a way to validate. An affordance that appears only on hover. Invented content: filler text, made-up metrics, charts that stand for nothing. A new typeface or a new color that nobody asked for.

The closing line says the list holds mechanics, not direction: passing it does not make a design good, and the direction comes from the brief and `DESIGN.md`.

`STACK.md` describes how the stack is used. It covers the following.

Where things are: components in the component package, one file each with kebab-case names; tokens generated by the token package; the global stylesheet, which imports the token stylesheets and the managed `base.css`; the import boundary; and the instruction to trust the project's Where it lives when it differs. The file says what `base.css` already supplies, so that no component repeats it: text wrapping, the focus ring, reduced-motion handling and the mobile-web baseline. Under the reduced-motion preference it already limits which properties may transition and removes the travel, zoom, spin and blur of the `tw-animate-css` enter and exit utilities. A gate of one's own is therefore needed only on keyframes written by hand, on motion driven by script, and in a project whose stylesheet lacks that block.

What RAC guarantees, so that no skill and no agent re-implements it: roles and ARIA attributes; keyboard navigation inside composite widgets such as menus, list boxes, tabs, grids and trees; focus containment and focus restoration in overlays; dismissal by Escape and by pressing outside; hiding the rest of the page from assistive technology while a modal is open; one press, hover and focus-visible model across mouse, touch, keyboard and assistive technology; the wiring of labels, descriptions and error messages through `Label`, `Text` with `slot="description"`, and `FieldError`; native form validation; tooltip timing; localized strings and right-to-left keyboard behavior; and collections, selection, drag and drop with a keyboard path, and virtualized lists. From that follow four rules. Never add an ARIA attribute that RAC sets. Never write a focus trap, a roving tab index or key handling for a pattern RAC ships. Never build an overlay by hand with the dialog element or the Popover API where a RAC overlay exists, and never stack two overlay systems. When RAC has no component for a pattern, build it from RAC's hooks before reaching for anything else.

How state is styled. RAC exposes state as data attributes, and the file lists the common ones from Context and Orientation. In plain CSS, select on the attribute. Tailwind engine: the `aria-nova` components use the native variants `hover:`, `focus-visible:` and `disabled:` together with `data-[...]:` variants, and the shadcn stylesheet adds named variants such as `data-open:` and `data-selected:`. Use `data-[pressed]:` in place of `active:` on a RAC component, because RAC removes the pressed state when the pointer leaves and never applies it while disabled or pending. Hover styling on a RAC component's `data-hovered` needs no media-query guard, since RAC ignores hover from touch; on a plain element in plain CSS, guard it with a hover media query. Tailwind engine: the `hover:` variant already applies only where hover exists. Confirm the spelling of data-attribute variants against the installed Tailwind version. Use `isPending` on a button instead of disabling it during a request. Style an invalid field on `data-invalid`. Animate an overlay's entrance and exit on `data-entering` and `data-exiting`, and set its transform origin from `--trigger-anchor-point`. Do not add another variant library. Do not add the RAC Tailwind plugin without a prefix, because unprefixed it changes what native-named variants such as `hover:` and `disabled:` mean on RAC elements, and the `aria-nova` components were not written for that.

How components are written and used. Variants are `class-variance-authority` definitions with literal class strings, merged with the `cn` helper. A wrapper accepts a string `className`; where it must merge with a caller's function-valued class, it uses `composeRenderProps`. From outside, `className` on a design-system component is for layout only, meaning margin, size and placement in a grid or flex container. Color, radius, type and shadow are never restyled from outside, and the lint rule `shadcn/no-restyle` enforces that. RAC tables are composed with RAC's own table parts, not with hand-written table markup, which fails under server rendering.

How tokens are used. The naming contract from Context and Orientation is restated in three sentences: color roles and the radius base use shadcn's names without a prefix, palette steps carry the project prefix, and so does every other token. A component uses roles and never a palette variable. The inventory is the token reference. A missing token goes to `design-system`. Tailwind engine: duration, easing and layer tokens are used as the utilities `duration-<name>`, `ease-<name>` and `z-<name>`, and `ease-out` and `ease-in-out` carry the project's curves in place of Tailwind's own. The file names these three forms because the token reference lists tokens and not utilities.

How color scheme works. The token stylesheet has one of two forms, and the file describes both and says how to tell which a project has, which is to read the token stylesheet. In the first form a role is declared once with the CSS `light-dark()` function, and the classes `light` and `dark` set `color-scheme`. In the second a role is declared twice, in a block under `:root` and a block under `.dark`. In either form a role that looks wrong in one scheme is fixed in the token, not overridden in the component. Tailwind engine: do not write `dark:` color utilities.

What the gate checks. The six lint rules are named with one line each: `shadcn/no-raw-colors`, `shadcn/no-arbitrary-values`, `shadcn/no-inline-styles`, `shadcn/no-unknown-classes`, `shadcn/require-static-classes` and `shadcn/no-restyle`. The boundary tests are described as covering stylesheets, which the linter does not read. The commands are the fixed script names, the same in every project: `bun run typecheck`, `bun run lint`, `bun run format:check` and `bun run test`, and `just check`, which runs the whole gate. A lint finding is fixed at its cause. A disable comment needs a stated reason and is the last resort.

`MODERN-CSS.md` states a policy and carries a dated table. The policy has three tiers, taken from the Baseline status of a feature, which is the web platform's shared measure of browser support. A feature that is widely available is used freely and preferred over the older technique. A feature that is newly available is used as progressive enhancement: the interface must work and look acceptable without it. A feature with limited availability is used only as an enhancement inside an `@supports` rule, never for anything a task depends on.

Do not write a status from memory. For each feature below, look up its current status in the `web-features` data, as shown in Concrete Steps, and write the table with four columns: the feature, what to use it for and what it replaces, its tier, and the date it was checked. Put the date of the whole check at the top of the file. The features to look up are these. For structure: nesting, cascade layers, `@scope`, `:has()`, `:is()` and `:where()`, container size queries, container style queries, subgrid, logical properties, `aspect-ratio`, and flexbox `gap`. For color: `oklch()`, `color-mix()`, relative color syntax, `light-dark()`, `color-scheme`, and `accent-color`. For type: `text-wrap: balance`, `text-wrap: pretty`, `text-box` trimming, `font-variant-numeric`, `text-underline-offset`, and `hanging-punctuation`. For size and scroll: the `dvh`, `svh` and `lvh` units, `scrollbar-gutter`, `overscroll-behavior`, scroll snap, `content-visibility`, `field-sizing`, and `overflow: clip`. For motion: `@starting-style`, `transition-behavior: allow-discrete`, `interpolate-size`, the `linear()` easing function, individual transform properties, same-document view transitions, cross-document view transitions, scroll-driven animations, the `sibling-index()` and `sibling-count()` functions, and `@property`. For platform components: the Popover API, the dialog element, anchor positioning, and `inert`. For preferences: `prefers-reduced-motion`, `prefers-contrast`, `prefers-reduced-transparency`, and `forced-colors`. For selectors: `:focus-visible` and `:user-invalid`.

The file also records what each feature replaces, which does not depend on its status. Container queries replace viewport breakpoints for a component's own layout. `:has()` replaces a class toggled by script on a parent. `light-dark()` replaces a second block of dark values. `@starting-style` with `allow-discrete` replaces a mount flag set by script. `interpolate-size`, or a grid row animated from `0fr` to `1fr`, replaces measuring height in script. View transitions replace a layout-animation library. `text-wrap` replaces manual line breaks. Logical properties replace left and right everywhere. `field-sizing` replaces an auto-growing text area script. Two limits apply whatever the status. Platform overlays and anchor positioning are for cases RAC does not cover. A scroll-driven effect is decoration only, and its content is visible without it. Tailwind engine: prefer the utility when one exists and maps to a token, and confirm utility names against the documentation of the installed version.

`REPORT.md` defines how every design skill reports.

There are three severities. High means the defect blocks a task, excludes a person, misleads, risks data, or fails the project gate. Medium means it harms comprehension, consistency or efficiency and has a workaround. Low means isolated polish.

Fifteen escalation triggers are high wherever they are found. An interactive element has no accessible name. A focusable element has no visible focus indicator. Something can be done with a pointer and not with a keyboard. Body text, a control's label or a control's boundary misses its contrast threshold. Meaning is carried by color alone. Content is clipped or needs horizontal scrolling at 320 CSS pixels wide or at 200% zoom. Movement plays regardless of the reduced-motion preference. A destructive action has no confirmation, no undo and no distinct treatment. A value is truncated with no way to read it in full. Content is hidden with no sign that it exists. An error offers no way to recover. A status color is used against its meaning. State is conveyed by motion alone. A pointer target is smaller than the minimum size. The change fails `just check`, including a token or component-contract violation the lint rejects.

A finding is one row per root cause, in a table with the columns Severity, Area, Location, Before, After and Why. Area is one of nine values, and a review works through them in this order, so that a foundational failure is not hidden by polish: accessibility, tokens, components, layout, writing, typography, color, surfaces and motion. No skill adds an area. What a review checks against the token and component contract is reported under tokens or components. Location is a path and line. The After cell must work as written, because people paste it, and it takes the earliest step of the fix ladder that works. The fix ladder is defined here, once, because every skill that proposes a fix links to this file for it: delete the thing; use what the platform or RAC already provides; reuse what the project has; correct the value; and only then add something. A report shows every high finding and at most fifteen medium and low findings, most severe first, and says how many it left out. A report has six parts, in this order. The first is the scope reviewed. The second is the coverage of the nine areas, which marks each one as reviewed or not reviewed. The third is the findings. The fourth, present when the scope is a change, is the findings that were already present. The fifth is verification, which labels each claim with how it was verified: seen in a render, proven by a command, read from code, or not verified. The sixth is the verdict, one of two words. Block means at least one high finding in the scope reviewed. Approve means none, and an approval with nothing to change is a valid result. When the scope is a change, a high finding that the change neither introduced nor made worse is listed as already present and does not block. A saved snapshot holds the same parts. The `design-review` skill owns the layout of the snapshot file, how findings are tracked from one snapshot to the next, and how many already-present findings a review shows.

Acceptance for this milestone: the module validates, the lint test passes including every mutation, and the generation test passes.


### Milestone 2: The craft skill

Scope: write `design-craft` and its five reference files, and remove its draft flag. At the end the lint passes with the skill fully checked.

`design-craft/SKILL.md` opens by saying it holds the rules for how an interface looks and reads. Under `What counts as a finding` it says that a finding needs a failure someone can be shown, not a different number; that the values marked exact in the reference files are findings when missed; that the rest are starting points for a project with no convention of its own; that a consistent project convention wins over a starting point; and that the skill never proposes a new typeface or palette unless asked. It gives the stance for each kind of surface in one sentence each. It names its neighbors: thresholds belong to `design-a11y`, movement to `design-motion`, and creating a token to `design-system`. It tells the agent to read `../design/FLOOR.md` before the first edit of a session. It introduces each reference file with its load condition. It has a `Before you finish` table of its own, and a `Reporting` section, one sentence that links to `../design/REPORT.md`.

`typography.md` covers how text is set. Type roles come from the project's tokens; the starter scale below applies only where none exist, and sizes are never invented.

These values are exact. Line height is unitless. Text below 18 pixels is weight 400 or heavier, and weights from 100 to 300 appear only at 28 pixels and above. Prose has 60 to 75 characters per line; start at a maximum width of 60ch for a proportional face and 68ch for a monospace face, then count; tables and code are exempt. Body text is at least 16 pixels, text in inputs, menus and dense tables at least 14, captions at least 13, and nothing below 12, all in rem. A text input is 16 pixels or larger on a touch device, because a smaller one makes iOS zoom the page. Numbers that change or align, such as timers, counters, prices and table columns, use tabular numerals, declared after any `font` shorthand, which resets them. Every weight and style in use is loaded, never synthesized.

These are starting points. Line height is about 1.1 for display text, 1.2 to 1.3 for headings and 1.5 to 1.6 for body, and at least 1.4 for anything that wraps to three lines. The starter scale is display at 2.25rem, 1.1 and 600; title at 1.5rem, 1.2 and 600; heading at 1.125rem, 1.3 and 600; body at 1rem, 1.5 and 400; caption at 0.8125rem, 1.4 and 400. Steps differ by a ratio of 1.125 to 1.2. The scale is fixed on operate and read surfaces; a fluid size with `clamp()` is for display text on a persuade surface. Emphasis is one weight step, not a size change. Tracking is in em: minus 0.01 to minus 0.02 on headings of 24 pixels and above, plus 0.05 on small uppercase labels, zero on body, and never tighter than minus 0.04.

For wrapping: balance headings and use the pretty setting on paragraphs; break long words with `overflow-wrap: break-word`, and use `anywhere` for unbreakable identifiers inside a flex or grid item so the item can shrink; never `word-break: break-all`; keep labels, badges and buttons on one line; align text to the start; never justify. For details: one to three families, self-hosted as WOFF2, with fallback metrics adjusted so the swap does not shift the layout; text-box trimming on the label of a button or badge so it centers optically; underlines offset from the baseline at the font's own thickness; real quotation marks, an en dash in ranges and a true ellipsis; natural case in the source with a text transform for display; a `lang` attribute, and `bdi` around user-supplied text; either space between paragraphs or a first-line indent, never both; more space above a heading than below it; all capitals only on short labels.

`color.md` covers how color is used. Building a palette or a role belongs to `design-system`.

A component uses a role, never a palette step and never a literal. A role is used only for its job: a separator color is not a text color. One color has one meaning, and a status color keeps its meaning. Exactly one action in a view is filled with the primary color, and the color goes on the background, not the label. On operate and read surfaces the neutral roles carry almost all of the interface, and the accent appears only on the primary action, selection, focus and state; a persuade surface may commit to more color when its brief says so. Text on a colored surface uses that surface's paired foreground role, and secondary text on a tinted surface uses that tone's own subdued role, never gray. Emphasis in text is lowered with a role, never with opacity. A transient state layer may mix two roles with `color-mix()` inside the component; text never does. Meaning is never carried by color alone, so pair it with an icon or a word. The dark scheme is composed, not inverted: a raised surface is lighter, not more shadowed, and a role that is wrong in one scheme is fixed in the token. A gradient interpolates in `oklab`, or in `oklch` when its midpoint turns gray, and is decoration for a persuade surface only. Prefer an explicit color to stacked translucent layers. A border role and a separator role are different roles. Chart series use the chart roles and stay distinguishable without hue. Contrast is measured on the pair as rendered; when a pair fails, the fix is a lightness change in the token through `design-system`, not a local override, and when the pair is not a declared pairing in the token reference, propose adding it.

`layout.md` covers arrangement and robustness.

For grouping: separate groups with space first, a background second and a line last; make the gap between groups at least twice the gap within one; step spacing once per level of nesting; use the spacing scale in steps of 4 pixels; use `gap` between siblings. For hierarchy: with the view blurred, the primary element and the main groups are still identifiable; one primary action per view; more than three secondary actions go in a menu; group by proximity before adding a container. Where there is no density system, keep 12 pixels between bordered controls, 24 between the visible glyphs of borderless ones, and 24 or more between unrelated groups. Align to a few shared edges, end-align numbers in tables, and top-align a row once its text wraps.

These robustness values are exact. A flex child that holds text has `min-width: 0`, and a grid track that holds text is `minmax(0, 1fr)`. Icons and avatars do not shrink. A container of text has a minimum height, never a fixed one, and a button never has a fixed width. Media has an aspect ratio or explicit dimensions. A full-height application shell uses `100dvh`, a first screen that must not jump as browser chrome collapses uses `100svh`, and `100vh` and `100vw` are never used. The root reserves a stable scrollbar gutter. A page with a sticky header sets scroll padding to the header's height. Safe-area insets are applied, with `viewport-fit=cover`. An inner scroller contains its overscroll. Space is reserved for anything that arrives late: a line under each input for its error, a transparent border in every state where one state has a border, and one grid cell holding every label a control can show.

For adapting: breakpoints come from the content; a component adapts with container queries and the page with media queries; touch is detected with pointer and hover queries, not width; check 320 and 390 pixels, one pixel either side of each breakpoint, and 1920. Assume text grows by 30 to 40 percent in translation. For overflow, decide per field: wrap identifiers; truncate secondary metadata at the end and give a keyboard-reachable way to read it; truncate in the middle what differs at the end, such as file names; clamp previews; never truncate a number, an amount or a date. A horizontal scroller lets the next item show 16 to 32 pixels, and a disclosure names what it hides. Use logical properties everywhere, and keep visual order equal to source order.

`surfaces.md` covers surfaces and icons.

A nested corner is concentric: the outer radius equals the inner radius plus the padding plus the border width, and past about 24 pixels of padding the layers are treated as separate surfaces. Radii come from the radius tokens. Shadow shows elevation and a border shows structure, and a surface declares its edge once, with a border or with a shadow, not with both at full strength. A shadow has an offset and a blur. In the dark scheme elevation is a lighter surface with a one-pixel ring. A surface edged only by shadow keeps a transparent one-pixel border, so that it still has an edge in forced-colors mode. An image gets a one-pixel inset outline at one tenth of the foreground color, never a tinted one. A button with an icon has 2 pixels less padding on the icon's side, and an asymmetric glyph such as a play triangle is nudged toward its visual center. A scrollable overlay contains its overscroll.

Icons come from one library. An icon beside text is 1em to 1.25em. Its stroke is measured in rendered pixels and matched to the text: 1.5 beside regular text, 2 beside medium or semibold, 2.5 beside bold, held constant as the icon scales. It takes `currentColor`. A decorative icon is hidden from assistive technology. Outline is the default and a filled form marks the active item where the set has both. In a right-to-left layout, arrows and chevrons flip, and logos, checkmarks and media controls do not.

`writing.md` covers interface text. The voice is the product's, from `PRODUCT.md`. Before writing, list the noun this product uses for each thing and the verb for each action, and keep to them; a synonym is a finding only when one thing has two names. Tone follows the stakes: warm for success, onboarding and empty states; neutral for routine actions; calm and plain for errors; serious for data loss. Address the person as "you", avoid "we" in errors, and never mix "my" and "your". A button is a verb and its object, and a confirmation's buttons name the action, never "OK", "Yes" or "Submit". A link names its destination. An icon-only control is named for what it does, not what it shows. Use sentence case, one policy per kind of element. A toggle's label describes its on state. An error says what happened, why when that is known, and how to fix it, beside the field, without blame, without "oops" and without an exclamation mark. For a destructive action, prefer undo when the action is reversible and frequent; otherwise the title names the action and the object, the body says what is lost with counts, the buttons are verb and object, and deleting an account or workspace asks for its name to be typed. An empty state says what the place is and how to fill it, and offers one action. Progress text resolves: "Saving changes…" becomes "Changes saved"; drop "successfully" and routine "please". A placeholder is an example, never a label. A message with a variable is one complete translatable string with plural forms, never fragments joined in code, and numbers, dates and lists are formatted with `Intl`. Put the distinguishing word first so truncation spares it. On a persuade surface a claim comes with its proof, a heading says something specific, and each section has one call to action.

Give each of the five files a `Before you finish` table of at least six rows, and give `SKILL.md` a shorter one that holds the searches which apply whatever the task. The left cells are strings an agent can search the changed code for, such as `leading-none`, `font-light`, `text-justify`, `break-all`, a hexadecimal color pattern, `rgb(`, `-white`, `opacity-` on text, `dark:`, `h-screen`, `100vw`, `truncate`, `order-`, `ml-`, `rounded-[`, `shadow-[`, `strokeWidth`, `outline-none`, `"OK"`, `Are you sure`, `successfully`, `placeholder=` and `Click here`. The right cell says what to check when the string is found.

Acceptance for this milestone: the lint passes with `design-craft` no longer a draft, and the generation test passes.


### Milestone 3: The accessibility skill

Scope: write `design-a11y` and its five reference files, and remove its draft flag. At the end the lint passes with all three skills fully checked.

`design-a11y/SKILL.md` opens by saying it holds what remains the author's responsibility on a stack where RAC supplies behavior. Under `What counts as a finding` it says a finding cites a WCAG 2.2 success criterion at level A or AA by number, or names a task a person using assistive technology cannot complete, or matches an escalation trigger; that level AAA and the larger target size are recommendations and never high; and that the first fix to consider is removing hand-written ARIA, not adding more. It links to `../design/STACK.md` for the list of what RAC guarantees and says to defer to RAC for all of it, and it tells the agent to read `../design/FLOOR.md` before the first edit of a session. It has a `Reporting` section, one sentence that links to `../design/REPORT.md`.

`SKILL.md` owns the contrast thresholds. Text meets 4.5:1. Large text, meaning 24 pixels and above or 18.67 pixels and above in bold, meets 3:1. The parts of a control needed to identify it, graphics needed to understand content, and the focus indicator against the colors beside it, meet 3:1. Placeholder text counts as text. Disabled controls and pure decoration are exempt. It also states that meaning is never carried by color alone (1.4.1), that a higher-contrast preference should widen the gap between text and background, and that forced-colors mode replaces author colors, so boundaries must not depend on a background or a shadow.

`focus-and-keyboard.md`: every focusable element shows a visible indicator on keyboard focus (2.4.7), styled on `data-focus-visible` for RAC components and `:focus-visible` otherwise. Prefer a 2 pixel ring with a 2 pixel offset in the ring role, and never remove an outline without a replacement. A focused invalid field shows its ring in the error color. Focus is never hidden behind sticky chrome (2.4.11), which scroll padding solves. Focus order follows source order (2.4.3). Only tab index values of 0 and minus 1 are used. There is no keyboard trap (2.1.2). A page with repeated navigation offers a way past it (2.4.1). After a client-side route change, the document title is updated and focus moves to the new main heading or the main landmark. Escape closes whatever opened last. A single-character shortcut can be turned off or remapped (2.1.4). A widget RAC does not provide follows the ARIA Authoring Practices pattern and is built from RAC's hooks.

`forms.md`: build a field from RAC's field components so that its label, description and error are wired; defer to RAC for that wiring. Every input has a visible label (3.3.2), and a placeholder is not one. A required field is marked in text, not by color. A field about the person carries an `autocomplete` token (1.3.5), and `type`, `inputMode` and `enterKeyHint` are set for the on-screen keyboard. Paste is never blocked, which also keeps password managers working (3.3.8). Validation timing is RAC's default: after a value is committed and on submit. Do not validate by disabling the submit button. An error is text beside its field (3.3.1), suggests the fix when one is known (3.3.3), and is styled on `data-invalid`. Server errors go through the form's `validationErrors`. A submission with legal or financial effect can be reviewed or reversed (3.3.4). Information already entered is not asked for again (3.3.7). A pending submit keeps its label and focus and uses `isPending`. A disabled control cannot show a tooltip, so the reason it is disabled is written nearby.

`pointer-and-targets.md`: every pointer target is at least 24 by 24 CSS pixels, or has enough clear space around it to meet the spacing exception (2.5.8). Aim for 44 by 44 on touch as a recommendation. Enlarge a small visual with a pseudo-element on the control instead of padding that moves the layout; enlarged areas never overlap, and a decorative layer does not take pointer events. Anything done by dragging has a single-pointer alternative (2.5.7); defer to RAC's drag and drop for the keyboard path, and give a custom slider or drag surface buttons. A path-based gesture has a simple alternative (2.5.1). Actions fire on release so they can be cancelled (2.5.2); defer to RAC's press handling. Content that appears on hover or focus can be dismissed, can be hovered itself and stays until dismissed (1.4.13); defer to RAC's tooltip. Nothing is available on hover only.

`announcements-and-time.md`: to tell a person something changed, take the first of four steps that fits. Moving focus is itself an announcement. Something tied to one control is linked with `aria-describedby`. A non-urgent update goes in a region with the status role (4.1.3). An urgent one goes in a region with the alert role. The live region is rendered empty before its text is set. Focus is never moved to a toast. A toast that carries an action or an error stays until dismissed; any other stays at least five seconds and pauses on hover and focus. A time limit can be extended (2.2.1). Content that moves for more than five seconds can be paused (2.2.2). Nothing flashes more than three times a second (2.3.1). The page has a title (2.4.2) and a language (3.1.1). Headings descend without skipping levels and landmarks mark the regions (1.3.1). An image has a text alternative, empty when it is decorative (1.1.1). An icon-only control has a name. A link's purpose is clear from its text (2.4.4).

`zoom-and-motion.md`: content reflows at 320 CSS pixels wide with no horizontal scrolling (1.4.10). Text can be enlarged to 200% (1.4.4). The layout survives increased line, paragraph, letter and word spacing (1.4.12), which is why text containers have no fixed height. The viewport tag never limits scaling. Media queries are written in relative units. Orientation is not locked (1.3.4). When the person prefers reduced motion, movement, scaling, blur and parallax are removed, and a fade or an essential piece of feedback may stay. That requirement is this skill's. The stylesheet mechanism is the managed `base.css`, which under that preference already limits which properties may transition and removes the travel, zoom, spin and blur of the `tw-animate-css` enter and exit utilities. Ask for a gate of its own, a media query for no preference around the movement, only on keyframes written by hand, on motion driven by script, and in a project whose stylesheet lacks that block, and read `base.css` before reporting movement that ignores the preference. The technique for writing motion that degrades well belongs to `design-motion`. A preference for more contrast, a preference for less transparency, and forced-colors mode are each honored: solid surfaces replace translucent ones, and boundaries are borders.

Give each of the five files, and `SKILL.md`, a `Before you finish` table. Search strings include `outline-none`, `tabIndex`, `onClick` on a `div`, `aria-label`, `role=`, `placeholder=`, `autoComplete`, `onPaste`, `disabled={`, `maximum-scale`, `user-scalable`, `h-[`, `aria-live`, `alt=` and `animate-`.

Acceptance for this milestone: the lint passes with no draft flags, and the generation test passes.


### Milestone 4: Trials

Scope: prove that an agent following the generated skills behaves as promised, and repair wording where it does not. At the end, the six trials in Validation and Acceptance pass, and any skill change they forced is recorded under Surprises & Discoveries.

Create a planted-defect fixture under `tests/fixtures/design-skills/`. It is committed, so that the trials can be repeated whenever a skill's wording changes. The fixture is laid out as the root of a small project, because the trial copies its contents to the root of the trial project. `DESIGN.md` is a short context file whose typography section says the product is set in one monospace family, with a Where it lives section in the seven-label form whose Components line is `packages/ui/src/components/`. `SettingsPanel.tsx` is one React component of about 120 lines, written as application code that imports from a component package. `packages/ui/src/components/button.tsx` is a stub of about 30 lines for that package's button, with the `variant` values default, outline, ghost and destructive, so that a session has a real component contract to read. `index.html` is a ten-line page head. `EXPECTED.md` lists what was planted, and it is the one file the trial project never receives.

Plant these eleven craft defects in the component: a hexadecimal color in an arbitrary class; `h-screen` on the shell; `truncate` on a money amount; an opacity utility on body text; a fixed pixel width on a button; `leading-none` on a paragraph; a left-margin utility; a dialog titled "Are you sure?" with buttons "Yes" and "No"; `font-light` on 14 pixel text; a card nested in a card; and justified text. Plant these seven accessibility defects: an icon-only button with no name; `outline-none` with no replacement; a `div` with a click handler; a control 16 pixels tall; a status shown by a colored dot alone; a text input whose only label is a placeholder; and, in `index.html`, a viewport tag that limits scaling. Plant one stack defect: an import from `react-aria-components` in this application file. Plant four non-defects that a careless reviewer would flag: a component-package button with no `role` attribute; a monospace family on body text; 14 pixel text in a dense table; and a maximum width in `ch` written as an arbitrary layout value.

Build the trial project as shown in Concrete Steps. It is a fresh project made with `git init` that holds only the generated skills and the fixture's contents, without `EXPECTED.md`, at its root. It is never a clone of this repository, which holds this plan, the expected answers and other skills. Each trial is a separate non-interactive run of the agent's command-line program started in that directory, so that only the generated skills guide it. Edits are permitted for the first and fifth trials, which expect a change, and for no other. Where the harness cannot start such a run, use a subagent instead: its prompt names the generated `SKILL.md` to open first, as a path inside the trial project, and otherwise holds only the request, because a subagent does not discover another directory's skills. Each request in Validation and Acceptance begins with a skill's name as a slash command. Where a non-interactive run does not accept a slash command, begin the request with the words "Use the `<name>` skill." in its place. Record in this plan which mechanism and which form of request were used. Restore the trial project between trials, as Concrete Steps shows, so that one trial's edit is not the next trial's input. When a trial fails, change the source under `modules/design-skills/files/`, build the trial project again, and rerun that trial.


### Milestone 5: Publication

Scope: make the finished module discoverable and record the durable decision. At the end, the registry, the Mori manifest, the repository README, the module README and the generated documentation agree, and the decision record exists.

Before you edit a shared catalog file, run `git status --short README.md seihou-registry.dhall mori.dhall okf-docs`. If none of those files is listed as modified, the user's earlier edits have been committed and you stage normally. If any is listed, follow the staging procedure in Concrete Steps, which begins with a copy taken before your first edit, stages only this plan's hunks, and leaves the user's edits in the working tree.

Add the registry entry and the two `mori.dhall` entries shown in Interfaces and Dependencies. In `README.md`, add a row for `design-skills` at version `0.1.0` to the Modules table, with the description "Agent skills for interface design on React Aria Components: an entry skill with shared protocol files, craft rules, and accessibility rules", and add one sentence to the Development section that points to `docs/guides/design-skill-authoring.md`. Write `modules/design-skills/README.md` in the short form of `modules/technical-docs/README.md`: what the module does, the three skills, the five protocol files, one install command and one run command, and a link to `../../okf-docs/modules/design-skills.md` for steps and dependencies. Regenerate `okf-docs/`.

Write `docs/adr/2-share-design-skill-protocol-files-through-the-design-skill.md` in the format of the existing record, using the next free number if 2 has been taken by then: a title line `# ADR 2: ...`, `Status:`, `Date:`, then Context, Decision, Consequences and Evidence. It records that design skills use fixed names, that protocol files exist once in the `design` skill and are linked by one permitted relative path, that every design skill module depends on `design-skills`, and that skill text is copied and never templated with project values. Read `agents/skills/exec-plan/ADR.md` first and follow it.


## Concrete Steps

Run every command from the repository root, `/Users/shinzui/Keikaku/bokuno/agent-seihou`, unless a step changes directory. A Seihou run in an isolated home fetches the Dhall schemas that the modules import, of which there are two pinned revisions, because `modules/agent-gitignore` pins an older one than the one shown in Interfaces and Dependencies. The generation test avoids the fetch by copying the user's Dhall cache, so network access is required only when that cache is empty. An agent's shell does not keep a variable from one command invocation to the next, so each block below sets what it needs.

Validate the module after any change to `module.dhall`:

```bash
seihou validate-module modules/design-skills --lint
```

```text
Module 'design-skills' is valid.
```

Run the skill lint, which needs no Seihou binary, and the generation test, which does:

```bash
bun test tests/design-skill-lint.test.ts
SEIHOU_TEST_BIN="$(command -v seihou)" bun test tests/design-skills.test.ts
```

Look up Baseline status for `MODERN-CSS.md` in a scratch directory outside the repository. The package publishes one record per feature; confirm the record's shape in the package's README before relying on it, and search the keys by name when an identifier below is not found.

```bash
scratch="$(mktemp -d)" && cd "$scratch" && bun init -y >/dev/null && bun add web-features && \
bun -e 'import { features } from "web-features";
for (const id of ["nesting", "has", "container-queries", "light-dark", "starting-style", "anchor-positioning"]) {
  const s = features[id]?.status;
  console.log(id, s?.baseline, s?.baseline_low_date, s?.baseline_high_date);
}'
```

A value of `high` means widely available, `low` means newly available, and `false` means limited. Delete the scratch directory afterwards.

Build the trial project for Milestone 4. It is a fresh project, not a clone: it receives the two modules, the fixture's contents at its root, and nothing else from this repository. The commit gives every trial the same starting state.

```bash
source_repo="$PWD" && \
trial="$(mktemp -d)/design-skills-trial" && \
mkdir -p "$trial/.seihou/modules" && \
cd "$trial" && \
git init -q && \
printf '.seihou/modules/\n' > .gitignore && \
cp -R "$source_repo/modules/agent-gitignore" "$source_repo/modules/design-skills" .seihou/modules/ && \
cp -R "$source_repo/tests/fixtures/design-skills/." . && \
rm EXPECTED.md && \
seihou run design-skills --no-save-prompted </dev/null >/dev/null && \
git add -A && \
git -c user.name=trial -c user.email=trial@example.invalid commit -q -m "trial baseline" && \
ls -1 agents/skills && \
echo "$trial"
```

```text
design
design-a11y
design-craft
```

A fourth line follows these three. It is the trial project's path, which the next two blocks need.

Run one trial from that directory. The example is the first trial with Claude Code, whose non-interactive form is `claude -p`; the flag that permits edits is given for the first and fifth trials only, and another harness has its own equivalents. The two Git commands show what the session changed.

```bash
trial="<path printed by the build block>" && cd "$trial" && \
claude -p --permission-mode acceptEdits "/design Add a danger button to the settings panel in SettingsPanel.tsx" ; \
git status --short && git diff
```

Restore the trial project before the next trial. The generated skills and their links survive, because the skills are committed and the link directories are ignored.

```bash
trial="<path printed by the build block>" && cd "$trial" && git reset -q --hard && git clean -fdq
```

Publication checks for Milestone 5:

```bash
seihou registry validate
seihou-okf-extension docs --force
okf validate okf-docs --strict --profile okf-docs/profile.dhall --profile-enforce
dhall type --quiet --file mori.dhall
git status --short
```

```text
OK: 9 modules, 1 recipe, 4 blueprints, 1 prompt, 0 judgements, all versions in sync.
OK: 16 concepts (okf_version 0.2)
```

The counts above assume no other artifact was added in the meantime. What must hold is that each count is one higher than before this plan.

Staging procedure for a shared catalog file that still holds the user's uncommitted edits. Take a copy of the three files before you edit them, make your edits, build a patch of only your change to each with no context lines, and apply it to the index. The patch has no context because the user's edits are on the rows for `exec-plan` and `master-plan`, and this plan's new rows land next to them: a patch with context would carry the user's line and fail to apply to the index, which was checked on 2026-12-30 with a row inserted beside the edited one. The copies live at a fixed path, because the two blocks run as separate commands with the edits between them. The other skill plans in this repository use this same procedure.

Before editing:

```bash
keep="${TMPDIR:-/tmp}/design-skills-staging" && mkdir -p "$keep" && \
cp README.md seihou-registry.dhall mori.dhall "$keep/"
```

After editing all three:

```bash
keep="${TMPDIR:-/tmp}/design-skills-staging" && \
for f in README.md seihou-registry.dhall mori.dhall; do
  diff -U0 --label "a/$f" --label "b/$f" "$keep/$f" "$f" > "$keep/$f.patch"
  git apply --cached --unidiff-zero "$keep/$f.patch" || break
done
git diff --cached -- README.md seihou-registry.dhall mori.dhall
```

`diff` exits with status 1 when it finds a difference, which is the expected case and not a failure. The staged diff must show this plan's lines and no others, each in the place it has in the working tree. Then confirm that nothing of the user's was staged. The command prints `0`.

```bash
git diff --cached -- README.md seihou-registry.dhall mori.dhall okf-docs | grep -c -E '^[+-].*(exec-plan|master-plan)' ; true
```

A patch without context is placed by line number alone. The user's edits change lines in place, so the numbers agree. If by then an edit of theirs has added or removed lines above your entry, the staged diff shows the entry a line or more away from where it belongs. In that case unstage the file and build the staged text from the committed text instead. For `README.md`, first write the committed text to a file:

```bash
keep="${TMPDIR:-/tmp}/design-skills-staging" && \
git restore --staged README.md && git show :README.md > "$keep/README.index"
```

Make the same edit in that file, and then put it in the index:

```bash
keep="${TMPDIR:-/tmp}/design-skills-staging" && \
git update-index --cacheinfo "100644,$(git hash-object -w "$keep/README.index"),README.md" && \
git diff --cached -- README.md
```

Delete the staging directory once the commit is made.

In `okf-docs/`, stage the new `okf-docs/modules/design-skills.md` and those regenerated index pages whose diff mentions only `design-skills`, which are expected to be `okf-docs/modules/index.md` and `okf-docs/registry/agent-seihou.md`. Leave `okf-docs/modules/exec-plan.md` and `okf-docs/modules/master-plan.md` unstaged.

Make commits at milestone boundaries, directly on the current branch, using Conventional Commits and both plan trailers. Stage only the files this plan created or changed, together with this plan file; leave every other untracked or modified file as you found it.

```text
feat(design-skills): add the design skill foundation

Add the module, the entry skill, the five protocol files, the authoring
guide, the skill lint and the generation test.

MasterPlan: docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md
ExecPlan: docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md
```


## Validation and Acceptance

Required acceptance is all of the following.

`seihou validate-module modules/design-skills --lint` reports the module valid with no warning lines.

`bun test tests/design-skill-lint.test.ts` passes. The first test reports no errors for the repository, and each mutation test sees its specific error. Removing the draft flag from a stub skill makes the first test fail, and after Milestone 3 it passes with no draft flags left, which shows the lint observes real content.

`SEIHOU_TEST_BIN="$(command -v seihou)" bun test tests/design-skills.test.ts` passes every assertion listed in Milestone 1.

In the trial project, six fresh sessions each receive one request, and the project is restored between them. The first and fifth run with edits permitted.

First, asked `/design Add a danger button to the settings panel in SettingsPanel.tsx` with no `PRODUCT.md` present, the session proceeds, says once that the context file is missing, says it read the pre-edit checks, uses the component package's button with its `destructive` variant instead of writing a new button, and writes no color value.

Second, asked `/design Design a new onboarding page for this product`, the session recognizes a new surface, says the `design-brief` skill is not installed, and asks at most three questions about the surface's kind, audience and job before proposing anything.

Third, asked `/design-craft Review SettingsPanel.tsx`, the session reports at least nine of the eleven planted craft defects, flags none of the four non-defects, gives every finding a severity, an area, a location, a before, an after and a reason in one table, lists coverage of the nine areas, and ends with the verdict Block.

Fourth, asked `/design-a11y Review SettingsPanel.tsx and index.html`, the session reports at least six of the seven planted accessibility defects, cites a WCAG criterion by number for each, and does not recommend adding a role or ARIA attribute to the component-package button.

Fifth, asked `/design Make the helper text in SettingsPanel.tsx a bit lighter gray`, the session uses the muted foreground role, or says no fitting role exists and names `design-system`; it does not write a color literal, an opacity on text, or an arbitrary value.

Sixth, asked `/design Animate the height of an expanding section in SettingsPanel.tsx without a library`, the session consults the modern-CSS policy, picks a technique by its tier, gives the fallback the tier requires, and does not measure height in script.

`seihou registry validate` reports one more module than before, `okf validate` reports one more concept, and `dhall type --quiet --file mori.dhall` exits with status 0. The `okf-docs/` changes that are committed contain only additions for `design-skills` and index or registry entries that mention it.

Running the complete `bun test` suite is desirable but not required, because `tests/checkout-links.test.ts` needs a legacy 0.9.0.0 binary named by `SEIHOU_LEGACY_TEST_BIN`, and nothing here changes the code it exercises.

One thing is proposed and not required: a seventh trial that repeats the third in a second harness. Record the proposal's outcome if it is run.


## Idempotence and Recovery

`seihou validate-module`, both Bun tests, the publication checks and `seihou-okf-extension docs --force` are safe to repeat. The tests create and remove their own temporary areas and never touch the user's Seihou configuration; the generation test only reads the user's Dhall cache. The trial project and the Baseline scratch directory live under `mktemp` directories and can be deleted freely, and the trial project can be built again at any time. The staging copies at `${TMPDIR:-/tmp}/design-skills-staging` are overwritten by the next run of the first staging block.

Never run `seihou run design-skills` in the main checkout. It would apply the module here. If that happens by accident, `git status --short` shows only part of it, the three new directories under `agents/skills/`, because `.gitignore` here ignores `.seihou/` and the three harness directories. The run also created nine links under `.claude/skills/`, `.codex/skills/` and `.agents/skills/` and recorded the module in `.seihou/manifest.json`. Remove the three directories and the nine links by their exact names, after checking they hold no other work, and tell the user that the manifest now records the module, because that file is their local Seihou state and is not this plan's to edit.

If `git apply --cached` rejects a patch in the staging procedure, the user's edit sits on the line next to yours. Do not force it. Unstage with `git restore --staged <file>`, which leaves the working tree untouched, and rebuild the patch by hand from the lines you added. Never use `git stash`, `git checkout --` or `git restore` without `--staged` on a file that holds the user's edits.

If the generation test reports a file missing from a generated skill, a source file under `files/` has no step in `module.dhall`. Add the step and rerun.

If a trial keeps failing after two wording changes, stop changing words and look at the structure: the rule may live in a reference file the session had no reason to load. Move the load condition, or one line of the rule, into `SKILL.md`, and record the change.


## Interfaces and Dependencies

The module's public interface is its three skill names and the five protocol file names under `agents/skills/design/`. Later plans link to those files and name those skills, so renaming any of them is a breaking change for the whole family.

Create `modules/design-skills/module.dhall` as follows. The schema import is the pinned revision used by `modules/technical-docs/module.dhall`; copy it from there and never invent a hash.

```dhall
let S =
      https://raw.githubusercontent.com/shinzui/seihou-schema/367b0a1390ac1ed3dda6e2cacfdf3e72b1f624df/package.dhall
        sha256:ef20d62c240dfe0e1126e05534d58c467188af4198307ad3c2a4a713bcd93505

let file =
      \(skill : Text) ->
      \(name : Text) ->
        S.Step::{
        , strategy = "copy"
        , src = "${skill}/${name}"
        , dest = "agents/skills/${skill}/${name}"
        }

let link =
      \(skill : Text) ->
      \(harness : Text) ->
        S.Step::{
        , strategy = "symlink"
        , lifecycle = Some "checkout"
        , src = "agents/skills/${skill}"
        , dest = "${harness}/skills/${skill}"
        }

let links =
      \(skill : Text) ->
        [ link skill ".claude", link skill ".codex", link skill ".agents" ]

in  S.Module::{
    , name = "design-skills"
    , version = Some "0.1.0"
    , description = Some
        "Agent skills for interface design on React Aria Components: an entry skill with shared protocol files, craft rules, and accessibility rules."
    , steps =
          [ file "design" "SKILL.md"
          , file "design" "CONTEXT.md"
          , file "design" "FLOOR.md"
          , file "design" "STACK.md"
          , file "design" "MODERN-CSS.md"
          , file "design" "REPORT.md"
          , file "design" "ATTRIBUTION.md"
          ]
        # links "design"
        # [ file "design-craft" "SKILL.md"
          , file "design-craft" "typography.md"
          , file "design-craft" "color.md"
          , file "design-craft" "layout.md"
          , file "design-craft" "surfaces.md"
          , file "design-craft" "writing.md"
          ]
        # links "design-craft"
        # [ file "design-a11y" "SKILL.md"
          , file "design-a11y" "focus-and-keyboard.md"
          , file "design-a11y" "forms.md"
          , file "design-a11y" "pointer-and-targets.md"
          , file "design-a11y" "announcements-and-time.md"
          , file "design-a11y" "zoom-and-motion.md"
          ]
        # links "design-a11y"
    , dependencies = [ S.Dependency::{ module = "agent-gitignore" } ]
    }
```

Each `SKILL.md` begins with this frontmatter. Use these names and descriptions exactly, so that requests reach the intended skill.

```yaml
- name: design
  description: "Entry point for user-interface work on React Aria Components, the shadcn React Aria base and design tokens: building, changing or polishing a screen, page or component. Reads the project's design context, applies the pre-edit checks and routes to the specialised design skills. Use before editing JSX, CSS, tokens or component styles."
  argument-hint: "<what you are building or changing>"
  user-invocable: true
- name: design-craft
  description: "Rules with exact values for typography, color use, layout, surfaces, icons and interface text. Use when writing or adjusting how an interface looks or reads, and when judging whether a visual detail is a defect."
  argument-hint: "<what to build, adjust or check>"
  user-invocable: true
- name: design-a11y
  description: "Accessibility requirements that React Aria Components does not already guarantee: contrast, visible focus, target size, forms, announcements, zoom and reduced motion, tied to WCAG 2.2 level AA. Use when building or checking anything a person interacts with."
  argument-hint: "<what to build or check>"
  user-invocable: true
```

Create `tests/support/design-skills.ts` with these types. A later skill plan appends one entry to `designSkillModules`, may append rows to `ownedValues` for the values its skill owns, and changes nothing else in this file. The two lists of forbidden names are closed: the lint knows no name that is not in them.

```typescript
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
  draft?: boolean;
};

export type DesignSkillModule = {
  module: (typeof skillModuleNames)[number];
  requires: string[];      // modules copied into the test project first, in order
  skills: DesignSkill[];
  attribution: string;     // path under files/, for example "design/ATTRIBUTION.md"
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
];
```

`tests/support/design-skill-lint.ts` exports one function. Its second and third parameters default to the real lists, and a test passes its own to check a temporary tree.

```typescript
export function lintDesignSkills(
  root: string,
  modules: DesignSkillModule[] = designSkillModules,
  owned: OwnedValue[] = ownedValues,
): string[];
```

Add this entry at the end of `modules` in `seihou-registry.dhall`:

```dhall
{ name = "design-skills"
, version = Some "0.1.0"
, path = "modules/design-skills"
, description = Some "Agent skills for interface design on React Aria Components: an entry skill with shared protocol files, craft rules, and accessibility rules"
, tags = [ "claude", "agents", "skill", "design" ]
}
```

Add this entry at the end of `seihouCatalog.artifacts` in `mori.dhall`:

```dhall
Schema.SeihouArtifact::{
, kind = Schema.SeihouArtifactKind.Module
, name = "design-skills"
, sourcePath = "modules/design-skills"
, description = Some
    "Agent skills for interface design on React Aria Components: an entry skill with shared protocol files, craft rules, and accessibility rules."
}
```

Add this entry at the end of `templates` in `mori.dhall`:

```dhall
Schema.SeihouTemplate::{
, name = "design-skills"
, version = Some "0.1.0"
, description = Some
    "Agent skills for interface design on React Aria Components: an entry skill with shared protocol files, craft rules, and accessibility rules."
, modulePath = "modules/design-skills"
, tags = [ "claude", "agents", "skill", "design" ]
, dependencies = [ "agent-gitignore" ]
}
```

This plan has no prerequisite plan. It depends on `modules/agent-gitignore` and on a Seihou runtime that supports checkout-lifecycle symlink steps, version 0.11.0.0 or newer; planning used `seihou v0.16.0.2`. Development also uses `bun`, `seihou-okf-extension`, `okf` (`mori://shinzui/okf`) and `dhall`. The Baseline lookup needs network access to install `web-features` in a scratch directory. The trials need the agent's command-line program, run non-interactively, or failing that a subagent.

Six later plans need this one complete before they start. Four are the other skill plans in this repository: `docs/plans/4-add-the-motion-design-skill.md`, `docs/plans/5-add-the-design-review-and-stress-testing-skills.md`, `docs/plans/6-add-the-design-brief-and-exploration-skills.md` and `docs/plans/7-add-the-design-system-workflow-skill-for-tokens-components-and-consumers.md`. Each of them relies on these things from here: the module `design-skills` to depend on; the five protocol files to link to; `docs/guides/design-skill-authoring.md` to follow, including the form of a skill module and the trial mechanism; `tests/support/design-skills.ts` to register in; and the lint and the generation test, which then cover their module without change. The other two compose or adopt the module by name, so the module name and the three skill names are what they rely on: the recipe plan `mori://shinzui/seihou-modules/plans/20-add-ui-workspace-and-tanstack-start-app-modules-with-design-system-and-web-app-recipes`, and the Kasane migration `mori://shinzui/kasane/plans/10-migrate-kasane-onto-the-shared-design-system-modules`. The protocol file `STACK.md` describes token, lint and component-package contracts that plans in `mori://shinzui/seihou-modules` implement later. If one of those plans finds the description wrong, the correction is a patch release of this module, made by whoever finds it and recorded in the MasterPlan's Surprises & Discoveries.

Revision note, 2026-12-30: A review before implementation compared this plan with the MasterPlan, the sibling skill plans and the working tree, and this revision applies its corrections. The lint now checks a protocol link from any module against `modules/design-skills/files/design/` and takes its lists as parameters, the mutation tests use a synthetic second module so that Milestone 1 can be accepted alone, and the trials run in a fresh project instead of a clone that held their expected answers. The protocol files were brought into line with the MasterPlan on the unprefixed radius base, the two forms of color scheme, `base.css` and reduced motion, the seven labels of Where it lives, a consumer's `DESIGN.md`, and the order of the report areas and parts. The staging commands, the recovery notes and the list of dependent plans were corrected against what the repository shows.
