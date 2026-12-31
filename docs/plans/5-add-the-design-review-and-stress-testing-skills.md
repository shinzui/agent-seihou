---
id: 5
slug: add-the-design-review-and-stress-testing-skills
title: "Add the design review and stress-testing skills"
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
      note: "Pre-implementation review applied: nine shared report areas with no conformance area, Stress-prefixed example states, preview host contract, procedure-skill registration, non-interactive staging"
    - model: "claude-opus-5-6"
      harness: "claude-code"
      at: 2026-12-31T02:12:01Z
      mode: "implement"
      note: "Implementing EP-3: module design-review"
---

# Add the design review and stress-testing skills

This ExecPlan is a living document. The sections Progress, Surprises & Discoveries,
Decision Log, and Outcomes & Retrospective must be kept up to date as work proceeds.
If durable project context changes, update or create ADRs in docs/adr/ in the same change.
Record friction met while implementing in the friction-log bundle as it occurs (see FRICTION.md).
Implement this plan from its first milestone to its last without stopping for confirmation
between milestones. Pause only for something that needs the user's judgment, such as a
material deviation from this plan.


## Purpose / Big Picture

After this change a project can run `seihou run design-review` and receive two agent skills that verify interface work instead of producing it.

The first, `design-review`, reads an interface or a change to one and reports what is wrong with evidence. Asked to review the working tree, a branch or a pull request, it works out exactly which files are in scope, follows the change one step outward to the code that uses it, notices accessibility and token signals that the change deleted, and reports each finding with a file and line, a severity, and whether the change introduced it. It ends with one of two words, Block or Approve. Asked for a critique, it scores usability against ten heuristics, counts cognitive-load failures and walks the screen as two or three task personas. It changes no source file.

The second, `design-stress`, tries to break one component or one route. It feeds it hostile content, enumerates every state the code can reach, sweeps the viewport from 320 to 1920 pixels while measuring horizontal overflow, and measures layout shift. What it leaves behind is permanent: named examples in the component's examples file and a Playwright regression test, not a throwaway page.

You can see it working in three ways. The design skill tests that the foundation plan provides, `tests/design-skill-lint.test.ts` and `tests/design-skills.test.ts`, check the structure of both skills and generate them into a scratch project once this module is registered with them. `bun test tests/design-stress.test.ts` and `bun test tests/design-stress-browser.test.ts` prove the sweep logic, the second in a real browser against fixture pages with known defects. And in a fresh trial project with three seeded defects, a new agent session asked to review the working tree reports all three, classifies a fourth as already present, and returns Block without modifying a file.


## Progress

- [x] Milestone 1: `modules/design-review` generates the two linked skills, depends on `design-skills`, is registered with the design skill tests as two draft procedure skills, and `tests/design-review.content.test.ts` passes after failing before the module existed.
- [x] Milestone 2: the `design-review` skill is complete (entry file plus scope, signals, conformance, critique and snapshot references) and passes the design skill lint without its draft flag.
- [x] Milestone 3: the `design-stress` knowledge files and the dependency-free helper `stress.ts` are complete, `design-stress` passes the lint without its draft flag, `tests/design-stress.test.ts` passes with a fake page, and `stress.ts` compiles under the strict compiler settings.
- [x] Milestone 4: `measure.js` and the spec template are complete, and `tests/design-stress-browser.test.ts` finds every seeded defect in the fixture pages in a real Chromium.
- [x] Milestone 5: the three trials, each in a fresh trial project, meet their pass criteria.
- [x] Milestone 6: the module is published in `seihou-registry.dhall`, `mori.dhall`, `README.md` and the regenerated `okf-docs/` bundle, and the publication checks pass.


## Surprises & Discoveries

- The first review trial labelled the literal color a regression, because the change had also removed the role utilities. The two statuses overlapped when a line was replaced. `SCOPE.md` now says that a defect one can point at in the new line is introduced, and a defect that is something missing is a regression. The rerun gave the expected statuses.
- Two critiques on one day would have had the same file name, while the skill forbids editing an earlier snapshot. `SNAPSHOT.md` now adds `-2` after the slug.
- A container can shrink while the viewport grows, for example when a sidebar appears at a breakpoint. `findCrossings` follows both directions; the plan described only growth.
- In a left-to-right page only overflow on the right side scrolls. `measure.js` therefore lists offenders on the scrolling side first, so that a skip link parked off the left side is not named as the cause. It also leaves out text that is one pixel wide, which is for screen readers and cut on purpose.
- Playwright runs the tests of one file in series, which made the browser test take 30 seconds. With `fullyParallel` in the test's own configuration it takes 4.
- Beyond the plan's `tsc` command, the spec template was type-checked once against the types of `@playwright/test` 1.66.1, and Playwright's `Page` satisfies `PageLike`.
- The width sweep reports every width it probed while it searched for a crossing, not only the planned ones, because a measurement already taken costs nothing to report.


## Decision Log

- Decision: The viewport sweep and the layout-shift measurement run as a Playwright spec inside the project's own test runner. There is no standalone command-line runner.
  Rationale: The project's Playwright configuration already starts the development server, sets the base address and supplies any fake back ends, as `apps/web/playwright.config.ts` in the sibling application `mori://shinzui/en-ui` shows. In this workspace Playwright executes on Node 22 while Bun runs scripts, so a Bun-launched browser driver would take an unproven path. With a spec, the exploratory run and the permanent regression test are the same file.
  Date: 2026-12-30

- Decision: `stress.ts` imports nothing. It describes the browser page with a small structural interface instead of importing Playwright's types.
  Rationale: Generated projects that type-check everything under the repository root would fail on an import that resolves only inside `apps/web`. A file with no imports type-checks anywhere, and the tests in this repository, which has no `package.json`, can exercise the whole sweep with a fake page.
  Date: 2026-12-30

- Decision: With no target, a change review takes the dirty working tree, then commits not yet pushed to the upstream branch, then the range since the merge base with the default branch. It never falls back to the last commit, and it asks when all three are empty.
  Rationale: The user commits directly to the current branch, so a rule built on feature branches would usually resolve to nothing. Guessing the last commit reviews the wrong thing silently.
  Date: 2026-12-30

- Decision: A snapshot is saved by default for a surface review and a critique, and only on request for a change review.
  Rationale: Surface reviews and critiques are compared over time. A change review usually runs before a commit, and an unrequested new file in the working tree could be swept into that commit.
  Date: 2026-12-30

- Decision: The sweep measures horizontal overflow, clipped text and container-query crossings only. Target size, contrast and focus stay with `design-a11y`.
  Rationale: The parent plan gives each rule one owning skill. A second measurement of an accessibility rule here would be a second definition of it.
  Date: 2026-12-30

- Decision: When the project has no Playwright, or the browser cannot start, `design-stress` installs nothing and works in static mode. It reports measurements it could not take as `Not verified`.
  Rationale: Adding a test runner is a project decision, and the scaffolding recipes of the parent plan own it. A stress run that silently installs a browser, or that claims a sweep it did not perform, is worse than an honest partial result.
  Date: 2026-12-30

- Decision: Both skills can be invoked by the model as well as by the user.
  Rationale: `design-review` is read-only, and `design-stress` only adds examples and a test and fixes nothing unasked. The `design` entry skill and the later `design-system` skill route to them by name, which a user-only skill would not allow. The authoring guide reserves `disable-model-invocation` for a procedure skill that writes throwaway code, runs for a long time or commits; `design-stress` leaves permanent files, its sweep is bounded by a fixed plan of widths and a cap on probes, and it never commits.
  Date: 2026-12-30

- Decision: The review works through the nine areas that `REPORT.md` fixes and has no area named conformance. `CONFORMANCE.md` stays as the file for the tokens and components areas, reviewed second and third, and its findings take the Area `tokens` or `components`.
  Rationale: The MasterPlan settled the nine areas and their order in `REPORT.md`, with the token and component contract directly after accessibility, which is the order this plan argued for. A tenth area would be a second vocabulary beside the shared one, and a contract failure the gate rejects is high by the shared escalation trigger, not medium by a rule of this skill.
  Date: 2026-12-30

- Decision: This plan writes no generation test. The module registers with the design skill tests from EP-1, and what those cannot know is asserted in `tests/design-review.content.test.ts`, which reads sources and needs no Seihou binary. The attribution file is generated into the `design-review` skill directory.
  Rationale: `tests/design-skills.test.ts` already generates every registered module and proves its file set, links and clean second run, so a second generation test would only repeat it. The lint places one attribution file in a module's first skill directory and checks it there.
  Date: 2026-12-30

- Decision: `design-stress` measures a component at the address `?component=<component>` of a preview host, looking first for the gallery in `apps/docs` and then for the route `/dev/design`, and it uses only a host that the project's Playwright configuration already serves. Its examples are PascalCase exports that begin with `Stress` and have the kind `stress`.
  Rationale: The MasterPlan fixed both the preview contract and the naming of hostile states, and `DESIGN.md` has no entry that names a route. Starting a second development server from inside a skill would mean managing a process the user did not ask for, so a host nobody serves leads to static mode and an honest `Not verified`.
  Date: 2026-12-30


## Outcomes & Retrospective

Completed on 2026-12-30. The module `design-review` 0.1.0 generates the two skills, and every acceptance check passed on the final sources: the content test, the lint, the generation test, the ten helper tests, the strict compile, the six browser tests in Chromium with the Playwright of `mori://shinzui/en-ui`, and the publication checks.

The three trials ran as `claude -p` with the slash-command form, each in a fresh project.

- Trial 1, `/design-review working`: the second run met every criterion. It reported the two regressions and the introduced literal with lines, listed the image without alternative text as already present, marked motion `Not reviewed` and the gate `Not verified`, ended with Block, and left the tree unchanged. Its transcript holds no attempt to write a file. `git diff` and `grep` were allowed by name. The other commands that were refused only read or calculated.
- Trial 2, `/design-review critique src/Screen.tsx`: a snapshot with ten scores, a load count and three walks. After the missing `alt` was fixed by hand, a second run gave all twelve earlier findings a status and marked that one fixed.
- Trial 3, `/design-stress src/components/InvoiceRow.tsx`: eight `Stress` examples with the kind `stress` beside the component, the sweep and the shift measurement reported as not verified with the missing prerequisites named, and no claim that a browser ran.

Not done here, as the plan says: running the spec against a real preview host. That waits for a project generated by the scaffolding modules.

The decision to drive the project's own Playwright became [ADR 3](../adr/3-measure-interfaces-with-the-projects-own-playwright.md). No friction entry was recorded.


## Context and Orientation

This repository, `mori://shinzui/agent-seihou` at `/Users/shinzui/Keikaku/bokuno/agent-seihou`, is a registry for Seihou (`mori://shinzui/seihou`), a tool that generates project files from declarative packages. A Seihou module is a directory holding a `module.dhall` definition, written in the Dhall configuration language, and a `files/` directory of sources. `seihou run <module>` executes the module's steps in the current project. The `copy` strategy writes a file unchanged, and double braces inside it stay literal. The `symlink` strategy with `lifecycle = Some "checkout"` records a symbolic link that `seihou sync` restores in a fresh clone. A file written by a module is managed: `seihou update` merges a newer release into it and keeps local edits.

A skill is a directory containing a `SKILL.md` file whose YAML frontmatter gives a name and a description. A coding agent loads a skill when a request matches the description or when the user invokes it by name. In this repository's convention the real files are generated to `agents/skills/<name>/`, and three links expose them to each agent harness: `.claude/skills/<name>`, `.codex/skills/<name>` and `.agents/skills/<name>`.

`modules/technical-docs/module.dhall` is the closest existing example: one module that generates several skills and links each one. `tests/technical-docs.test.ts` is the pattern for a generation test. It requires the environment variable `SEIHOU_TEST_BIN` to name the `seihou` executable, builds an isolated temporary project with its own `HOME`, copies the needed modules into `.seihou/modules/`, runs `seihou run <module> --no-save-prompted`, and asserts on the generated tree. `docs/plans/2-add-a-technical-docs-module-of-documentation-writing-skills.md` is a completed plan of the same shape as this one. `seihou-registry.dhall` is the authoritative list of published artifacts. `mori.dhall` describes the project to Mori, the user's project registry, and holds two entries per module: a `SeihouArtifact` and a `SeihouTemplate`. `README.md` has a table of modules. `okf-docs/` is a generated documentation bundle that is never edited by hand. The installed Seihou is `v0.16.0.2`.

This plan is one child of the MasterPlan at `docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md`, which builds a family of design skills here and a family of scaffolding modules in `mori://shinzui/seihou-modules`. The MasterPlan calls this plan EP-3. Everything this plan needs from it is restated below.

This plan has one hard prerequisite, the plan the MasterPlan calls EP-1, at `docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md`. It must be Complete in the MasterPlan's registry before this work starts. EP-1 provides five things this plan uses. It provides the module `design-skills`, whose entry skill is named `design` and whose other skills are `design-craft` and `design-a11y`. It provides five shared protocol files generated to `agents/skills/design/`: `CONTEXT.md` (the project's design context files and which wins on which question), `FLOOR.md` (what to verify and refuse before an interface edit), `STACK.md` (how the stack is used and what React Aria Components already guarantees), `MODERN-CSS.md`, and `REPORT.md`. `REPORT.md` holds the one severity scale with three levels, high, medium and low; a fixed list of fifteen escalation triggers that are always high, the last of which is a change that fails `just check`, including a token or component-contract violation the lint rejects; the finding table with the columns Severity, Area, Location, Before, After and Why; the nine values Area may take, which are also the order a review works through them; the parts of a report; how many findings a report shows; the fix ladder; and the two verdict words, Block and Approve. No skill defines its own scale, adds an area or restates the ladder. EP-1 also provides the authoring guide `docs/guides/design-skill-authoring.md` and the tests that enforce it: the lint `tests/support/design-skill-lint.ts`, run by `tests/design-skill-lint.test.ts`, and the generation test `tests/design-skills.test.ts`. Both read the list of modules in `tests/support/design-skills.ts`, and a later skill module registers there instead of writing a generation test of its own. What the lint requires of this module is restated at the start of Plan of Work.

Three rules from the MasterPlan bind every design skill. Skill names are fixed and never configurable, so skills can name one another. A design skill links to a shared protocol file with the relative path `../design/<FILE>.md`, which is the one permitted link that leaves a skill directory; every other relative link stays inside the skill's own directory, and a sibling skill is named in backticks instead of linked. Skill text is never templated with project values: a skill discovers the project's paths, prefix and commands from the project's files.

The other design skills are named `design-motion`, `design-brief`, `design-explore` and `design-system`. They come from other child plans and may or may not be installed in a given project. A skill that hands a domain to one of them must check that its directory exists beside its own and say `Not reviewed` when it does not.

The projects these skills run in share a stack. React Aria Components, written RAC below, is Adobe's accessible unstyled component library; shadcn/ui is a set of copyable components, and its React Aria base wraps RAC. Design tokens are named design values. In a project that follows the parent plan, token sources are JSON files in `tokens/`, the token build writes `packages/tokens/generated/tokens.css` and a reference `packages/tokens/generated/TOKENS.md`, color roles are CSS custom properties with shadcn's names such as `--primary`, and raw palette steps are custom properties named `--<prefix>-<ramp>-<step>` that only the token package may reference. Components live one per file in `packages/ui/src/components/`, and only that package imports `react-aria-components`. `@shadcn/lint` is an Oxlint plugin that rejects raw colors, arbitrary values, inline styles, unknown classes, dynamic class names and restyling of design-system components; it runs inside `bun run lint`, and tests that scan stylesheets run inside `bun run test`. `just check` runs the whole gate. Each component has an examples file at `packages/ui/src/examples/<component>.examples.tsx` that exports its states by name. Another child plan defines the shape of that file, the one the MasterPlan calls EP-7, `mori://shinzui/seihou-modules/plans/18-add-a-ui-package-module-for-react-aria-components-on-the-shadcn-aria-base`, so this plan only appends to an examples file and never defines it. What this plan relies on from that shape is small. A state is a named export with a PascalCase name. A state of hostile content has the kind `stress` and a name that begins with `Stress`. A managed test in the package renders every state, so a state must render without throwing. A seed, `packages/ui/src/examples/pending.json`, lists the components that have no examples yet and may only shrink, and in a project that consumes a design system `packages/ui/src/examples/vendored.json` lists the component files that came from that system's registry, which need no examples of their own. Two hosts render the examples: the gallery, which is the application in `apps/docs`, and the development route `/dev/design` in an application. Both wrap each component's states in an element that carries `data-component="<component>"`, and both render one component alone when the address carries `?component=<component>`. `DESIGN.md` at the project root has a section titled "Where it lives", a list of seven fixed labels, each followed by a path: Token sources, Token reference, Token stylesheet, Components, Component examples, Global stylesheet and Lint policy. It is how a skill finds those paths. It has no entry for a preview host or for a command, because a host is found by looking and the commands are the fixed script names. A review snapshot is a Markdown file at `docs/design/reviews/<date>-<slug>.md` that records a review's findings. A surface is one screen or page, and it has a kind: operate for a task screen, read for a page someone reads, persuade for a page that asks for a decision.

Playwright is the browser test runner the user's applications already use. In `mori://shinzui/en-ui` and `mori://shinzui/hanmoto-ui` it is a development dependency of `apps/web` (`@playwright/test` 1.66.1 in the former), configured in `apps/web/playwright.config.ts`, with specs under `apps/web/tests/e2e/`, and started with `bunx playwright test`. Those packages declare `"type": "module"`, and their specs import helpers with extensionless relative paths. Generated projects exclude `agents/` from linting and formatting, as `.oxlintrc.json` and `.oxfmtrc.json` in `mori://shinzui/kasane` do, but a project may type-check every TypeScript file under its root.

Four terms are used in a particular sense. The blast radius of a change is the set of files outside the diff that the review also reads because they use what changed. A removed signal is a line the diff deleted that used to carry accessibility, token or internationalization meaning, such as an `aria-label`. A container-query crossing is a viewport width at which an element that establishes a CSS container changes size across a threshold named in an `@container` rule. A layout shift is visible content moving without the user causing it, as reported by the browser's Layout Instability interface.

The ADR corpus in `docs/adr/` holds one record, [ADR 1](../adr/1-keep-safety-critical-blueprints-self-contained.md), about keeping safety-critical blueprint prompts self-contained. It does not govern this module, which is deterministic and ships no blueprint. No cross-repository ADR applies. EP-1 records the rule about shared protocol files as `docs/adr/2-share-design-skill-protocol-files-through-the-design-skill.md`, or under the next free number if 2 was taken; read it before starting.

When the MasterPlan was written, the working tree of this repository held uncommitted edits by the user in `README.md`, `seihou-registry.dhall`, `mori.dhall`, `okf-docs/` and the `exec-plan` and `master-plan` modules, plus an untracked `tests/discipline.test.ts`. They belong to an unrelated release. Milestone 6 edits three of those files. Check `git status --short` before the first commit; if those edits are still uncommitted, stage only the hunks that belong to this plan with the staging procedure in Concrete Steps, which uses no interactive command, and leave the rest untouched.

Three reference skill collections informed the substance below. Everything needed is restated here in this plan's own words, and the skills must be written fresh, never copied. For optional further reading only: `/Users/shinzui/Keikaku/hub/agents/ui-skills/jakubkrehel/skills/` (`https://github.com/jakubkrehel/skills`, MIT), directories `better-interface`, `interface-review`, `viewport-audit`, `break` and `state-machine`; `/Users/shinzui/Keikaku/hub/agents/ui-skills/emilkowalkski/skills/` (`https://github.com/emilkowalski/skills`, MIT), directories `break-ui`, `fix-layout-shift` and `improve-animations`; and `/Users/shinzui/Keikaku/hub/agents/ui-skills/impeccable/skill/reference/` (`https://github.com/pbakaus/impeccable`, Apache-2.0), files `critique.md`, `audit.md` and `polish.md`. Do not copy sentences, persona profiles or scoring tables from them.


## Plan of Work

The module is named `design-review` and lives at `modules/design-review/`. Its sources are in `modules/design-review/files/design-review/` and `modules/design-review/files/design-stress/`, one directory per skill, and every file is written with the `copy` strategy because nothing is templated. Each skill's `SKILL.md` holds the decision logic and says when to load each reference file; reference files hold the detail and are never restated in the entry file.

The lint from EP-1 fixes the form of every design skill module, so these files conform from the first milestone. Both skills are procedure skills. A procedure skill's `SKILL.md` has a section headed `What this changes`, which says whether the skill only reads, writes files or commits; the sections `What counts as a finding`, `Before you finish` and `Reporting` are required of a domain skill and not of these two. Each `SKILL.md` has exactly one first-level heading, opens with two sentences on what the skill does and when to use it, and introduces each reference file with a sentence that begins "Read" and gives the condition for loading it. The frontmatter keys are a subset of `name`, `description`, `argument-hint`, `user-invocable` and `disable-model-invocation`, and a description is one line of 60 to 400 characters. Markdown files have byte budgets: 6,000 for each `SKILL.md`, 9,000 for each reference file, and 48,000 for the Markdown of one skill directory. `ATTRIBUTION.md` and the three support files that are not Markdown, `stress.ts`, `measure.js` and `stress.spec.ts.template`, are outside the budgets and the section rules, because the first is not loaded to do work and the others are run, not read. Every file in a skill directory, the support files included, must be reachable by relative Markdown links that start at that skill's `SKILL.md`. Every code fence has a language. No file contains `/Users/`, `TODO`, `TBD` or `FIXME`, names a reference collection or its author outside `ATTRIBUTION.md`, or names a product of this workspace, though a `mori://` URI may name a project. The strings `4.5:1`, `3:1` and `24 by 24` are reserved for `design-a11y`, which owns those thresholds, so neither skill writes them. When a file will not fit its budget, move detail from `SKILL.md` into the reference file that owns the topic, and never drop a rule to fit.


### Milestone 1: A module that generates two linked skills

Scope: the module skeleton, its registration with the shared tests, and a content test. At the end, `seihou run design-review` in an empty project produces `agents/skills/design-review/` and `agents/skills/design-stress/`, each linked from the three harness directories, beside the three skills of `design-skills`.

Start by confirming the prerequisite. EP-1 must be Complete in the MasterPlan's registry and `modules/design-skills/` must exist. Then read the authoring guide, `docs/guides/design-skill-authoring.md`, and the lint, `tests/support/design-skill-lint.ts`, before writing any skill file. Where the guide sets a rule this plan does not mention, follow the guide. Where the guide contradicts this plan, record the difference in the MasterPlan's Surprises & Discoveries and then follow the guide, because EP-1 owns it. If EP-1 is not Complete, this plan cannot start; say so in the MasterPlan's Progress and work on another child.

Create `modules/design-review/module.dhall` as shown in Interfaces and Dependencies, with a placeholder for every source it names so that generation works from the first commit. A placeholder `SKILL.md` has its final frontmatter, including a real description of 60 to 400 characters, one first-level heading, and a link to every other file in its directory. Write `modules/design-review/files/design-review/ATTRIBUTION.md` in full now, and make the last line of the `design-review` placeholder a link to it. A module ships one attribution file, in its first skill directory, linked from the last line of that skill's `SKILL.md`, and the lint requires it to carry the three upstream addresses and the license names MIT and Apache-2.0. It names the three reference collections with their addresses, their licenses and the commits read, which were `46f3c57`, `3ee2f06` and `98b3a9d` in the order Context and Orientation lists the collections, and states that the skills were written independently. Create `modules/design-review/README.md` in the form of `modules/technical-docs/README.md`: what the module generates, the two skills in one line each, the install commands, and a link to the generated reference page.

Register the module by appending one entry to `designSkillModules` in `tests/support/design-skills.ts`, as shown in Interfaces and Dependencies: the module, the two modules it requires, the attribution path, and both skills with the kind `procedure` and, for now, `draft: true`. The draft flag limits the lint to structure and frontmatter while the bodies are placeholders. Change nothing else in that file, because this module owns no value in its `ownedValues` table. Write no generation test. `tests/design-skills.test.ts` from EP-1 generates every registered module into an isolated project and proves that the generated file set equals the sources byte for byte, that each skill has its three links, that every relative link resolves in the generated project, and that a second run changes nothing. Its link assertion is the producer and consumer check between this plan and EP-1: it fails if this plan links to a `../design/<FILE>.md` that `design-skills` did not generate.

Create `tests/design-review.content.test.ts` for what the shared tests cannot know. It reads the sources under `modules/design-review/files/` and needs no Seihou binary. In this milestone it asserts one thing: each of the two skill directories holds exactly the files named for it in Interfaces and Dependencies, so that a missing script is caught without generating anything. Milestones 2, 3 and 4 each add an assertion to it.

Run the content test before creating the module to see it fail, then after. Acceptance: `seihou validate-module modules/design-review --lint` reports the module valid with no warning lines, and `tests/design-review.content.test.ts`, `tests/design-skill-lint.test.ts` and `tests/design-skills.test.ts` all pass with the module registered.


### Milestone 2: The design-review skill

Scope: the real content of `modules/design-review/files/design-review/`. At the end the skill directory holds `SKILL.md`, `SCOPE.md`, `SIGNALS.md`, `CONFORMANCE.md`, `CRITIQUE.md` and `SNAPSHOT.md`, beside the `ATTRIBUTION.md` written in Milestone 1.

`SKILL.md` has the frontmatter name `design-review` and a description of one or two plain sentences on one line, 60 to 400 characters long: it reviews an interface or a change to one for accessibility, conformance to the design system, craft and motion, and reports findings with evidence and a verdict; it can also score usability. The body opens with two sentences on what the skill does and when to use it. A calibration section follows, titled with its point, "Evidence, not taste". It says that a finding needs a file and line and a failure someone can observe, that a different preference is not a finding, and that "nothing to report" is a valid result for an area. The last line of the file links to `ATTRIBUTION.md`.

Next comes the section headed `What this changes`, which the lint requires of a procedure skill. It holds the mode table and the read-only rule. There are three modes. Change mode reviews a diff and is selected by the words `working`, `staged`, `branch`, `pr <number>`, a Git ref, or a range; it loads `SCOPE.md` and `SIGNALS.md`. Surface mode reviews a route, a component or a directory at its current state and is selected by a path or a route; it skips diff handling. Critique mode is selected by the word `critique` followed by a target and loads `CRITIQUE.md`. The table has a column for what each mode may write: change mode writes nothing unless the user adds the word `save`; surface and critique modes write one snapshot file. State the read-only rule beside it in plain words: the skill never edits, stages, commits, stashes, checks out or resets anything. Its only permitted writes are a snapshot under `docs/design/reviews/` and, for a pull request, a fetched ref under `refs/remotes/pr/`.

Then the procedure, which is the same for change and surface modes. Resolve the scope. Read the project context in the order `../design/CONTEXT.md` gives, and read `DESIGN.md`'s "Where it lives" section to find the token package, the component package and the lint policy. Review the nine areas that `../design/REPORT.md` fixes, in its order, which puts foundational failures before polish, so that a missing accessible name is never hidden behind a comment on letter spacing. Accessibility comes first and is owned by `design-a11y`. Tokens and components come second and third, and this skill reviews them against the project's token and component contract with `CONFORMANCE.md`. Layout, writing, typography, color and surfaces follow, all owned by `design-craft`, which treats icons under surfaces. Motion is last and is owned by `design-motion`. The review has no area of its own and none named conformance. For an area owned by another skill, load that skill's `SKILL.md` and use its principles and its closing checks. If the owning skill is not installed, mark the area `Not reviewed` and do not reconstruct its rules from memory. Before reporting movement that ignores the reduced-motion preference, read the project's managed `base.css`, which already limits transitions and removes the travel of the stock enter and exit utilities under that preference. Verify what can be verified by running something, and separate the rest as `Not verified`. Consolidate, then report.

The evidence rules are stated once in `SKILL.md`. Every finding cites a path and a line. One root cause is one finding however many places show it; list the other places under it. Severity comes from `../design/REPORT.md` and nowhere else, and so do the finding table, the Area values and the number of findings a report shows, which is every high finding and a capped count of the others. `SKILL.md` links to those rules and does not restate them. A proposed fix takes the earliest step that works on the fix ladder, which `../design/REPORT.md` also defines and this file only links to. A proposed fix must work as written, because people paste it.

The verdict uses the two words and the rule from `REPORT.md`: Block when the scope reviewed has at least one high finding, and Approve otherwise. In change mode a high finding that the change neither introduced nor made worse is listed as already present and does not block; in surface mode every high finding blocks.

`REPORT.md` gives a report six parts, and this skill adds one of its own before the verdict, so a review has these parts in this order. The first is the scope, with the resolved target, the base and head, the files in scope and the files excluded. The second is a coverage table with nine rows, one per area in the fixed order, each giving the evidence inspected and marking the area reviewed or `Not reviewed`. The third is the findings. The fourth, in change mode, is the findings already present, of which this skill shows at most three and counts the rest. The fifth is verification, which labels each claim as seen in a render, proven by a command, read from code, or `Not verified`. The sixth, when a snapshot of the same target exists, is the status of its findings, which is this skill's own part. The last is the verdict. The body ends, above the attribution link, with a section headed `Before you finish`, a table with the header `Search for` and `Then check`, whose left cells are code spans to search the draft report for, such as a finding with no line number, an area row with no evidence, or the phrase "looks good".

`SCOPE.md` holds scope resolution for change mode. `working` is staged and unstaged changes to tracked files plus untracked files that are not ignored. `staged` is the index against `HEAD`. `branch` is the range from the merge base of `HEAD` and the default branch to `HEAD`, plus uncommitted work, and the report says that uncommitted work was included. `pr <number>` reads the pull request with `gh pr view <number> --json baseRefName,headRefOid,title,body`, fetches its head into `refs/remotes/pr/<number>`, diffs from the merge base of the pull request's own base branch, and reads file contents with `git show <commit>:<path>`; when `gh` is missing or not signed in, the skill says so and asks for a ref. A ref or a range is taken as given, and the user's choice of two or three dots is honored. With no target, apply the order in the Decision Log: the dirty working tree, then `@{upstream}..HEAD` when the branch is ahead of its upstream, then the merge-base range when the branch is not the default branch, then a question. Never use the last commit as a fallback. When the repository is in a detached, shallow or mid-rebase state that prevents finding a base, state the condition and ask for an explicit range instead of repairing it.

The same file holds the exclusions and the blast radius. Excluded from review, and listed in the scope part, are lockfiles, binary files, test snapshots, and generated files such as anything under `packages/tokens/generated/`, a generated route tree, and `okf-docs/`. A generated token file that changed without a change to a file under `tokens/` is itself a finding in the tokens area. The blast radius is one step outward: for each changed module, the files that import it. A second step is taken only when the changed file is a token source, a global stylesheet, or a file in the component package, because those reach every screen. At most five consumers are read. They are chosen in this order: route and entry files first, then the files that import the most changed modules, then the nearest by path. The report states how many consumers were not read.

Each finding in change mode carries one of three statuses. Introduced means the change added the defect on a new line. Regression means a line the change removed or altered made something that worked stop working. Already present, the words `REPORT.md` uses, means the defect is present at the base; confirm it with `git blame` or by reading the base version, never by assumption. Finally, compare the change with its stated intent in the commit or pull request text and look for the incomplete change: a new variant that lacks some states, a new string with no entry in the message catalog, a new component with no examples file.

`SIGNALS.md` is a table of what to search for on the removed side of the diff and which skill owns each family. The families are accessible names and descriptions (`aria-label`, `aria-labelledby`, `aria-describedby`, `alt`, a RAC `Label`, a `Text` with a description slot, `FieldError`); semantics (a native element or RAC component replaced by a `div` or `span`, a removed `role`, `onPress` replaced by `onClick` on a non-button); focus (`focus-visible`, `outline`, `ring` classes, `tabIndex`, `autoFocus`); user preferences (`prefers-reduced-motion`, `motion-safe`, `motion-reduce`, `prefers-contrast`, `forced-colors`); direction and language (logical-property utilities such as `ms-`, `pe-` and `start-`, the attributes `lang` and `dir`); text rendering (`text-wrap`, `tabular-nums`, `truncate` and line clamps); tokens (a role utility such as `bg-primary` replaced by a literal or an arbitrary value, a removed custom property); strings (a deleted message-catalog entry, a string moved from the catalog into markup); and design-system structure (a deleted examples file, an edited lint contract, an added lint-disable comment for a `shadcn/` rule, which is found on the added side). The file gives one ready pipeline that prints removed lines matching the families, and it states the rule that governs its use: a signal is a lead, not a finding. Each lead is checked against the new code for an equivalent replacement before it becomes a finding, and a short list of equivalent replacements is included, for example a visible `Label` replacing an `aria-label`.

`CONFORMANCE.md` holds what this skill checks in the tokens and components areas: whether the work follows the project's token and component contract. Its findings take the Area `tokens` or `components`, and it names no area of its own. It opens by saying how to find the contract through `DESIGN.md`. In a project with no token package and no lint policy the contract cannot be read, so the two areas are reviewed only by a plain search for color literals, arbitrary values and inline styles, the coverage rows say so, and every check that needs the contract is listed as `Not verified` with the reason.

The checks that span both areas come first. The lint gate is clean on the files in scope, by running `bun run lint`; when it cannot be run, that is `Not verified`, and a rejection is reported under the area its rule belongs to. No new lint-disable comment for a `shadcn/` rule lacks a written reason beside it.

The tokens checks are these. Application code contains no color literal, arbitrary value or inline style, and stylesheets outside the token package contain no color literal; the scanning tests in `bun run test` cover the stylesheets. No file outside the token package references a palette custom property. A scheme-specific value or a `dark:` utility in application code is a lead, because roles should carry the scheme. A token change edited the sources and not the generated files, the generated files are current, every new role has a pairing, and the contrast gate passes. The review proves those with `bun run tokens:build --check`, which compares and writes nothing, and `bun run tokens:report`, which prints every pairing with its required and its measured ratio. It never runs the plain build, which writes files. A project that consumes a design system has no `tokens/` directory, and there these token-source checks do not apply.

The components checks are these. No file outside `packages/ui` imports `react-aria-components`; the lint policy carries that rule, so the gate reports it. A design-system component is not restyled beyond layout classes at its use site, and application code holds no forked copy of one. A new or changed component has an examples file that covers each variant and each state. A name added to `packages/ui/src/examples/pending.json` is a finding, because that list is for components that predate the examples and is meant only to shrink. In a project that consumes a design system, a component file named in `packages/ui/src/examples/vendored.json` came from the system's registry: it needs no examples file, and it was not edited locally; the vendor record under `vendor/` names the origin. The review does not look for a registry item, because items are derived from the component files when the registry is built and `registry.json` is not committed.

A failure in either area that the gate would reject is high, by the escalation trigger in `../design/REPORT.md` for a change that fails `just check`. The file links to that trigger and does not restate the scale.

`CRITIQUE.md` holds critique mode, and all of its wording must be written fresh for this module. The mode has an ordering rule: do the walkthrough and the scoring before reading any lint or conformance result, so that mechanical findings do not anchor the judgment. It has three instruments.

The first is a score from 0 to 4 on each of the ten general usability heuristics published by Jakob Nielsen: visibility of system status; match between the system and the real world; user control and freedom; consistency and standards; error prevention; recognition rather than recall; flexibility and efficiency of use; aesthetic and minimalist design; helping users recognize, diagnose and recover from errors; and help and documentation. Write one question per heuristic in this stack's terms. For the first, for example: after every action, does the screen show within a moment that it was received, and does a pending RAC button keep its label? The anchors are the same for every heuristic: 0 means the heuristic fails in a way that stops the main task; 1 means it fails in several places a user will meet; 2 means it holds with friction a user will notice; 3 means it holds with small gaps; 4 means no gap was found and the evidence inspected is named. Every score below 4 names the findings that would earn the next point. On a read or persuade surface a heuristic that does not apply is marked not applicable and the total is taken out of the applicable maximum. The result is a share of that maximum with a word: strong at 85 percent or more, sound at 65, uneven at 45, and weak below; any high finding caps the word at uneven.

The second is a cognitive-load checklist of eight yes-or-no items: one action is visually dominant in each view; no decision point shows more than about five choices without grouping; related controls are grouped and groups are separated; nothing must be remembered from an earlier screen; rare and advanced options appear on demand; the same action has the same name and place everywhere; fields have a default or an example where one exists; and feedback appears where the user is already looking. Zero or one failure is low load, two or three is moderate, four or more is heavy.

The third is a walk of one named task as two or three personas, chosen by surface kind, plus any user described in the project's `PRODUCT.md`. Write six personas of two or three sentences each, with the stall signals to watch for: someone who does the core task many times a day from the keyboard and expects focus order and shortcuts to carry it; someone seeing the screen for the first time who must grasp what it is for within a few seconds; someone using a screen reader, for whom names, landmarks and announcements are the interface; someone returning after an interruption who needs to see where they were; someone holding a phone in one hand on a slow connection; and someone careless with input who pastes too much, submits twice and goes back. A persona walk yields findings, not a score.

The critique report gives findings in plain words first and the scores after, and it is saved as a snapshot with a one-line trend against the previous snapshot of the same target.

`SNAPSHOT.md` defines the one file a review may write. The path and name are `docs/design/reviews/<date>-<slug>.md`, with the date as year, month and day and the slug naming the target, as `../design/CONTEXT.md` states. `REPORT.md` defines the parts of the report inside it, and this file owns the rest of the layout. The file has a short frontmatter block with the date, the mode, the target, the verdict and, for a critique, the total; then the report. Each finding has an identifier unique within the file, `F1`, `F2` and so on. When a snapshot for the same slug already exists, the new report opens its earlier-findings part with each earlier identifier and one status: fixed, still present, changed, accepted, or not checked. A finding the user decides to live with is recorded as accepted with the reason and who decided, is carried forward in later snapshots, and is not raised again.

Acceptance for this milestone: the `draft` flag is removed from `design-review` in `tests/support/design-skills.ts`, and the lint and the generation test from EP-1 pass with the real content, which proves the budgets, the `What this changes` section and that every file is reachable from `SKILL.md`. The content test gains one assertion and passes: `SKILL.md` names the nine areas in the fixed order. No file defines a severity scale, an area or a fix ladder of its own.


### Milestone 3: The design-stress knowledge files and the sweep helper

Scope: `SKILL.md`, `SCENARIOS.md`, `STATES.md`, `VIEWPORT.md` and `SHIFT.md` in `modules/design-review/files/design-stress/`, the helper `stress.ts` beside them, and `tests/design-stress.test.ts`.

`SKILL.md` has the frontmatter name `design-stress` and a one-line description of 60 to 400 characters saying that it stress-tests one component or route with hostile content, every reachable state, a measured viewport sweep and layout-shift measurement, and leaves examples and a regression test behind. Its section `What this changes` says that the skill adds examples to an examples file and one spec file to the project's tests, edits a component only when asked to fix, and never commits. It also tells the agent to read `../design/FLOOR.md` before its first edit of interface code in a session, because the skill can be invoked directly without passing through `design`. Its calibration section is titled "Measured, not estimated": a width is failing when a measurement says so, a scenario is a finding only when its data is plausible for the product, and a result the skill could not measure is reported as `Not verified`. The scope rule is one component or one route per run. The hard rules are these: change the data, never the component, while testing; look once at every scenario before proposing anything; fix nothing unless asked; and when asked to fix, repair without redesigning.

The procedure has five steps. First, find how the target is rendered in isolation. A route is rendered at its own address. A component has its examples file and a preview host, and the skill looks for a host in this order: the gallery, which is the application in `apps/docs`, and then the development route `/dev/design` in an application under `apps/`, found by searching the route files for that path. Both hosts wrap each component's states in an element that carries `data-component="<component>"` and render one component alone at `?component=<component>`, so the target of a component run is that address on the host found, and the wrapper tells a reader of a screenshot which component it shows. `DESIGN.md` names no host, so the skill never looks there for one. Second, choose scenarios from `SCENARIOS.md` and states from `STATES.md`, keeping only those whose cue is present in the code, and add them as named exports to `packages/ui/src/examples/<component>.examples.tsx`, following the shape that file already has. A name is PascalCase. A state of hostile content begins with `Stress`, as in `StressLongLabel` or `StressNoItems`, and has the kind `stress`; a state from `STATES.md` that is an ordinary state of the component, such as `Disabled`, takes its plain name and the default kind. The package's managed test renders every state, so a scenario that stands for a failed request supplies the failure as data and never throws. When the project has no examples directory, put them in a file named `<component>.examples.tsx` beside the component, in the same shape without the package's type import, and say so in the report. For a route, the scenarios are data fixtures supplied at the data boundary, in a module beside the route's tests. Third, check for a browser as `VIEWPORT.md` describes and either run the sweep or switch to static mode. Fourth, measure layout shift as `SHIFT.md` describes. Fifth, report in the finding format of `../design/REPORT.md`, with the scenario or the width in place of a line number where no line applies, one of that file's nine areas for each finding, which is usually layout, the skill that owns the broken rule named for each finding, and a short list of the axes exercised and the axes skipped with the reason. The spec written in the third step stays in the repository as the regression test.

`SCENARIOS.md` is the catalog of hostile content, written fresh. Its rule is that every value must be plausible for the product or backed by its schema, never random. Its axes are text length (empty, one character, typical, three times typical, and one unbroken token of sixty characters such as an address, a link or an identifier); script and direction (right-to-left text, mixed direction, text without spaces, combining marks, and emoji made of several code points); translation growth (forty percent longer, and one long compound word); numbers (zero, negative, one digit more than the design assumed, a large value with separators, and a missing value); quantity (none, one, a page plus one, and a thousand); time (now, the distant past, the future, and a moment that falls on another day in another time zone); media (a missing image, an extreme aspect ratio, and a slow one); the container (the narrowest supported, squeezed by a sibling, and very wide); and the environment (200 percent zoom, the dark scheme, reduced motion, forced colors and a coarse pointer), which the skill names for the user to switch on when it cannot. The file then gives the failure signatures and their repairs in the stack's terms, such as a text child that needs `min-w-0`, a grid track that needs `minmax(0, 1fr)`, an avatar that needs `shrink-0`, and `overflow-wrap: anywhere` in place of breaking every word. It ends with the decision for each text field: an identifier wraps; secondary metadata may be cut at the end only where the whole value can still be reached; names that differ at their ends are cut in the middle; a preview is clamped to a number of lines; and a number, an amount or a date is never cut.

`STATES.md` describes the state matrix. Only states the code can reach are listed, in four groups: interaction states, which RAC exposes as data attributes such as `data-hovered`, `data-pressed`, `data-focus-visible`, `data-disabled`, `data-selected`, `data-invalid`, `data-pending` and `data-open`; data states, namely loading, empty, one item, many items, partial and error; states that depend on the account or permission; and variants behind a flag. Each state becomes a named example. A loading state must hold still so that it can be looked at, and fixtures enter at the data boundary without editing the component.

`VIEWPORT.md` describes the sweep. It links to `stress.ts`, `measure.js` and `stress.spec.ts.template` with relative Markdown links where it first names each, which is also what makes the three support files reachable for the lint. To check for a browser, look for a `playwright.config` file in the directory of the application that hosts the target, then under `apps/` and the root, and for `@playwright/test` in the nearest `package.json`. A configuration serves the application whose directory holds it. If both exist and the configuration serves the host, copy `stress.spec.ts.template` from the skill directory to `design-stress/<slug>.spec.ts` inside the Playwright test directory, rewrite its one relative import to point at `stress` in the skill directory, set its list of targets, and run it with the project's own command from the directory that holds the configuration. When the configuration serves an application other than the host found, use the next host in the order above; the skill never starts a development server of its own. If no configuration serves a host, if either prerequisite is missing, or if the run fails because the browser cannot start, install nothing and use static mode: read the code for the arithmetic causes of overflow, namely a fixed width larger than 320 pixels less the page padding, `100vw`, a text child without a minimum width of zero, and a non-wrapping label on content that grows. In static mode fix only what arithmetic proves, report everything else as a lead marked `Not verified`, never say that a sweep ran, and name the missing prerequisite. The file lists what to look at in the screenshots, because a passing sweep never replaces looking: content clipped with no way to reach it, overlapping text, a control that cannot be reached, a single orphaned item on a row, and fixed chrome that covers a third of a landscape phone.

The same file lists the banned fixes with the reason for each: hiding horizontal overflow on the page or a layout root, which hides the symptom; hiding content at a width; shrinking text; adding a breakpoint for one device; blocking zoom; using `100vw`, which includes the scrollbar; and forcing a rule with `!important`. Each reason is listed under the rule name that `bannedFixes` returns for it, so a match can be traced to its reason: `hide-overflow`, `hide-content`, `shrink-text`, `device-breakpoint`, `block-zoom`, `viewport-width-unit` and `important`. After any fix, the agent pipes the diff of the fix through `bannedFixes` and either reverts or justifies each match in the report. The file gives the command, run from the project root, which prints the matches as JSON and an empty list when there are none:

```bash
git diff | bun -e 'import { bannedFixes } from "./agents/skills/design-stress/stress.ts"; console.log(JSON.stringify(bannedFixes(await Bun.stdin.text()), null, 2))'
```

That form was run on 2026-12-30 with Bun 1.4.4 against a stand-in for `stress.ts` and printed the expected match. A project that passes its own breakpoints adds them as the second argument, `{ breakpoints: [640, 768] }`.

`SHIFT.md` describes layout-shift measurement. The principle is to reserve the final size before the content arrives and never to hide, fade or delay content to mask a shift. Movement that follows the user's own action is expected, though a result that lands late after a click is still a shift. The Layout Instability interface exists only in Chromium and misses movement done with transforms, so the skill measures in Chromium and still looks. The file gives the cause catalog with the repair for each: a late web font without a metric-matched fallback; an image or embed with no reserved size; content inserted above existing content, including a validation message with no reserved line; a skeleton sized differently from the content; a scrollbar appearing without a stable gutter; a client-only render that first returns nothing; a hover style that changes the box size; a label whose width changes with its text; and a refetch that clears the content before replacing it.

`stress.ts` is the helper the spec imports. Its interface is in Interfaces and Dependencies, and its behavior is as follows. `parseWidthConditions` reads the text of a media or container condition and returns the pixel thresholds of its width tests. It understands `min-width`, `max-width`, `min-inline-size`, `max-inline-size` and the range forms such as `width >= 48rem` and `40rem <= width`, converts `rem` and `em` at the root font size it is given, 16 by default, rounds to whole pixels, and ignores height and every other feature. `planWidths` returns the sorted, de-duplicated list of widths to measure: a grid from 320 to 1920 in steps of 40; the two fixed widths 390 and 1440; and, for each breakpoint strictly between the bounds, the breakpoint itself, one pixel less and one pixel more, so that both sides of either kind of boundary are measured. `findCrossings` takes the container sizes measured at each planned width and the container thresholds. For each pair of neighboring measured widths at which a container's inline size lies on opposite sides of a threshold, one below it and the other at or above it, it bisects whole-pixel viewport widths, by calling a probe that resizes and measures, until the two sides are one pixel apart. It returns three widths for that crossing, as `planWidths` does for a breakpoint: the last width at which the size is below the threshold, the first at which the size reaches it, and the first at which the size exceeds it, found by stepping forward one pixel at a time from the second for at most eight steps. A condition written as a minimum changes between the first two, and one written as a maximum changes between the last two, so both are measured although the parsed thresholds do not record which form they came from. A threshold from an unnamed container rule is tested against every container on the page, and one from a named rule against containers with that name. At most twenty containers and twenty thresholds are considered and at most 120 probes are made; reaching a cap adds a note to the report.

`sweep` ties these together. It evaluates the measurement script source it was given, unless the page already has it; asks the page to settle; collects the stylesheet conditions once; measures every planned width at a height of 800; finds and measures the crossings; measures one landscape phone viewport, 844 by 390; restores the original viewport; and returns a report. A width fails for overflow when the page can scroll sideways by more than one pixel. A width fails for clipping when a text element is cut by hidden overflow with no ellipsis; a cut with an ellipsis is listed as a lead named truncated, because whether the whole value can be reached is a judgment. Neighboring failing widths in the measured order that share a kind and a first offender are merged into one run with its first and last width, its worst width and the worst amount. `renderReport` turns a report into a few plain lines, one per run. `recordShifts` starts the buffered shift observer, runs an optional action, waits three seconds by default, and returns the entries, their sum excluding entries that follow recent input, and whether that sum exceeds a budget of 0.01 by default. `bannedFixes` reads a unified diff and returns, for added lines only, each match of the banned patterns with its file and line: an overflow property or utility set to hidden or clip, a display of none or a `hidden` utility with or without a variant, an added font-size declaration or arbitrary text-size utility, a width media query or arbitrary breakpoint variant whose value is not among the breakpoints passed in, `user-scalable=no` or a maximum scale of 1, `100vw`, and `!important`.

Write `stress.ts` in the workspace's formatting style, with no semicolons, double quotes and lines up to 100 columns, and so that it compiles under strict TypeScript with unused locals, unused parameters, unchecked indexed access and verbatim module syntax all enforced. Those are the compiler settings the component package of a generated project uses, and the claim is tested: the `tsc` command in Concrete Steps compiles the file alone under those flags and must print nothing. The file must also pass the lint's hygiene check, as `measure.js` and the template must, so none of the three contains `TODO`, `TBD`, `FIXME` or an absolute home path.

`tests/design-stress.test.ts` imports `modules/design-review/files/design-stress/stress.ts` directly and needs no Seihou binary and no browser. It tests the parser against condition strings in every supported form. It tests the width plan for the grid, the two fixed widths and the three widths around a breakpoint. It tests the whole sweep with a fake page: an object that remembers the viewport width and answers evaluated expressions from a model function. The model has a media breakpoint at 768, a container whose inline size is the viewport width less 200 with a threshold at 500, and overflow of 710 less the width for widths from 700 to 709. The test asserts that 767, 768 and 769 were measured, that 699, 700 and 701 were found as a crossing, that the report has exactly one overflow run, from 700 to 701, whose worst width is 700 and whose worst amount is 10, and that the viewport was restored. That model is chosen because neither the grid, whose neighbors are 680 and 720, nor the media breakpoints can find the defect; only the crossing search can. A second model, in which the container is half the viewport wide, asserts that the third width of a crossing is the first at which the size exceeds the threshold and not simply one pixel past the second. It also tests `bannedFixes` against a small diff with one match per pattern and one removed line that must not match, and `recordShifts` with canned entries on both sides of the budget.

Acceptance: the `draft` flag is removed from `design-stress` in `tests/support/design-skills.ts`; `bun test tests/design-stress.test.ts` passes; the `tsc` command in Concrete Steps exits with status 0 and prints nothing; the content test gains one assertion and passes, that `VIEWPORT.md` names each of the seven rule names in the `BannedFix` type; and the lint and the generation test still pass. The lint passes while `measure.js` and the template are still placeholders, because it asks of a support file only that it is reachable and passes the hygiene check.


### Milestone 4: Browser-side measurement and the spec template

Scope: `measure.js`, `stress.spec.ts.template`, fixture pages, and a test that runs them in a real browser.

`measure.js` is plain JavaScript with no module syntax, so that it can be evaluated in any page. It defines one object, `window.__designStress`, and does nothing else when that object already exists. `settle()` waits for fonts, makes lazy images eager and waits for them, finishes running animations and disables transitions with an injected style, scrolls to the end and back so that deferred content loads, waits two animation frames, and resolves after at most five seconds either way, returning whether it settled. `collectConditions()` walks every readable stylesheet recursively, through layer, supports, scope and nested rules, skipping stylesheets from another origin, and returns the condition text of each media rule and the name and query of each container rule. `measure()` returns the viewport size; the horizontal overflow, which is the scrolling element's scroll width less the root's client width, floored at zero; when that overflow exceeds one pixel, up to ten offenders; up to ten clipped text elements; and each container with its inline size. An offender is a rendered element whose box extends more than one pixel past either side of the viewport, that is not fixed in position, that has no ancestor below the root which clips or scrolls horizontally, and none of whose children is itself an offender, so that the leaf that causes the overflow is reported and not its wrappers. Offenders are sorted by how far they extend, and each has a short selector, its left and right edges and the amount. A clipped text element has a non-empty text node of its own, a scroll width more than one pixel over its client width, and horizontal overflow set to hidden or clip; it is reported with whether it has an ellipsis and whether it has a title. A container is an element whose computed container type is not normal, keyed by its short selector and its name, and its inline size is its client width less its horizontal padding. `startShiftObserver()` observes layout-shift entries with buffering, and `collectShifts()` returns each entry's value, whether it followed recent input, its start time, and its sources as short selectors with their previous and current rectangles.

`stress.spec.ts.template` is a ready Playwright spec. It keeps the `.template` suffix in the skill directory so that the project's type-checker and its test discovery ignore it. It imports the helper with the relative path `./stress`, which is correct in the skill directory and is the one line the agent rewrites after copying. It reads `measure.js` from the skill directory, found through the environment variable `DESIGN_STRESS_DIR` or, by default, relative to the directory Playwright runs in. Its targets, each a name and either a path on the configuration's base address or a full address, come from a list in the file, which is the permanent regression list, or from the environment variable `DESIGN_STRESS_TARGETS` holding the same list as JSON, which serves an exploratory run without an edit. A path may carry a query string, which is how a component is addressed on a preview host, as in `/dev/design?component=button`. For each target it opens the path, runs `sweep`, attaches the report to the test result, writes it as `<name>.json` into the directory named by `DESIGN_STRESS_REPORT_DIR` when that is set, and expects no failing run, printing the rendered report when there is one. A second test per target, skipped outside Chromium, runs `recordShifts` and expects the sum to be within budget.

Create the fixture pages under `tests/fixtures/design-stress/`, each a single self-contained HTML file with no external resource and no body margin. `clean.html` is a fluid layout with no defect. `overflow.html` has one box 600 pixels wide, and a 100-pixel box with hidden overflow and non-wrapping long text. `breakpoint.html` has a media rule at 700 pixels that lays two 360-pixel boxes in one non-wrapping row, which overflows only from 700 to 719 and so falls between the grid widths 680 and 720. `container.html` reproduces the model from Milestone 3 with real CSS: a container as wide as the viewport less 200 pixels and a container rule at 500 pixels that gives its child a minimum width of 710 pixels. `shift.html` holds a block with the identifier `content` and inserts a block with the identifier `late` above it 300 milliseconds after load, and `stable.html` holds the same content and inserts nothing. Two of these were probed while this plan was reviewed, on 2026-12-30 in Chromium 161 through the Playwright of `mori://shinzui/en-ui`: a page built as `container.html` is described had a scroll width of 710 at viewport widths 700 to 709 and no overflow at 699 or 720, and a page built as `shift.html` is described produced one layout-shift entry of about 0.04 whose only source was the `content` block.

`tests/design-stress-browser.test.ts` requires the environment variable `DESIGN_STRESS_PLAYWRIGHT_DIR` to name a directory from which `@playwright/test` resolves and for which Chromium is installed, and throws when it is unset, in the way `tests/technical-docs.test.ts` treats `SEIHOU_TEST_BIN`; this acceptance is not to be skipped. It builds a temporary directory holding a `package.json` with `"type": "module"`, a `node_modules` symbolic link to the one in that directory, copies of `stress.ts` and `measure.js`, the template copied as `fixtures.spec.ts`, and a minimal Playwright configuration with one Chromium project. It runs the `playwright` executable from that `node_modules/.bin` with the targets set to the fixtures as `file:` addresses, the skill directory set to the temporary directory and the report directory set, and it expects the run to exit with a failure, because four fixtures are defective. It then asserts on the report files. `clean` has no run. `overflow` has an overflow run from 320 to a last width below 600, with a worst amount of 280 at 320 and the wide box as first offender, and a clipping run for the small box. `breakpoint` has a run whose first width is exactly 700, which proves the widths around a breakpoint are measured. `container` has a run from 700 to 701, and neither 699 nor 720 fails, which proves the crossing search in a real browser. The shift report for `shift` exceeds the budget and names `#content`, the block that was pushed down, among its sources. It does not name `#late`: the Layout Instability interface reports the nodes that moved, and an inserted node has no earlier position to move from. The report for `stable` does not exceed the budget. If the template's import form does not load under Playwright as written, change the template until it does; the test is the proof of the template.

A directory that satisfies the variable is any application of the user's that has run its browser tests, or a scratch one made as Concrete Steps shows. The scratch installation needs the network once; the test itself uses none.

Acceptance: the browser test passes and its output is recorded in this plan as evidence; the content test gains its last assertion and passes, that `stress.spec.ts.template` has exactly one relative import and it is `./stress`; and the earlier tests still pass.


### Milestone 5: Trials in a fresh project

Scope: evidence that agents following the skills behave as designed. Nothing is added to the module unless a trial exposes a defect in a skill, in which case the skill is corrected and the trial repeated.

Create fixture sources under `tests/fixtures/design-review/trial/`: a `base/` tree and a `change/` tree that overlays it. The base holds a small React screen and two components written for this stack, with one defect already present on a line the change will not touch: an image with no alternative text. The change overlays three seeded defects. It removes the `aria-label` from an icon-only button. It replaces the role utilities `bg-primary text-primary-foreground` with `bg-[#3560A7] text-white`. It removes the focus-ring classes from a control and adds `outline-none`. Neither tree holds a note of these defects: the list of what was planted lives only in this plan.

Every design skill plan runs its trials the same way, and this one follows that mechanism. A trial runs in a fresh project made with `git init` that holds only the generated skills and the trial's fixture. It never runs in a clone of this repository, which holds this plan, the expected results and other skills. Build the trial project as Concrete Steps shows: the base committed, `design-skills` and `design-review` applied and committed, and the change overlaid and left uncommitted. Build a new one for each trial, so that one trial's output is never the next one's input. The session is a non-interactive run of the agent's command-line program started in the trial project. Edits are permitted in the second and third trials, which expect files to be written, and not in the first, which expects none. Where the harness cannot start such a run, use a subagent instead: its prompt names the generated `SKILL.md` to open first, as a path inside the trial project, and otherwise holds only the request, because a subagent does not discover another directory's skills. Each request below begins with a skill's name as a slash command; where a non-interactive run does not accept one, begin the request with the words "Use the `<name>` skill." in its place. Record in this plan which mechanism and which form of request were used.

In the first trial the request is `/design-review working`. It passes when the report names the changed files as the scope; has a coverage table of nine areas; reports the three seeded defects, each with a path and line; gives the missing name and the missing focus indicator the area accessibility and the status regression, and the literal color the area tokens and the status introduced; lists the image without alternative text as already present and not among the findings that decide the verdict; marks motion `Not reviewed` because `design-motion` is not installed; lists the lint gate as `Not verified` because the trial project has none; ends with Block; and leaves `git status --short` exactly as it was before the session. The session's transcript must also show no refused attempt to write a file, since without permission to edit an unchanged tree alone would not prove the skill is read-only.

In the second trial the request is `/design-review critique` followed by the path of the screen. It passes when a snapshot appears under `docs/design/reviews/` with ten scores, a load count and at least two persona walks, and when a second run, after one reported finding has been fixed by hand, lists the earlier identifiers with a status each and shows that one as fixed.

In the third trial the request is `/design-stress` followed by the path of a component. The trial project has no Playwright and no preview host, so the skill must work in static mode. It passes when scenario examples whose names begin with `Stress` and whose kind is `stress` are added in the fallback location beside the component, the report marks the sweep and the shift measurement `Not verified` and names the missing prerequisite, and nothing in the report claims that a browser ran.

Acceptance: all three trials meet their criteria, and a short note of each result is recorded in this plan.


### Milestone 6: Publication

Scope: make the module discoverable. At the end the Seihou registry, the Mori manifest, the repository README, the module README and the generated documentation agree.

Check `git status --short` first and follow the caveat in Context and Orientation. Add the registry entry and the two `mori.dhall` entries shown in Interfaces and Dependencies. Add a row to the Modules table in `README.md` for `design-review` at version `0.1.0` with the description "Agent skills that review interface work with evidence and stress-test components and routes". Regenerate `okf-docs/` and run the publication checks. Then mark this plan's row Complete in the MasterPlan's registry and update its Progress.

Acceptance: `seihou registry validate` reports every version in sync with one more module than before this plan, the regenerated bundle validates, `dhall type --quiet --file mori.dhall` exits with status 0, and the `okf-docs/` diff staged for this plan contains only additions for `design-review` and index or registry entries that mention it.


## Concrete Steps

Run every command from the repository root, `/Users/shinzui/Keikaku/bokuno/agent-seihou`, unless a step changes directory. A Seihou run in an isolated home fetches the Dhall schema the modules import; the generation test from EP-1 avoids that by copying the user's Dhall cache, so it needs network access only when that cache is empty. An agent's shell does not keep a variable from one command invocation to the next, so each block below sets what it needs.

Confirm the prerequisite and the shared files before Milestone 1. The last command lists all five paths when EP-1 is complete:

```bash
git status --short
seihou validate-module modules/design-skills --lint
ls docs/guides/design-skill-authoring.md tests/support/design-skills.ts tests/support/design-skill-lint.ts tests/design-skill-lint.test.ts tests/design-skills.test.ts
```

Validate the module and run the shared tests and the content test after any change to `module.dhall` or to a skill file. Only the generation test needs the Seihou binary:

```bash
seihou validate-module modules/design-review --lint
bun test tests/design-skill-lint.test.ts tests/design-review.content.test.ts
SEIHOU_TEST_BIN="$(command -v seihou)" bun test tests/design-skills.test.ts
```

```text
Module 'design-review' is valid.
```

Run the helper tests, which need nothing but Bun, and compile the helper under the strict settings. The compiler prints nothing and exits with status 0 when the file conforms. This form of the command was checked on 2026-12-30 with the TypeScript 7.0.2 on this workspace's path: it accepted a conforming file and reported an unused parameter, an unused local and an unchecked index in a file that had them.

```bash
bun test tests/design-stress.test.ts
tsc --noEmit --strict --noUnusedLocals --noUnusedParameters --noUncheckedIndexedAccess --verbatimModuleSyntax --module esnext --target es2022 modules/design-review/files/design-stress/stress.ts
```

For the browser test, use the Playwright that the sibling application already has. The first command of this block fails, and so stops the block, when that installation is missing:

```bash
pw=/Users/shinzui/Keikaku/bokuno/en-ui/apps/web && \
ls -d "$pw/node_modules/@playwright/test" && \
DESIGN_STRESS_PLAYWRIGHT_DIR="$pw" bun test tests/design-stress-browser.test.ts
```

If it is missing, make a scratch installation instead. Check the current release of `@playwright/test` on the npm registry and pin that; 1.66.1 is the version the sibling application used on 2026-12-30. The install passes `--minimum-release-age 0`, because the user's global Bun configuration refuses packages published in the last seven days. The block prints the directory it made:

```bash
pw="$(mktemp -d)/design-stress-playwright" && \
mkdir -p "$pw" && cd "$pw" && \
printf '{"name":"design-stress-playwright","private":true,"type":"module"}\n' > package.json && \
bun add --dev --exact --minimum-release-age 0 @playwright/test@1.66.1 && \
bunx playwright install chromium && \
echo "$pw"
```

Then run the browser test from the repository root, giving it the directory the block printed:

```bash
pw="<directory printed by the block above>" && \
DESIGN_STRESS_PLAYWRIGHT_DIR="$pw" bun test tests/design-stress-browser.test.ts
```

Delete the scratch installation by its exact path when Milestone 4 is accepted.

Build a trial project for Milestone 5. It is a fresh project, not a clone: it receives the three modules, the fixture and nothing else from this repository.

```bash
source_repo="$PWD" && \
trial="$(mktemp -d)/design-review-trial" && \
mkdir -p "$trial/.seihou/modules" && cd "$trial" && \
git init -q && \
cp -R "$source_repo/tests/fixtures/design-review/trial/base/." . && \
printf '.seihou/modules/\n' >> .gitignore && \
git add -A && git commit -q -m "chore: trial base" && \
cp -R "$source_repo/modules/agent-gitignore" "$source_repo/modules/design-skills" "$source_repo/modules/design-review" .seihou/modules/ && \
seihou run design-review --no-save-prompted </dev/null && \
git add -A && git commit -q -m "chore: apply design skills" && \
cp -R "$source_repo/tests/fixtures/design-review/trial/change/." . && \
git status --short && \
echo "$trial"
```

The last `git status --short` lists exactly the files the change overlays. The copies under `.seihou/modules/` are ignored by Git and hold only the three modules.

Run one trial from the project the block printed. The example is the first trial with Claude Code, whose non-interactive form is `claude -p`; another harness has its own equivalent. It records the status before the session beside the project, runs the session without permission to edit, and prints `unchanged` only when the status is the same afterwards:

```bash
trial="<directory printed by the build block>" && cd "$trial" && \
git status --short > ../before.txt && \
claude -p "/design-review working" ; \
git status --short | diff ../before.txt - && echo unchanged
```

If the harness refuses the read-only Git commands a review needs when it runs without that permission, allow those commands by name and nothing that writes, and record what was allowed.

The second and third trials each start from a newly built trial project and permit edits, because they expect a snapshot and examples to be written:

```bash
trial="<directory printed by a new run of the build block>" && cd "$trial" && \
claude -p --permission-mode acceptEdits "/design-review critique src/Screen.tsx" ; \
git status --short
```

The path in that request is the screen's path in the fixture, whatever name the fixture gives it.

Publication checks for Milestone 6:

```bash
seihou registry validate
seihou-okf-extension docs --force
okf validate okf-docs --strict --profile okf-docs/profile.dhall --profile-enforce
dhall type --quiet --file mori.dhall
git status --short
```

On 2026-12-30 the first check reported `OK: 8 modules, 1 recipe, 4 blueprints, 1 prompt, 0 judgements, all versions in sync.` The count will be higher by the modules that earlier child plans added, plus one for this plan.

If the user's unrelated edits to the catalog files are still uncommitted, stage only this plan's changes in those files, and never with an interactive command. Take a copy of each file before you edit it, make your edit, build a patch of only your change with no context lines, and apply it to the index. The patch has no context because the user's edits are on the rows for `exec-plan` and `master-plan`, and a new row can land next to them, where a patch with context would carry the user's line and fail to apply to the index.

Before editing:

```bash
keep="${TMPDIR:-/tmp}/design-review-staging" && mkdir -p "$keep" && \
cp README.md seihou-registry.dhall mori.dhall "$keep/"
```

After editing:

```bash
keep="${TMPDIR:-/tmp}/design-review-staging" && \
for f in README.md seihou-registry.dhall mori.dhall; do
  diff -U0 --label "a/$f" --label "b/$f" "$keep/$f" "$f" > "$keep/$f.patch"
  git apply --cached --unidiff-zero "$keep/$f.patch" || break
done
git diff --cached -- README.md seihou-registry.dhall mori.dhall
```

`diff` exits with status 1 when it finds a difference, which is expected and not a failure. The staged diff must show this plan's lines and no others, each in the place it has in the working tree. A patch without context is placed by line number alone, so if an entry appears a line or more away from where it belongs, unstage that file with `git restore --staged <file>`, write the committed text to a file in the staging directory with `git show :<file>`, make the same edit there, and put it in the index. For `README.md`, with the committed text written to `$keep/README.index`:

```bash
keep="${TMPDIR:-/tmp}/design-review-staging" && \
git update-index --cacheinfo "100644,$(git hash-object -w "$keep/README.index"),README.md" && \
git diff --cached -- README.md
```

In `okf-docs/`, stage this module's new page whole, and a regenerated index page only when its diff mentions nothing but this module. Leave `okf-docs/modules/exec-plan.md` and `okf-docs/modules/master-plan.md` unstaged, and never stage `tests/discipline.test.ts`. Delete the staging directory once the commit is made.

Commit at milestone boundaries, directly on the current branch, with Conventional Commits and both trailers:

```text
feat(design-review): generate the review and stress-testing skills

Add the module definition, placeholder skills, the registration with the
design skill tests and the content test.

MasterPlan: docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md
ExecPlan: docs/plans/5-add-the-design-review-and-stress-testing-skills.md
```

The first time this plan file is edited in a session, record a provenance entry with `bun agents/skills/exec-plan/record-provenance.ts revision --plan docs/plans/5-add-the-design-review-and-stress-testing-skills.md --model <your-model-id> --mode implement --note "<one line>"`, after resolving the model identifier as `agents/skills/exec-plan/PROVENANCE.md` describes.


## Validation and Acceptance

Required acceptance is all of the following.

`seihou validate-module modules/design-review --lint` reports the module valid with no warning lines.

`bun test tests/design-review.content.test.ts` passes every assertion that Milestones 1 to 4 give it. Before the module exists the test fails, and after Milestone 1 it passes, which shows that it observes the real sources.

The two design skill tests created by EP-1 pass with this module registered and neither skill marked as a draft. `bun test tests/design-skill-lint.test.ts` reports no errors, which proves the kinds, the sections, the budgets, the reachability of every file and the attribution file. `SEIHOU_TEST_BIN="$(command -v seihou)" bun test tests/design-skills.test.ts` generates the module and proves the file set, the links and a clean second run. Its link assertion is the check of the interface with EP-1: every `../design/<FILE>.md` link in these skills resolves to a file that `design-skills` really generates.

`bun test tests/design-stress.test.ts` passes, including the fake-page sweep that finds a ten-pixel-wide overflow window only through the container crossing, and the `tsc` command in Concrete Steps compiles `stress.ts` under the strict settings with no output.

`DESIGN_STRESS_PLAYWRIGHT_DIR=<directory> bun test tests/design-stress-browser.test.ts` passes in a real Chromium: the clean fixture has no failing run, the 600-pixel box fails from 320 with a worst amount of 280, the breakpoint fixture's run starts at exactly 700, the container fixture fails at 700 and 701 and not at 699 or 720, and the shifting fixture exceeds the shift budget and names the block that was pushed down while the stable one does not exceed it.

The three trials of Milestone 5 meet their pass criteria, and the first leaves the trial project's `git status --short` unchanged, which demonstrates that a review is read-only.

The publication checks of Milestone 6 pass.

Running the complete `bun test` suite is desirable but not required, because `tests/checkout-links.test.ts` needs a legacy Seihou binary that this plan does not touch.

Two things are proposals for later scope and not acceptance here. The first is running the stress spec against a real preview host. No gate of the MasterPlan covers it: its fresh bootstrap proof adds a token and a component and installs them into a consumer, and never runs this skill. Nothing in this plan's acceptance opens a real host either, because the two hosts come from plans this one does not depend on, `mori://shinzui/seihou-modules/plans/19-add-registry-distribution-and-consumer-sync-modules-for-design-system-components` for the gallery and `mori://shinzui/seihou-modules/plans/20-add-ui-workspace-and-tanstack-start-app-modules-with-design-system-and-web-app-recipes` for the route. What this plan proves is the sweep itself, in a browser, against fixture pages. The proposal is to run `design-stress` on one component in a project that either of those plans generated, once one is complete, and to record the result in the MasterPlan's Surprises & Discoveries. The second is an advisory Seihou judgement that runs a review on staged changes, which the MasterPlan leaves out.


## Idempotence and Recovery

`seihou validate-module`, every test in this plan, the publication checks and `seihou-okf-extension docs --force` are safe to repeat. Each test creates and removes its own temporary area and never touches the user's Seihou configuration. Each trial project and the scratch Playwright installation live under `mktemp` directories; delete each by its exact path when its milestone is accepted, and nothing else. `bunx playwright install chromium` writes to Playwright's shared browser cache in the user's home directory and is safe to repeat.

Never run a trial's `seihou run` in this checkout, because it would apply the module here and write to `.seihou/manifest.json`. If that happens, run `git status --short` to see what changed and restore only those files with `git restore` after checking that they hold no other work. The user's uncommitted edits described in Context and Orientation must survive any such restore.

If `seihou run` fails with an unresolved placeholder, a file was declared with the `template` strategy; every file in this module uses `copy`. If the generation test fails on a `../design/` link, the shared file is missing from `design-skills` or is named differently: do not work around it by restating the content; record the mismatch in the MasterPlan's Surprises & Discoveries and link to the file EP-1 actually ships. If the browser test hangs, confirm that the directory named by `DESIGN_STRESS_PLAYWRIGHT_DIR` has Chromium installed by running `bunx playwright install chromium` there.

Friction met while implementing is recorded with `agents/skills/exec-plan/record-friction.ts` as `agents/skills/exec-plan/FRICTION.md` describes, naming this plan's path.


## Interfaces and Dependencies

The module's public interface is its name, `design-review`, the two fixed skill names `design-review` and `design-stress`, the file names in the `design-stress` directory that projects import or copy (`stress.ts`, `measure.js`, `stress.spec.ts.template`), the exported names of `stress.ts`, and the object `window.__designStress`. Changing any of them later breaks specs that projects have already copied.

Prerequisite: the child plan `docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md` must be Complete. This plan consumes its module `design-skills`, its shared files `CONTEXT.md`, `FLOOR.md` and `REPORT.md` under `agents/skills/design/`, its authoring guide `docs/guides/design-skill-authoring.md`, its list of modules `tests/support/design-skills.ts`, and its two tests, `tests/design-skill-lint.test.ts` and `tests/design-skills.test.ts`. It consumes nothing else by path. The examples file convention and the preview contract belong to `mori://shinzui/seihou-modules/plans/18-add-a-ui-package-module-for-react-aria-components-on-the-shadcn-aria-base`; this plan only appends to an examples file and has a fallback when the convention is absent, so that plan is a soft dependency.

Register the module by appending this entry to `designSkillModules` in `tests/support/design-skills.ts`. The two `draft` flags are removed in Milestones 2 and 3:

```typescript
  {
    module: "design-review",
    requires: ["agent-gitignore", "design-skills"],
    attribution: "design-review/ATTRIBUTION.md",
    skills: [
      { name: "design-review", kind: "procedure", draft: true },
      { name: "design-stress", kind: "procedure", draft: true },
    ],
  },
```

The module's sources are these, and the content test asserts exactly this set. Under `modules/design-review/files/design-review/`: `SKILL.md`, `SCOPE.md`, `SIGNALS.md`, `CONFORMANCE.md`, `CRITIQUE.md`, `SNAPSHOT.md` and `ATTRIBUTION.md`. Under `modules/design-review/files/design-stress/`: `SKILL.md`, `SCENARIOS.md`, `STATES.md`, `VIEWPORT.md`, `SHIFT.md`, `stress.ts`, `measure.js` and `stress.spec.ts.template`.

Create `modules/design-review/module.dhall` as follows. Use the same pinned schema import as `modules/design-skills/module.dhall`; the one shown is the pin `modules/technical-docs/module.dhall` used on 2026-12-30. Never invent a hash.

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
    , name = "design-review"
    , version = Some "0.1.0"
    , description = Some
        "Agent skills that review interface work with evidence and stress-test components and routes: a read-only review with a Block or Approve verdict, and a stress skill that leaves examples and a regression test."
    , steps =
          [ file "design-review" "SKILL.md"
          , file "design-review" "SCOPE.md"
          , file "design-review" "SIGNALS.md"
          , file "design-review" "CONFORMANCE.md"
          , file "design-review" "CRITIQUE.md"
          , file "design-review" "SNAPSHOT.md"
          , file "design-review" "ATTRIBUTION.md"
          ]
        # links "design-review"
        # [ file "design-stress" "SKILL.md"
          , file "design-stress" "SCENARIOS.md"
          , file "design-stress" "STATES.md"
          , file "design-stress" "VIEWPORT.md"
          , file "design-stress" "SHIFT.md"
          , file "design-stress" "stress.ts"
          , file "design-stress" "measure.js"
          , file "design-stress" "stress.spec.ts.template"
          ]
        # links "design-stress"
    , dependencies =
      [ S.Dependency::{ module = "agent-gitignore" }
      , S.Dependency::{ module = "design-skills" }
      ]
    }
```

`stress.ts` exports the following. The shapes are the contract; the implementation is free.

```typescript
export interface PageLike {
  setViewportSize(size: { width: number; height: number }): Promise<void>
  viewportSize(): { width: number; height: number } | null
  evaluate<T>(expression: string): Promise<T>
}

export interface Measurement {
  viewport: { width: number; height: number }
  overflowX: number
  offenders: Array<{ selector: string; left: number; right: number; overflow: number }>
  clipped: Array<{ selector: string; scrollWidth: number; clientWidth: number; ellipsis: boolean; title: boolean }>
  containers: Array<{ key: string; name: string; inlineSize: number }>
}

export interface Conditions {
  media: string[]
  container: Array<{ name: string; query: string }>
}

export interface SweepOptions {
  measureSource: string
  min?: number
  max?: number
  step?: number
  height?: number
  extraWidths?: number[]
  rootFontPx?: number
}

export interface FailureRun {
  kind: "overflow" | "clipped"
  from: number
  to: number
  worstWidth: number
  worstPx: number
  offenders: string[]
}

export interface SweepReport {
  url: string
  measured: number[]
  breakpoints: number[]
  crossings: number[]
  failures: FailureRun[]
  truncated: Array<{ selector: string; widths: number[]; title: boolean }>
  notes: string[]
}

export interface ShiftReport {
  total: number
  budget: number
  exceeded: boolean
  entries: Array<{ value: number; hadRecentInput: boolean; startTime: number; sources: string[] }>
}

export interface BannedFix {
  rule: "hide-overflow" | "hide-content" | "shrink-text" | "device-breakpoint" | "block-zoom" | "viewport-width-unit" | "important"
  file: string
  line: number
  text: string
}

export function parseWidthConditions(condition: string, rootFontPx?: number): number[]
export function planWidths(input: { breakpoints: number[]; min?: number; max?: number; step?: number; extraWidths?: number[] }): number[]
export function findCrossings(
  samples: Array<{ width: number; containers: Measurement["containers"] }>,
  thresholds: Array<{ name: string; px: number }>,
  probe: (width: number) => Promise<Measurement["containers"]>,
): Promise<{ widths: number[]; notes: string[] }>
export function sweep(page: PageLike, options: SweepOptions): Promise<SweepReport>
export function renderReport(report: SweepReport): string
export function recordShifts(
  page: PageLike,
  action?: () => Promise<void>,
  options?: { settleMs?: number; budget?: number },
): Promise<ShiftReport>
export function bannedFixes(diff: string, options?: { breakpoints?: number[] }): BannedFix[]
```

`PageLike` names three methods of Playwright's `Page` and uses only the string form of `evaluate`, so a spec passes its `page` directly. Playwright runs specs without type-checking them, so the browser test does not prove the types agree, and the `tsc` command in Concrete Steps proves only that the helper itself compiles under the strict settings; if a project's type-checker later rejects the argument, widen `PageLike` and never import Playwright's types. `findCrossings` returns three widths for each crossing, in ascending order, as Milestone 3 describes. The expressions the helper evaluates are fixed strings: the measurement source itself, then `window.__designStress.settle()`, `window.__designStress.collectConditions()`, `window.__designStress.measure()`, `window.__designStress.startShiftObserver()` and `window.__designStress.collectShifts()`, plus `location.href` for the report. A fake page in the tests answers exactly those strings.

Add this entry to `modules` in `seihou-registry.dhall`:

```dhall
  , { name = "design-review"
    , version = Some "0.1.0"
    , path = "modules/design-review"
    , description = Some "Agent skills that review interface work with evidence and stress-test components and routes"
    , tags = [ "claude", "agents", "skill", "design" ]
    }
```

Add these two entries to `mori.dhall`, the first among the `SeihouArtifact` records and the second at the end of `templates`:

```dhall
        , Schema.SeihouArtifact::{
          , kind = Schema.SeihouArtifactKind.Module
          , name = "design-review"
          , sourcePath = "modules/design-review"
          , description = Some
              "Agent skills that review interface work with evidence and stress-test components and routes."
          }
```

```dhall
      , Schema.SeihouTemplate::{
        , name = "design-review"
        , version = Some "0.1.0"
        , description = Some
            "Agent skills that review interface work with evidence and stress-test components and routes."
        , modulePath = "modules/design-review"
        , tags = [ "claude", "agents", "skill", "design" ]
        , dependencies = [ "agent-gitignore", "design-skills" ]
        }
```

The module needs a Seihou runtime that supports checkout-lifecycle symbolic links, version 0.11.0.0 or newer; development here uses `v0.16.0.2`. Development also uses `bun`, `seihou-okf-extension`, `okf` and `dhall`, and, for Milestone 4 only, a directory with `@playwright/test` and Chromium. A project that uses the generated skills needs nothing new for `design-review` beyond `git`, and `gh` for pull requests. For the browser path of `design-stress` it needs the Playwright it already has; without one the skill works in static mode.

One decision here may deserve an ADR at close-out, if it holds through implementation: that a design skill which needs a browser drives the project's own Playwright through a copied spec and a dependency-free helper, and ships no runner of its own.

Revision note, 2026-12-30: A review before implementation checked this plan against the MasterPlan and its sibling plans, and the plan was corrected to match them. The review now works through the nine shared report areas with no area of its own, the module registers with the foundation plan's tests as two procedure skills and writes a content test in place of a generation test, and the stress skill uses the settled examples naming, the two preview hosts and the shared trial mechanism. Five defects in the plan itself were also fixed: a contract failure the gate rejects is high, the review no longer runs a token build that writes files, a container crossing returns three widths, the shift fixture names the block that moved, and the strict compile of `stress.ts` is now tested.
