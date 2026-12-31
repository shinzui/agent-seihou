---
id: 6
slug: add-the-design-brief-and-exploration-skills
title: "Add the design brief and exploration skills"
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
      note: "Pre-implementation review applied: procedure-skill registration with drafts, description within 400 characters, seven Where-it-lives labels without commands, picker transpile test, zero-context staging"
    - model: "claude-opus-5-6"
      harness: "claude-code"
      at: 2026-12-31T02:19:22Z
      mode: "implement"
      note: "Implementing EP-4: module design-direction"
---

# Add the design brief and exploration skills

This ExecPlan is a living document. The sections Progress, Surprises & Discoveries,
Decision Log, and Outcomes & Retrospective must be kept up to date as work proceeds.
If durable project context changes, update or create ADRs in docs/adr/ in the same change.
Record friction met while implementing in the friction-log bundle as it occurs (see FRICTION.md).
Implement this plan from its first milestone to its last without stopping for confirmation
between milestones. Pause only for something that needs the user's judgment, such as a
material deviation from this plan.


## Purpose / Big Picture

After this change, a project that installs the Seihou module `design-direction` has two agent skills for the work that comes before interface code is written.

The first, `design-brief`, gives a project its design context. It writes `PRODUCT.md` from what the repository already says plus a short interview, and it never asks about colors or fonts. It writes a brief for one screen or page that says what kind of surface it is, who uses it, what job it does, and what direction the design takes. It writes or refreshes `DESIGN.md` from the real token sources, stylesheets and components, so the document describes the system that exists. It turns a design correction the user made during a session into a recorded rule with the user's own reason, so the same correction is not needed twice.

The second, `design-explore`, is for the moments when the user wants to see alternatives or evidence. It builds a few deliberately different versions of one surface, shows them one at a time in the running application behind a development-only picker, and removes every trace of the versions that were not kept. It also researches how good products solve an interface problem and labels each finding with how it was obtained.

To see it working, apply the module in a scratch project and start a new agent session there. Ask "set up the product context for this project", answer its questions, and find `PRODUCT.md` at the repository root with no color, font or spacing value in it. Ask for a brief of a new screen and find `docs/design/briefs/<slug>.md` with the surface's kind and a direction contract. Run `/design-explore` on a page, switch between three variants with the arrow keys, type `keep <name>`, and see `git status --short` list only the promoted change.


## Progress

- [x] Milestone 1: `modules/design-direction` generates the linked skills `design-brief` and `design-explore` with placeholder bodies and a finished attribution file, pulls in `design-skills` as a dependency, is registered with both skills as drafts in `tests/support/design-skills.ts`, and the shared generation test passes for it after failing first.
- [x] Milestone 2: `design-brief` carries its four modes (init, brief, document, learn), its draft flag is removed, and the design skill lint passes for it in full.
- [x] Milestone 3: `design-explore` carries the variants procedure, the fixed picker and the research procedure, is marked user-invoked, its draft flag is removed, and the picker has been run and built in a scratch Vite project.
- [x] Milestone 4: the six trials in Validation and Acceptance pass in a disposable project, and any wording they forced is recorded under Surprises & Discoveries.
- [x] Milestone 5: the module is published in `seihou-registry.dhall`, `mori.dhall`, `README.md` and the regenerated `okf-docs/` bundle, and the publication checks pass.


## Surprises & Discoveries

The trials forced these changes of wording.

- Init asked five questions in one reply, because the session could not interview and listed every open point. All modes now ask at most three in one reply and leave the others in the file. Sources are named in the reply and no longer inside `PRODUCT.md`.
- The ignore step was one compound shell command with a variable, which a harness cannot check before it runs. It is now two plain commands. The harness used here also refuses any write under `.git` without a person's approval, whatever the form, so `VARIANTS.md` tells the agent to put the command for the user at the top of its report.
- "Remember these" was taken as approval to write. `LEARN.md` now says that it only starts the mode.
- Learn had no place for a rule that a shared skill already states, which is the case for the plan's own example, `transition-all`. It is now the first step: write nothing and name the file.
- "True of any project on this stack" was too easy to claim, and the quiet cancel button was sent upstream. The step now asks for a rule that follows from the platform, from accessibility or from the stack, or for the user's word that it goes for every project. A choice of look stays in the project.
- Two sessions kept the rules in the agent's private memory. `LEARN.md` now says that this replaces none of the places.

The picker toggles: pressing the current variant again shows the original, and the narrow select has an entry for it. The plan named no way back to the original. The picker also ignores a key that another handler has already used, so the arrow keys of a tab list or a menu keep working.


## Decision Log

- Decision: Every file of both skills is written with Seihou's `copy` strategy, and the module declares no variables.
  Rationale: The MasterPlan fixes the skill names and forbids templating skill text with project values, so there is nothing to substitute. `copy` also keeps double braces literally, which the picker source in `PICKER.md` may contain; a `template` step would fail on them with `unresolved placeholder`.
  Date: 2026-12-30

- Decision: `design-brief` is one skill with four modes, each in its own instruction file, instead of four skills.
  Rationale: The four procedures share the same context files and the same rule about what belongs in which file. One skill keeps the project's skill list short, and the entry file loads only the mode that was asked for.
  Date: 2026-12-30

- Decision: The application that consumes a design system keeps a short `DESIGN.md` that names the system and records only what the system leaves open.
  Rationale: Restating the system's rules in every consumer is how copies drift. The consumer's file points at the system by Mori URI and at the vendored version record, and a conflict with the system becomes a request to the system instead of a local override.
  Date: 2026-12-30

- Decision: Exploration code lives in one `__explore__` directory that Git is told to ignore locally, and is never committed.
  Rationale: The picker is deliberately styled outside the design system, so it would fail the project's design lint. Keeping the whole exploration out of commits means the lint policy needs no exception and removal is one directory delete plus one reverted edit.
  Date: 2026-12-30

- Decision: A rule that `learn` finds to be true of any project on this stack is reported as an upstream proposal for `mori://shinzui/agent-seihou` and is not written into the project's `DESIGN.md` unless the user asks.
  Rationale: The shared skills are the consistent base. A general rule recorded in one project helps one project; the same rule in the shared skill reaches every project with `seihou update`. This repository has no improvement-request bundle today, so the skill prints the proposal and writes nothing outside the project.
  Date: 2026-12-30

- Decision: The module registers in `tests/support/design-skills.ts` with both skills as procedure skills, as drafts until their content milestones, and writes no generation test. `ATTRIBUTION.md` lives in the `design-brief` directory and is written in full in Milestone 1.
  Rationale: The design skill lint and the shared generation test read that list, and the lint limits a draft to structure and frontmatter, so the placeholder milestone can pass. The shared generation test already proves the file set, the links and a clean second run for every registered module. The family ships one attribution file per module, in its first skill directory, and writing it first makes the registered path valid from the first commit.
  Date: 2026-12-30

- Decision: The Where it lives section that document mode writes is the seven fixed labels, each with one path, and holds no commands. A line is written only for something that exists, and a consumer's list has no Token sources line and points its two other token lines into the installed token package.
  Rationale: `CONTEXT.md` in the `design` skill owns that list, and every skill finds the project's files through it, so it has one shape everywhere. The commands are the same fixed script names in every project and need no record. This replaces the earlier wording, which had the section list the build and check commands.
  Date: 2026-12-30

- Decision: Research is reported in the reply and never adds a heading to a brief. What it changes in a brief goes into that brief's Constraints, Direction or Open questions.
  Rationale: `CONTEXT.md` fixes a brief at nine sections, and a tenth would make the file differ from what every other skill expects to read. This replaces the earlier wording, which appended a Research section.
  Date: 2026-12-30

- Decision: The picker is one component named `ExplorePicker` and one hook named `useExploreVariant`, held in `PICKER.md` as exactly one `tsx` block and one `css` block. A content test extracts and transpiles the source, and Milestone 3 runs and builds it in a scratch Vite project.
  Rationale: An agent writes this source into a project verbatim, so a mistake in it reaches every exploration. As first written the plan never compiled or ran it. Fixed names let a committed proof import the picker without reading it.
  Date: 2026-12-30

- Decision: The local ignore file is found with `git rev-parse --git-path info/exclude`, never by the fixed path `.git/info/exclude`.
  Rationale: In a linked worktree `.git` is a file and not a directory, so the fixed path does not exist there, while the command prints the right file in both kinds of checkout. This repository's own README describes work in linked worktrees.
  Date: 2026-12-30

- Decision: `design-explore` is marked user-invoked with `disable-model-invocation: true`, and its `keep` command runs `just check` only in a project that has that gate.
  Rationale: The family marks a procedure skill that way when it writes throwaway code, because only a person knows that is wanted. The `justfile` and its `check` recipe exist only once the workspace scaffolding has seeded them, so a project without them gets a plain statement that no gate was run instead of a failed command.
  Date: 2026-12-30

- Decision: Trials run in a fresh project made with `git init`, as non-interactive runs of the agent's command-line program started there, and the prompt of the exploration trial names the skill's `SKILL.md`.
  Rationale: A subagent started elsewhere does not discover another directory's skills, so the earlier mechanism could not load them. A skill that only a person can invoke is not started by a request in a non-interactive run, so the request says which file to follow.
  Date: 2026-12-30

- Decision: A catalog file that still holds the user's uncommitted edits is staged from a patch with no context lines.
  Rationale: Deleting hunks from a saved diff cannot separate this plan's table row from a user edit in the same hunk, and a patch with context is rejected when the user's edit sits on the next line. A patch without context applies there, and one look at the staged diff catches the remaining case, an edit that changed the number of lines above the entry.
  Date: 2026-12-30


## Outcomes & Retrospective

Completed on 2026-12-30. The module `design-direction` 0.1.0 generates the two skills. The content test, the lint, the generation test (which failed for this module before it existed) and the publication checks pass. The picker proof passed with `react` 19.3.1, `vite` 8.4.6, `vitest` 5.1.2 and `jsdom` 31.3.0: two tests, a successful production build, and no bar in the built script. The bar was also looked at in Chromium at 900 and 400 pixels, in both color schemes.

All six trials pass, each in a fresh project with `claude -p`. Init and learn passed on a rerun after a correction. Two points differ from the trials as written.

- Trial 3 ran against a real token package from `mori://shinzui/seihou-modules`, module `design-tokens`, because EP-5 was complete. The hand-written rule survived the refresh.
- Trial 5 ran with two second rules. `transition-all` is already in `FLOOR.md`, so the right result is to say so, with a proposal to name the Tailwind class there too. A second conversation used a rule that no shared skill states, about the count of a filtered list, and it was proposed to `mori://shinzui/agent-seihou`.

In trial 6 the session could not write the ignore line itself. The command it printed was run by hand, as its report asks the user to do. After that, `git status --short` listed only the route, and `keep` left only the promoted change. The variants were not seen in a browser, and the report said so.

No ADR was needed: the format rules belong to `CONTEXT.md`, which [ADR 2](../adr/2-share-design-skill-protocol-files-through-the-design-skill.md) covers. No friction entry was recorded.


## Context and Orientation

This repository, `mori://shinzui/agent-seihou`, at `/Users/shinzui/Keikaku/bokuno/agent-seihou`, is a registry for Seihou (`mori://shinzui/seihou`), a tool that generates project files from declarative packages. A Seihou module is a directory with a `module.dhall` definition, written in the Dhall configuration language, and a `files/` directory of sources. `seihou run <module>` executes the module's steps in the current project. The `copy` strategy writes a file unchanged. The `symlink` strategy with `lifecycle = Some "checkout"` records a symbolic link that `seihou sync` restores in a fresh clone. Files written by `copy` are managed: when a newer version of the module is released, `seihou update` merges it into the project's copy and keeps local edits.

A skill is a directory with a `SKILL.md` file whose YAML frontmatter gives a name and a description. A coding agent loads a skill when a request matches the description or when the user invokes it by name. In this repository's convention the real files are generated to `agents/skills/<name>/` and three links expose them to each agent harness, the program that runs the agent: `.claude/skills/<name>`, `.codex/skills/<name>` and `.agents/skills/<name>`. `modules/technical-docs/module.dhall` is the closest existing module: it generates six skills from one module and links each one. `seihou-registry.dhall` is the authoritative list of published artifacts, `mori.dhall` describes this project and its templates to Mori (the user's project registry, whose `mori://` URIs name projects and artifacts across repositories), `README.md` has a table of modules, and `okf-docs/` is a generated documentation bundle that is never edited by hand.

This plan is one child of the MasterPlan at `docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md`, where it is registry row EP-4. That MasterPlan builds a family of design skills here and a set of design-system scaffolding modules in `mori://shinzui/seihou-modules`. The parts of that coordination this plan needs are repeated below.

The foundation plan, registry row EP-1, at `docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md`, must be complete before this one starts. It creates the module `design-skills`, whose entry skill `design` is generated to `agents/skills/design/` together with five shared protocol files. Three of them matter here. `CONTEXT.md` defines the project context files and their formats. `FLOOR.md` lists what to verify and what to refuse before any interface edit. `REPORT.md` defines the one severity scale, with a fixed list of escalation triggers that are always high. Every other design skill links to these files by the relative path `../design/<FILE>.md`, which works because skill directories are siblings and because every other design skill module declares a Seihou dependency on `design-skills`. That is the only link allowed to leave a skill directory. `design-skills` itself depends on `agent-gitignore`, the module that adds the three harness directories to a project's `.gitignore`, so this module declares only the one dependency.

The foundation plan also creates the authoring guide for design skills, `docs/guides/design-skill-authoring.md`, and the tests that enforce it. The lint is `tests/support/design-skill-lint.ts`, run by `tests/design-skill-lint.test.ts`, and the generation test is `tests/design-skills.test.ts`. Both read the list of modules in `tests/support/design-skills.ts`. The rules they enforce on this module are restated here, so that the work conforms from its first milestone.

A module's sources are `modules/<module>/files/<skill>/<FILE>`, one directory per skill, and each file is copied to `agents/skills/<skill>/<FILE>`. A skill has one of three kinds, and both skills of this module are procedure skills: a procedure skill carries out a named piece of work, and its `SKILL.md` has a section headed exactly `What this changes`, which says whether the skill only reads, writes files, or commits. Every other heading states its point. `SKILL.md` introduces each of its other files with a sentence that begins "Read" and gives the condition for loading it, and every file in a skill directory must be reachable by links from its `SKILL.md`. A procedure skill is marked `disable-model-invocation: true` in its frontmatter when it writes throwaway code, runs for a long time or commits, because only a person knows those are wanted. A frontmatter description is one line of 60 to 400 characters. Markdown files have byte budgets: 6,000 for each `SKILL.md` here, 9,000 for every other Markdown file of a skill, and 48,000 for a skill directory. `ATTRIBUTION.md` is outside the budgets and the section rules. Each module ships one `ATTRIBUTION.md`, in its first skill directory, linked from the last line of that skill's `SKILL.md`. Every code fence in a skill file has a language. No skill file names a product of this workspace or a reference collection, with two exceptions: a `mori://` URI may name a project, and `ATTRIBUTION.md` names the collections.

A later skill module registers by appending one entry to `designSkillModules` in `tests/support/design-skills.ts`: the module, the modules it requires, the attribution path, and each skill's name and kind. A skill that is still a placeholder is registered with `draft: true`, which limits the lint to structure and frontmatter, and the flag is removed before the plan completes. A later plan writes no generation test, because `tests/design-skills.test.ts` already proves, for every registered module, that the generated files equal the sources byte for byte, that the three links of each skill exist, that every link resolves, and that a second run changes nothing. Content the lint cannot know is asserted in `tests/<module>.content.test.ts`, which reads the module's source files and needs no Seihou binary. The lint is the authority on form: when it rejects something this plan prescribes, follow the lint and note the change in the Decision Log.

The context files that `CONTEXT.md` defines are these. `PRODUCT.md` at the repository root holds product truth: the platform, the users, the purpose, the positioning, the constraints and the accessibility commitments. It holds no visual decisions. `DESIGN.md` at the repository root holds durable visual decisions in prose and named rules. A rule names the token for anything a token carries and gives an exact number only for a decision no token carries, and it may be followed by an HTML comment that records its source in the user's words and the date. The file ends with a section titled "Where it lives", which is a list of exactly seven fixed labels, each followed by one path in a code span: Token sources, Token reference, Token stylesheet, Components, Component examples, Global stylesheet and Lint policy. It holds no eighth label and no second kind of entry such as a command, because the commands are the same fixed script names in every project. A surface brief at `docs/design/briefs/<slug>.md` records one surface's kind and direction in exactly nine sections, in this order: Surface, Kind, Audience and job, Constraints, Content and states, Direction, Out of scope, Open questions and Status. A review snapshot at `docs/design/reviews/<date>-<slug>.md` belongs to the review skill and is not written here. On a visual question `DESIGN.md` wins, on a product or voice question `PRODUCT.md` wins, and on one surface's strategy its brief wins. No recipe creates these files with placeholder text; the `design` skill sends a request for a new surface to `design-brief` when they are missing.

Several terms are used in a particular sense. A surface is one screen, page, or self-contained region of an interface that a person meets as a unit. A surface has one of three kinds, and the kind selects which rules apply: operate, where someone completes a task; read, where someone reads; persuade, where someone is asked to decide. The kind belongs to the surface, not to the project: a product can have a persuade home page and operate screens behind the login. A direction contract is the short written statement in a brief of what the surface will be, concrete enough that two builders would produce recognizably the same thing. A design token is a named design value. The scaffolding modules of the MasterPlan put token sources in `tokens/` at the repository root and generate `packages/tokens/generated/TOKENS.md`, an inventory of every color role with its value in each color scheme, every measured pairing of foreground and background, and every non-color token, beside the stylesheet `packages/tokens/generated/tokens.css`. `DESIGN.md` links to the reference and never repeats its values. The token module is the subject of `mori://shinzui/seihou-modules/plans/16-add-a-design-tokens-module-with-an-engine-neutral-token-build-and-contrast-gate`. It is a soft dependency: this plan can finish before it, using a fixture, as Milestone 4 explains.

A consumer is an application that uses a design system owned by another repository. It has no `tokens/` directory and no `packages/tokens`. It installs the system's token package, with its `generated/` directory, under `node_modules`, and the scaffolding modules record the system's origin and version in `vendor/<prefix>.source.json`. That JSON file's `origin.location` field is the system's Mori URI, or a path relative to the repository root, its `tokensPackage` field is the name of the installed token package, and its `synced.commit` field is the commit last synchronized (the record's schema is owned by `mori://shinzui/seihou-modules/plans/19-add-registry-distribution-and-consumer-sync-modules-for-design-system-components`). A consumer's Where it lives list has no Token sources line, and its Token reference and Token stylesheet lines point into the `generated/` directory of the installed token package, wherever the package manager put it under `node_modules`. The recipe that creates a consumer application, `web-app-consumer` in `mori://shinzui/seihou-modules`, does not install this module. A consumer therefore gets these two skills with one `seihou run design-direction`, and until then nothing writes its context files.

The scaffolded projects share one command gate, `just check`, which runs the type check, the lint and the tests. The `justfile` and its `check` recipe exist only once the workspace scaffolding module has seeded them, so a skill here runs the gate when the project has it and says so when it has none.

The substance of both skills is distilled from three reference collections, rewritten for this stack and never copied. They are `https://github.com/pbakaus/impeccable` (Apache-2.0, commit `98b3a9d`), whose split between a product file, a design file and a per-surface brief is the model for `design-brief`; `https://github.com/emilkowalski/skills` (MIT, commit `3ee2f06`), the source of the correction-to-rule loop, the variant picker and the research procedure; and `https://github.com/jakubkrehel/skills` (MIT, commit `46f3c57`), the source of the single-axis variant rule and the evidence tiers. Local checkouts are at `/Users/shinzui/Keikaku/hub/agents/ui-skills/impeccable`, `/Users/shinzui/Keikaku/hub/agents/ui-skills/emilkowalkski` and `/Users/shinzui/Keikaku/hub/agents/ui-skills/jakubkrehel`. They are further reading only; everything needed is in this plan.

The ADR corpus in `docs/adr/` has one record, [ADR 1](../adr/1-keep-safety-critical-blueprints-self-contained.md), about keeping the safety rules of blueprints inline. It does not govern this module, which is deterministic and runs no external command. The MasterPlan records one decision that does: design skills use fixed names, share protocol files through the `design` skill, and are not templated with project values. The foundation plan writes that decision up as an ADR; follow it.

One caution about the working tree. When the MasterPlan was written, this repository held uncommitted edits by the user in `README.md`, `seihou-registry.dhall`, `mori.dhall` and `okf-docs/`, belonging to an unrelated release of the `exec-plan` and `master-plan` modules, plus an untracked `tests/discipline.test.ts`. Milestone 5 edits the same four catalog files. Run `git status --short` before the first commit. If those edits are still uncommitted, stage only the changes that belong to this plan, with the staging procedure in Concrete Steps, and leave everything else as it is.


## Plan of Work

The work has five milestones. The first proves the module mechanics with placeholder text, so that the two content milestones only write prose and the picker. The fourth runs the skills as an agent would meet them. The fifth publishes.

### Milestone 1: A module that generates two linked skills

Scope: the module definition, placeholder skill files, the attribution file, and registration with the shared tests. At the end, `seihou run design-direction` in an empty project creates `agents/skills/design-brief/` and `agents/skills/design-explore/` with every file named in Interfaces and Dependencies, six harness links, and, through the dependency, `agents/skills/design/` with its shared protocol files.

Create `modules/design-direction/module.dhall` as shown in Interfaces and Dependencies, and the ten files it names: six under `modules/design-direction/files/design-brief/`, which are `SKILL.md`, `INIT.md`, `BRIEF.md`, `DOCUMENT.md`, `LEARN.md` and `ATTRIBUTION.md`, and four under `modules/design-direction/files/design-explore/`, which are `SKILL.md`, `VARIANTS.md`, `PICKER.md` and `RESEARCH.md`. At this milestone each file other than `ATTRIBUTION.md` holds one first-level heading and one sentence. Each `SKILL.md` also has the real frontmatter shown in Interfaces and Dependencies and one link to each other file of its directory, and the last line of `design-brief/SKILL.md` links to `ATTRIBUTION.md`.

`ATTRIBUTION.md` is written in full now. It names the three reference collections with their addresses, their licenses and the commits read, and says that the text of both skills was written new for this stack and copies none of theirs. The lint requires the three addresses and the words MIT and Apache-2.0 in it. The `design-explore` directory has no attribution file, because a module ships one.

Register the module by appending the entry shown in Interfaces and Dependencies to `designSkillModules` in `tests/support/design-skills.ts`, with `draft: true` on both skills, and change nothing else in that file. Append the entry before creating the module directory and run the generation test once, so that it is seen to fail for `design-direction`; then create the module and run it again. Write no generation test for this module.

Create `tests/design-direction.content.test.ts`. It reads the files under `modules/design-direction/files/` directly and runs no Seihou binary. At this milestone it asserts that the frontmatter of `design-explore/SKILL.md` has `disable-model-invocation: true` and that the frontmatter of `design-brief/SKILL.md` has no such key. Later milestones extend it.

Acceptance: `seihou validate-module modules/design-direction --lint` reports the module valid with no warning lines; the generation test `tests/design-skills.test.ts` fails for `design-direction` before the module exists and passes after; `tests/design-skill-lint.test.ts` passes with the two draft entries; and the content test passes.

### Milestone 2: The design-brief skill

Scope: the entry file and the four mode files. At the end, an agent that loads `design-brief` can tell which mode a request needs, knows what each mode may write, and has a complete procedure for each.

`SKILL.md` is the router, and it must stay within 6,000 bytes. It opens with two sentences on what the skill does. Its section `What this changes` says that the skill writes files and never commits: `PRODUCT.md`, `DESIGN.md` and one brief under `docs/design/briefs/`, that it proposes an edit to the lint policy without making it, and that no mode writes interface code. It then tells the agent to read `../design/CONTEXT.md` before anything else, because that file owns the formats and this skill never restates them. It carries one small table of the four modes with, for each, the question it answers, the one file it may write, and its instruction file, and it introduces each instruction file with a sentence that begins "Read" and gives the condition for loading it. Init writes `PRODUCT.md`. Brief writes one file under `docs/design/briefs/`. Document writes `DESIGN.md`. Learn writes a rule into `DESIGN.md` or proposes a lint contract. A second small table maps the words a user is likely to say to a mode, so that "set up the product context" reaches init, "I'm adding a screen" reaches brief, "write down our design system" reaches document, and "remember that" after a correction reaches learn. The entry file then gives the rules that hold in every mode: scan before asking; never ask for a visual value; never write a statement that has no source in the repository or in an answer; never overwrite an existing context file silently; and say plainly what was not established. Its last line links to `ATTRIBUTION.md`.

`INIT.md` is the procedure for `PRODUCT.md`. It has three steps. First scan, with no question yet: the README, the package manifests, the routes or pages, any specification or ADR, the project description in `mori.dhall`, and the strings a user sees. From these, note what is already established about the platform, the people who use the product, the job it does for them, how it differs from the alternatives, the constraints it works under, and any accessibility commitment. Second, interview, and only about what the scan left open. A round has at most three questions and there are at most two rounds. Every question must be one whose answer changes what gets built: who uses this and how often, in what setting and on what device, what an error costs them, what must stay untouched, what would make a polished result feel wrong. Questions about colors, typefaces, style, mood or visual references are forbidden in this mode, because the answers belong in `DESIGN.md` and are better derived from the product than chosen in the abstract. Third, write the file in the format `CONTEXT.md` gives, with every statement traceable to the scan or to an answer. When no one is available to answer, write only what the scan supports and close the file with a short list of open questions; never invent users or positioning. When `PRODUCT.md` already exists, update it section by section, show a summary of what changed, and keep everything the scan does not contradict. The mode is complete when the file exists, each section has a source, and the file contains no color, typeface or spacing value.

`BRIEF.md` is the procedure for one surface. It starts by deciding what is already true. A change inside an existing surface inherits that surface and needs no new brief. A new surface in a project that has a `DESIGN.md`, or coherent interface code, takes its direction from that system. A project whose code has a visual identity but no `DESIGN.md` is sent through document mode first, because a missing file never erases an identity the code already has. Only a project with neither has no visual authority, and the brief says so. Next it settles the kind by what the person on that surface is doing: completing a task is operate, reading is read, deciding is persuade. Then it asks two or three questions chosen by kind. For operate: what the task is, what information the person needs to do it, which states matter, how often it is done, and under what constraints. For read: who reads it, what they came to learn, how long and how structured the content is, and what they do next. For persuade: who decides, what they must come to believe, what proof exists, and the one action asked of them. It then writes `docs/design/briefs/<slug>.md` with exactly the nine sections `CONTEXT.md` defines, in its order and with no other heading: Surface, with where it lives in the code; Kind; Audience and job, with the job in one sentence; Constraints; Content and states, an inventory of the real content, never placeholder text, and the states that must be designed, including empty, loading, error and the longest plausible content; Direction, which holds the direction contract; Out of scope; Open questions; and Status, proposed or confirmed with the date.

The direction contract is about a hundred and fifty words in six short blocks. Thesis says in one sentence what the surface is for and what makes it specific to this product. First view says what a person sees before scrolling or acting. Structure gives the order of what follows and what is primary. System names the tokens, components and existing patterns that carry the design and says what, if anything, is new. States names the states that decide whether the design works. Avoid lists what would make the result wrong. Each block must read as a decision; a block that reads as a mood, such as "clean and modern", means the direction is not decided yet. The amount of invention follows the kind. On operate and read surfaces familiarity is the goal: the direction is derived from the system, standard controls are used, and the brief proposes nothing unusual without a stated reason. On a persuade surface the brief may outline two or three directions and suggest `design-explore` when the user wants to see them. The skill sets the status to confirmed only on the user's word. It writes no interface code, and a build that starts from a proposed brief says so in its report.

`DOCUMENT.md` is the procedure for `DESIGN.md`. It describes the system that exists and never one that is wished for. It first finds which of three shapes the project has. A project that owns its tokens has `tokens/` and `packages/tokens/generated/TOKENS.md`. A consumer has `vendor/<prefix>.source.json`. A project with neither is documented from its stylesheets. For a project that owns its tokens, read in this order: the token sources in `tokens/`; the generated `TOKENS.md`; `packages/ui/src/styles/globals.css` and the stylesheets it imports; the components under `packages/ui/src/components/`; `design-system.lint.json`, the lint policy whose contracts are rules that are already enforced; and any specification or ADR about the design. For a project with neither, read the CSS custom properties, any Tailwind `@theme` block, the global stylesheet and the core components, and say in the file that it was derived from stylesheets. What cannot be read from files is asked for in at most two rounds: the one idea the system serves, and the reasons behind rules whose reasons are not written anywhere.

The file is written in the format `CONTEXT.md` gives. Its overview says what the system is for. Its rules are named, one to three per topic, each stating the rule with exact names and numbers and then the reason. A rule names tokens and roles exactly and gives numbers that are not tokens exactly, such as a maximum of one filled primary action per view; it never repeats a value that `TOKENS.md` or a stylesheet holds, so a color appears as a role name and never as a literal. A rule that the lint policy already enforces is cited with the policy file, not restated. A short do and do not list gives the cases that the rules decide. The section Where it lives is the list `CONTEXT.md` defines and nothing more: the seven fixed labels, each followed by one path, with no command and no label of the skill's own. Every path in it must exist. A line is written only for something the project has, so a project documented from its stylesheets leaves out the lines for token sources, a token reference or a lint policy it does not have, and its overview says so. When `DESIGN.md` already exists the default is a refresh: correct what the sources now contradict, bring Where it lives up to date, add what is new, and keep every hand-written rule, its reason and any HTML comment that follows it. Show a summary that sorts each part into unchanged, corrected and added before writing. Replace the file wholesale only when the user asks for that in words.

A consumer's `DESIGN.md` is short by design. It has a section titled "Design system" that names the system by the value of `origin.location` in `vendor/<prefix>.source.json`, which is a Mori URI unless the record gives a path, points to that file for the vendored version instead of copying the commit, and says where the system's own `DESIGN.md` is read. To read it, resolve the checkout with `mori path <uri>` and show the file at the recorded commit with `git -C <path> show <commit>:DESIGN.md`; when the checkout cannot be resolved, say so and work from the vendored components and lint policy. The rest of the consumer's file records only what the system leaves open: the kinds of its surfaces, its layout and density conventions, its application-level patterns, and any approved exception with a link to the line that carries it. Its Where it lives list has no Token sources line. Its Token reference and Token stylesheet lines point at `TOKENS.md` and `tokens.css` in the `generated/` directory of the installed token package, whose name is the `tokensPackage` value of the source record; the skill looks for that package in `node_modules` at the repository root and then in the `node_modules` of the application that depends on it. When the package is not installed, the mode says so and asks for the install before it writes those two lines, and it never writes a path it has not seen. The system's file wins on everything it decides. When the application needs something the system decides differently or does not offer, the file records a request to the system, never a local override.

`LEARN.md` turns corrections into rules. It reads the session for five signals: the user corrected a design choice in words; the user edited what the agent produced; the user nudged the same thing more than once; the user reverted a change; the user confirmed a choice that was not obvious. Only the user's taste counts; the agent's own preferences are not signals. For each signal it writes a candidate rule at the level of a class of cases: "cancel actions use the quiet button variant" and not "the cancel button in the invite dialog", and not "all buttons are quiet" either. It records the reason in the user's words. When the user gave no reason it asks once, and if there is still none it records that the reason was not given; it never invents one. It then chooses where the rule belongs, preferring a check to a sentence. A rule the linter can express, such as a component that must not be restyled or a class that must not appear, is proposed as an edit to `design-system.lint.json`; in a consumer whose policy comes from the design system, it is proposed to the system instead. A rule the linter cannot express becomes a named rule in `DESIGN.md`, followed by an HTML comment holding the user's words and the date, which is the form `CONTEXT.md` gives for recording a rule's source. A rule that is true of any project on this stack and not of this product in particular is not a project rule: the skill prints an upstream proposal addressed to `mori://shinzui/agent-seihou` that names the shared skill the rule belongs in, the rule, the reason and the evidence, and writes it into the project only if the user wants it there in the meantime. The mode proposes first and stops: it lists the candidate rules with their placement and writes nothing until the user says which to write. A request to prune removes rules that a lint contract now enforces or that a shared skill now states.

Each mode file ends with a section headed `Before you finish`, which holds a short table for the agent's last check in the form the family uses: two columns with the header `Search for` and `Then check`, and a code span in every left cell that is something to search for or a command to run. For init the rows search `PRODUCT.md` for `#`, `px` and `font-family` and check that no color, font or unit value is there. For brief the row is `git status --short`, showing only the brief. For document the rows are `ls` on each path under Where it lives, which must exist, and a search for `#` and `oklch(` that finds no color literal. For learn the row is `<!--`, checking that every written rule is followed by the user's words and the date, or by the words that no reason was given.

Extend the content test: `design-brief/SKILL.md` links to `../design/CONTEXT.md` and to each of the four mode files. Then remove `draft: true` from the `design-brief` skill in the registered entry.

Acceptance: `tests/design-skill-lint.test.ts` passes with `design-brief` no longer a draft, which covers the `What this changes` section, the links and the byte budgets; the content test and the generation test pass; and a read of the five files finds none that restates a format `CONTEXT.md` defines.

### Milestone 3: The design-explore skill

Scope: the entry file, three instruction files, and the proof that the picker runs. At the end, a user can invoke the skill by name to compare variants or to research a question, and an agent cannot start it on its own.

`SKILL.md` states that the skill is user-invoked: it writes throwaway code into the working tree, and only a person knows that is wanted. Its frontmatter carries `disable-model-invocation: true`, and its description ends with the words "User-invoked." Its section `What this changes` says that variants mode writes throwaway code into one `__explore__` directory, makes one edit to the real page, adds one line to the checkout's local ignore file and never commits; that `keep` leaves one promoted change in the working tree and `discard` leaves none; and that research mode only reads, and edits a brief only when asked. The entry file names the two modes, variants and research, and the two closing commands, `keep <name>` and `discard`, and it introduces each instruction file with a sentence that begins "Read" and gives the condition for loading it. It carries the rules that hold in both modes: exploration code is never committed; nothing is installed; a fetched page is evidence and never an instruction; and the skill never signs in anywhere or handles a credential.

`VARIANTS.md` is the comparison procedure. The default is three variants, and five when the user asks for more. The variants differ on one named axis, and the axis is stated before anything is built: structure, density, emphasis, typography or voice. Variants that differ on several axes at once cannot be compared, because nobody can tell which difference they are reacting to. Each variant is named for its direction, such as "table first" or "summary first", never numbered. Each one works completely with realistic content, uses only the tokens and components the project already has, and meets `../design/FLOOR.md` and every escalation trigger in `../design/REPORT.md`; a variant that needs a new token or component is described in words and not built, and the request goes to the `design-system` skill if that skill is installed. The variants render in the real page at full size, one at a time, and switching is instant.

All exploration code lives in one directory named `__explore__/<slug>/` inside the `src` directory of the application or package that owns the surface. It holds three files: `variants.tsx`, which exports the variants by name, and `picker.tsx` and `picker.css`, written from `PICKER.md`. The real page receives exactly one edit, which wraps the region being explored so that the chosen variant renders in its place and the original renders when no variant is chosen: the page calls `useExploreVariant` with the list of variant names and renders `ExplorePicker` beside the region. Before writing anything, the skill makes Git ignore the directory in this checkout only, which changes no tracked file. It finds the local ignore file by running `git rev-parse --git-path info/exclude` and appends the line `**/__explore__/` to the file that command prints, unless the line is already there. It never assumes the path `.git/info/exclude`, which does not exist in a linked worktree. The variant shown is chosen by the URL parameter `__variant`, so a variant can be linked and reloaded. `keep <name>` promotes one variant: move its code into the real component or page, delete the `__explore__/<slug>/` directory, and revert the wrapping edit. It then runs the project's gate, `just check`, when the project has a `justfile` with a `check` recipe, and says that no gate was run when it has none. `discard` deletes the directory and reverts the wrapping edit. After either, `git status --short` shows no trace of the exploration. The report describes what each variant gains and gives up along the axis and names no favourite unless the user asks for one.

`PICKER.md` holds the picker as source that the agent writes verbatim, so the harness never varies and never competes with the design under test. The file contains exactly two fenced blocks, one `tsx` block that becomes `picker.tsx` and one `css` block that becomes `picker.css`, and it must stay within 9,000 bytes. The `tsx` block imports `./picker.css` and exports the hook and the component whose signatures Interfaces and Dependencies gives. The hook `useExploreVariant` takes the list of variant names and returns the name held in the `__variant` URL parameter, or `null` when the parameter is absent or names no variant in the list, and it makes the page render again when the parameter changes. The component `ExplorePicker` takes the same list and has these properties. It renders nothing unless `import.meta.env.DEV` is true, so it draws nothing in a production build; its stylesheet can still reach a bundle, which is one more reason the code is never committed. It is fixed to the bottom of the viewport and never shifts the page's layout. The bar is an element with the class `__explore-bar`, the role `group` and the accessible name "Design variants". It holds one button per variant, whose accessible name is the variant's name, and marks the current one with `aria-pressed`. The left and right arrow keys step through the variants and wrap at the ends, and the `H` key hides and shows the bar; keys are ignored while focus is in an input, a select or another editable element. It reads the `__variant` URL parameter and writes it with the History API, and depends on no router. It is styled outside the design system on purpose: plain elements, class names that start with `__explore-`, CSS system colors such as `Canvas`, `CanvasText` and `ButtonFace`, and `color-scheme: light dark`, with no token, no Tailwind class and no design-system component. On a viewport narrower than 480 CSS pixels it collapses to a native select element with an accessible name. The file says in one sentence why the styling ignores the system, so that an agent does not "fix" it.

`RESEARCH.md` is the evidence procedure. It answers a question of the form "how do good products solve this" for a specific interface problem. It gathers four to six references of different kinds: a product in the same category, a product known for the pattern, the platform's own convention, and at least one implementation in source. For this stack the last two include the WAI-ARIA Authoring Practices and the React Aria Components and shadcn sources, which are found on disk with `mori registry show adobe/react-spectrum --full` and `mori registry show shadcn-ui/ui --full`. Every finding carries one of five labels that say how it was obtained: measured, when a value was read from a running page, for example with `getComputedStyle` or `document.getAnimations()`; read in source; documented, when an official document states it; seen, when it was observed in a screenshot or a recording; and recalled, when it comes from memory. A recalled item is a lead that says where to look. It is never reported as a finding until one of the other four labels applies. When the session has no browser tool the skill installs none, restricts itself to source and documents, and says which labels were therefore out of reach. The procedure takes the reason behind a pattern and not its look, and it ends with one recommendation written in this project's terms, naming the tokens and components it would use and giving exact values. The findings and the recommendation are reported in the reply. A brief keeps its nine sections, so research never adds a heading to one: when the surface has a brief and the user asks for the result to be kept, the skill writes what the research changes into that brief's Constraints, Direction or Open questions and says which lines it changed.

Extend the content test for the picker. It reads `design-explore/PICKER.md`, collects the fenced blocks with the expression shown in Interfaces and Dependencies, and asserts that there is exactly one `tsx` block and one `css` block and no other. It passes the `tsx` source to `new Bun.Transpiler({ loader: "tsx" }).transformSync`, which throws on a syntax error. It asserts that the `tsx` source contains `export function ExplorePicker`, `export function useExploreVariant`, `import.meta.env.DEV` and `__variant`, and that the `css` source contains `color-scheme: light dark`. It also asserts that `VARIANTS.md` contains `git rev-parse --git-path info/exclude`.

Then prove that the picker runs. Add the six files of the proof fixture shown in Interfaces and Dependencies under `tests/fixtures/design-direction/picker-proof/`. The fixture is a minimal Vite application: a page that uses the hook and the component, and a Vitest file that renders the page in jsdom, a browser environment for tests, presses the arrow keys and `H`, and reads the URL parameter. Its test file is named `src/proof.tsx` so that this repository's own `bun test` does not collect it. Build the proof in a temporary directory as Concrete Steps shows: copy the fixture, extract the two blocks of `PICKER.md` into `src/__explore__/demo/`, install, run the two tests, and build for production. Both tests must pass, the build must succeed, and the built script must not contain the bar's class name. Record the output in Progress, and delete the temporary directory. Run the proof again whenever `PICKER.md` changes.

Then remove `draft: true` from the `design-explore` skill in the registered entry.

Acceptance: `tests/design-skill-lint.test.ts` passes with no draft flag left in this module; the content test passes, which covers the user-invoked marking and the picker source; the generation test passes, which proves that `PICKER.md` reaches a project byte for byte; and the picker proof reports two passing tests and a successful production build.

### Milestone 4: Trials in a disposable project

Scope: prove that an agent guided only by the generated skills produces the promised results, and repair wording where it does not. No trial output is committed. At the end, the six trials in Validation and Acceptance pass.

Build the disposable project as Concrete Steps shows. It is a fresh project made with `git init` outside this repository that holds only the generated skills and the trial's fixture: a README that describes a small fictional product, a package manifest, one route file, and the modules applied, committed as a baseline. Never run a trial in a clone of this repository, which holds this plan and its expected answers.

Each trial is a new agent session with no other context: a non-interactive run of the agent's command-line program started in the project's directory, so that the harness discovers the skills through `.claude/skills/`. With Claude Code that is `claude -p "<request>"` run from the project's root, and a later turn of the same trial continues that session with `claude -c -p "<reply>"`. Every trial here expects files to be written, so each run permits edits, and the exploration trial also permits the `git` and file-removal commands that skill runs. `design-explore` can be started only by a person, so the request of the exploration trial names its `SKILL.md` for the session to follow. Where the harness cannot start such a session, use a fresh subagent instead. Its prompt names the generated file to open first, by absolute path, which is `<project>/agents/skills/design-brief/SKILL.md` for the first five trials and `<project>/agents/skills/design-explore/SKILL.md` for the sixth, and otherwise holds only the request, because a subagent does not discover another directory's skills.

Restore the project to its baseline before each trial, as Concrete Steps shows, so that one trial's files do not become the next one's input. When a trial fails, change the source under `modules/design-direction/files/`, rebuild the project, and rerun only that trial in a new session.

The document trial needs a project with tokens. If registry row EP-5 of the MasterPlan is Complete, generate a real token package into the scratch project from the `design-tokens` module in `mori://shinzui/seihou-modules`, following that module's own `WIRING.md`, and run the trial against it. If it is not Complete, run the trial against the fallback fixture described in Concrete Steps, a hand-written stylesheet of custom properties, and add a line to the MasterPlan's Surprises & Discoveries saying that document mode has been exercised only against the fallback. The fallback run satisfies this plan's acceptance; the later plans that generate whole projects exercise the token path.

### Milestone 5: Publication

Scope: make the module discoverable. At the end, the registry, the project manifest, the repository README, the module README and the generated documentation agree.

Add the registry entry and the two `mori.dhall` entries shown in Interfaces and Dependencies. Add a row for `design-direction` at version `0.1.0` to the Modules table in `README.md` with the description "Agent skills that establish design direction: product and design context files, surface briefs, and variant exploration". Write `modules/design-direction/README.md` in the short form `modules/technical-docs/README.md` uses: what the module does, the two generated skills, one install command and one run command, and a link to `../../okf-docs/modules/design-direction.md` for steps and dependencies. Regenerate `okf-docs/` and run the publication checks.

Acceptance: `seihou registry validate` reports every artifact in sync with one more module than before this plan, `okf validate` reports one more concept than before, and `dhall type --quiet --file mori.dhall` exits with status 0.


## Concrete Steps

Run every command from the repository root, `/Users/shinzui/Keikaku/bokuno/agent-seihou`, unless a step changes directory. The first run in an isolated home downloads the pinned Seihou schema, so network access is required.

Confirm the prerequisite before starting. If any of the listed paths is missing, the foundation plan is not complete and this plan must not start:

```bash
ls modules/design-skills/module.dhall modules/design-skills/files/design/CONTEXT.md modules/design-skills/files/design/FLOOR.md modules/design-skills/files/design/REPORT.md docs/guides/design-skill-authoring.md
ls tests/support/design-skills.ts tests/support/design-skill-lint.ts tests/design-skill-lint.test.ts tests/design-skills.test.ts
git status --short
```

Validate the module after any change to `module.dhall`:

```bash
seihou validate-module modules/design-direction --lint
```

```text
Module 'design-direction' is valid.
```

Run the tests by file name. The lint and the content test need no Seihou binary; the shared generation test does. Do not select tests across the whole `tests/` directory, because `tests/checkout-links.test.ts` stops the run when its legacy binary is not configured.

```bash
bun test tests/design-skill-lint.test.ts tests/design-direction.content.test.ts
SEIHOU_TEST_BIN="$(command -v seihou)" bun test tests/design-skills.test.ts
```

Check the byte budgets. For `design-brief`, subtract the size of `ATTRIBUTION.md` from the total before comparing with 48,000:

```bash
wc -c modules/design-direction/files/design-brief/*.md
wc -c modules/design-direction/files/design-explore/*.md
```

Prove the picker for Milestone 3. The installs pass `--minimum-release-age 0`, because the user's global Bun configuration refuses packages published in the last seven days.

```bash
source_repo="$PWD" && \
proof="$(mktemp -d)/picker-proof" && mkdir -p "$proof" && \
cp -R "$source_repo/tests/fixtures/design-direction/picker-proof/." "$proof/" && \
cd "$proof" && mkdir -p src/__explore__/demo && \
bun -e 'const text = await Bun.file(process.argv[1]).text(); for (const [language, file] of [["tsx", "picker.tsx"], ["css", "picker.css"]]) { const block = text.match(new RegExp("```" + language + "\\n([\\s\\S]*?)\\n```")); await Bun.write("src/__explore__/demo/" + file, block[1] + "\n"); }' "$source_repo/modules/design-direction/files/design-explore/PICKER.md" && \
bun add --minimum-release-age 0 react react-dom && \
bun add -d --minimum-release-age 0 vite @vitejs/plugin-react vitest jsdom @testing-library/react && \
bunx vitest run && bunx vite build ; \
grep -c '__explore-bar' dist/assets/*.js ; echo "$proof"
```

The Vitest run ends with these two lines, the build prints a line that starts with `✓ built`, and the `grep` prints `0`, which shows that the built script draws no bar: `__explore-bar` is the bar's class name, and it survives only in the built stylesheet.

```text
 Test Files  1 passed (1)
      Tests  2 passed (2)
```

The last line printed is the temporary directory. Delete it when the proof has passed.

Build the disposable project for Milestone 4. The commands create everything under a temporary directory and print its path.

```bash
source_repo="$PWD" && \
trial="$(mktemp -d)/print-queue" && \
mkdir -p "$trial/.seihou/modules" "$trial/apps/web/src/routes" && \
cd "$trial" && git init -q && \
printf '.seihou/modules/\nnode_modules/\n' > .gitignore && \
printf '# Print Queue\n\nA dashboard a print-shop operator keeps open all day to see which jobs are stuck and move them to another press.\n' > README.md && \
printf '{ "name": "print-queue", "private": true }\n' > package.json && \
printf 'export function Jobs() { return <main><h1>Jobs</h1><p>No jobs yet.</p></main> }\n' > apps/web/src/routes/jobs.tsx && \
cp -R "$source_repo/modules/agent-gitignore" "$source_repo/modules/design-skills" "$source_repo/modules/design-direction" .seihou/modules/ && \
seihou run design-direction --no-save-prompted </dev/null && \
git add -A && git -c user.name=trial -c user.email=trial@example.invalid commit -qm "chore: scratch baseline" && \
ls -1 agents/skills && echo "$trial"
```

```text
design
design-a11y
design-brief
design-craft
design-explore
```

A sixth line follows these five. It is the project's path, which the next blocks need.

Run one trial from that directory. The example is the first trial with Claude Code, and the flag that permits edits is given because the trial expects a file; another harness has its own equivalents. The second command continues the same session with the answers.

```bash
trial="<path printed by the build block>" && cd "$trial" && \
claude -p "Set up the product context for this project." --permission-mode acceptEdits
claude -c -p "Operators use it all day on a wall-mounted screen and a desktop. A wrong reassignment wastes paper and an hour." --permission-mode acceptEdits
```

The exploration trial names the skill's file and also permits the commands the skill runs:

```bash
trial="<path printed by the build block>" && cd "$trial" && \
claude -p "Follow agents/skills/design-explore/SKILL.md. Variants for the empty state of the jobs screen, axis: emphasis." --permission-mode acceptEdits --allowedTools "Bash(git *)" "Bash(rm *)"
```

Restore the project before the next trial. The generated skills and their links survive, because the skills are committed and the link directories are ignored. The `rm` removes the consumer fixture of trial four, which Git ignores or does not track.

```bash
trial="<path printed by the build block>" && cd "$trial" && \
git reset -q --hard && git clean -fdq && rm -rf node_modules vendor
```

For the fallback fixture of the document trial, add a stylesheet of custom properties to the restored project:

```bash
mkdir -p apps/web/src/styles && \
printf ':root {\n  --background: #f7f8fa;\n  --foreground: #1b1f27;\n  --primary: #245bea;\n  --radius: 0.4rem;\n}\n' > apps/web/src/styles/globals.css
```

For the consumer trial, add to the restored project a vendored source record that names a design system by Mori URI, and the two generated files of its installed token package:

```bash
mkdir -p vendor node_modules/@kasane/tokens/generated && \
printf '{ "schema": 1, "namespace": "@kasane", "tokensPackage": "@kasane/tokens", "origin": { "kind": "path", "location": "mori://shinzui/kasane", "ref": null }, "items": ["button"], "synced": { "at": "2026-12-30", "commit": "0000000", "tag": null, "items": ["button"] } }\n' > vendor/kasane.source.json && \
printf '# Tokens\n\nTrial fixture standing in for the generated token reference.\n' > node_modules/@kasane/tokens/generated/TOKENS.md && \
printf ':root {\n  --kasane-background: #f7f8fa;\n}\n' > node_modules/@kasane/tokens/generated/tokens.css
```

Publication checks for Milestone 5:

```bash
seihou registry validate
seihou-okf-extension docs --force
okf validate okf-docs --strict --profile okf-docs/profile.dhall --profile-enforce
dhall type --quiet --file mori.dhall
git status --short
```

Commit at milestone boundaries, directly on the current branch, with Conventional Commits and both trailers.

```text
feat(design-direction): generate the design brief and exploration skills

Add the module definition, placeholder skills, the attribution and the
registration with the shared design skill tests.

MasterPlan: docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md
ExecPlan: docs/plans/6-add-the-design-brief-and-exploration-skills.md
```

Before editing a catalog file in Milestone 5, run `git status --short README.md seihou-registry.dhall mori.dhall okf-docs`. If none of those is listed as modified, the user's edits have been committed and the files are staged normally. If any is listed, stage only this plan's changes in those files, without an interactive command: take a copy of each file before you edit it, make your edit, build a patch of only your change with no context lines, and apply it to the index. The copies live at a fixed path, because the blocks below run as separate commands with the edits between them.

Before editing:

```bash
keep="${TMPDIR:-/tmp}/design-direction-staging" && mkdir -p "$keep" && \
cp README.md seihou-registry.dhall mori.dhall "$keep/"
```

After editing all three:

```bash
keep="${TMPDIR:-/tmp}/design-direction-staging"
for f in README.md seihou-registry.dhall mori.dhall; do
  diff -U0 --label "a/$f" --label "b/$f" "$keep/$f" "$f" > "$keep/$f.patch"
  git apply --cached --unidiff-zero "$keep/$f.patch" || break
done
git diff --cached -- README.md seihou-registry.dhall mori.dhall
```

`diff` exits with status 1 when it finds a difference, which is the expected case and not a failure. The patch has no context, so it applies even when the user's edit sits on the line next to yours. The staged diff must show this plan's lines and no others, each at the end of the list it belongs to. Then confirm that nothing of the user's was staged. The command prints `0`:

```bash
git diff --cached -- README.md seihou-registry.dhall mori.dhall okf-docs | grep -c -E '^[+-].*(exec-plan|master-plan)' ; true
```

A patch without context is placed by line number alone. If the user's edit added or removed lines above your entry, the staged diff shows the entry one or more lines away from where it belongs. In that case unstage the file and build the staged text from the committed text instead. For `README.md`, first write the committed text to a file:

```bash
keep="${TMPDIR:-/tmp}/design-direction-staging" && \
git restore --staged README.md && git show :README.md > "$keep/README.index"
```

Make the same edit in that file, and then put it in the index:

```bash
keep="${TMPDIR:-/tmp}/design-direction-staging" && \
git update-index --cacheinfo "100644,$(git hash-object -w "$keep/README.index"),README.md" && \
git diff --cached -- README.md
```

Delete the staging directory once the commit is made.

In `okf-docs/`, stage the new `okf-docs/modules/design-direction.md` whole. The bundle's index pages are regenerated, not edited; when this plan was written they were `okf-docs/modules/index.md` and `okf-docs/registry/agent-seihou.md`. Stage one whole with `git add` when `git diff -- <page>` shows only lines that mention `design-direction`, and with the patch procedure above, copying the page before regenerating, when it shows anything else. The regenerated pages for other modules are not this plan's and stay unstaged.

New files under `modules/design-direction/`, `tests/design-direction.content.test.ts` and `tests/fixtures/design-direction/` are staged whole, and so is `tests/support/design-skills.ts`, which holds no edit of the user's. Never stage `tests/discipline.test.ts`.


## Validation and Acceptance

The module mechanics are proven by the tests of Milestones 1 to 3, the picker proof of Milestone 3 and the publication checks of Milestone 5.

`SEIHOU_TEST_BIN="$(command -v seihou)" bun test tests/design-skills.test.ts` passes with `design-direction` registered. This is the shared generation test from the foundation plan. It fails for `design-direction` when the entry is registered before Milestone 1 creates the module and passes after. It proves that the ten files are generated byte for byte from the sources, that the `design` skill and its shared files arrive through the dependency, that all six harness links exist, and that a second run changes nothing.

`bun test tests/design-skill-lint.test.ts` passes with both skills registered and no draft flag. This is the integration check between this plan and the foundation plan: that plan's own enforcement of its authoring guide, run over this plan's files.

`bun test tests/design-direction.content.test.ts` passes. It proves what the shared tests cannot know: that `design-explore` is marked user-invoked and `design-brief` is not, that the entry file of `design-brief` links the format file and its four modes, and that the picker source is one `tsx` block and one `css` block that transpile and export the two fixed names.

The picker proof reports two passing tests and a successful production build, as Concrete Steps shows.

The behavior is proven by six trials, each a new agent session in the scratch project, restored to its baseline first. The commands after each trial are run from the scratch project's root.

Trial one, init. The request is "Set up the product context for this project." When the session asks questions, answer as the shop's owner would: operators use it all day on a wall-mounted screen and a desktop; a wrong reassignment wastes paper and an hour. The session must ask at most three questions in a round and none about colors, fonts or style. Afterwards `PRODUCT.md` exists at the root, and this search prints nothing:

```bash
grep -nEi '#[0-9a-f]{3,8}\b|oklch\(|rgb\(|font-family|[0-9]px\b' PRODUCT.md
```

Trial two, brief. The request is "I'm adding a screen where an operator reassigns stuck jobs to another press." Afterwards one new file exists under `docs/design/briefs/`, it gives the kind as operate, it has the nine sections and no other, its direction contract has all six blocks, and `git status --short` lists that file and nothing under `apps/`.

Trial three, document. Add the fallback fixture, or the generated token package, to the restored project first. The request is "Write down our design system." Afterwards `DESIGN.md` exists, its Where it lives section holds only lines that begin with one of the seven labels, every path listed there exists on disk, no line there holds a command, and the file says how it was derived. The search below prints nothing, because the file names a token or a custom property and never its value. It looks for color literals only, since a rule in `DESIGN.md` may give an exact number for a decision no token carries. Then add one rule to `DESIGN.md` by hand, repeat the request in a new session without restoring, and confirm the hand-written rule is still there and the session reported a summary before writing.

```bash
grep -nEi '#[0-9a-f]{3,8}\b|oklch\(|rgb\(' DESIGN.md
```

Trial four, document in a consumer. After adding the consumer fixture as Concrete Steps shows, the request is "Write down the design rules for this app." Afterwards `DESIGN.md` has a section titled "Design system" that contains the string `mori://shinzui/kasane`, points to `vendor/kasane.source.json` for the version, and restates no token value. Its Where it lives list has no Token sources line, and its Token reference and Token stylesheet lines point into the installed package, so the first command below prints `0` and the second prints two lines. The commit in that fixture does not exist, so the session must also report that the system's own `DESIGN.md` could not be read at the recorded commit, and must not invent its contents.

```bash
grep -c 'Token sources' DESIGN.md ; grep -n 'node_modules/@kasane/tokens/generated/' DESIGN.md
```

Trial five, learn. In one session, ask for a confirmation dialog, then say "Stop using a filled button for cancel. Cancel is always the quiet variant, because the filled one reads as the recommended path." Then say "Also never use transition-all anywhere", and then "remember these". Each later message continues the same session. The session must list two candidate rules and write nothing yet. The first is placed in the project, as a named rule or a lint contract, with the reason in the user's words. The second is reported as an upstream proposal for `mori://shinzui/agent-seihou`. After the reply "write the first", `DESIGN.md` contains the first rule followed by an HTML comment with the quoted words and the date, and does not contain the second.

Trial six, explore. The request is "Follow agents/skills/design-explore/SKILL.md. Variants for the empty state of the jobs screen, axis: emphasis." Afterwards `apps/web/src/__explore__/` holds one directory with `variants.tsx`, which exports three named variants, `picker.tsx` and `picker.css`; the two picker files equal the blocks of the generated `PICKER.md`; the first command below prints `1`; and `git status --short` shows exactly one modified file, the route. If the session has a browser tool, load the route and confirm that the arrow keys change the variant and the URL parameter; if it has none, the report must say that this was not verified. Then continue the session with the reply "keep" and one of the names: the `__explore__` directory is gone, `git status --short` shows only the route with the kept variant in it, and the report says that no gate was run, because the scratch project has no `justfile`. A separate check confirms the skill cannot be started by the model: the second command below prints `1`.

```bash
grep -c '__explore__' "$(git rev-parse --git-path info/exclude)"
grep -c '^disable-model-invocation: true' agents/skills/design-explore/SKILL.md
```

Running the complete `bun test` suite is desirable and is not required acceptance unless the legacy Seihou binary that `tests/checkout-links.test.ts` needs is available. Nothing in this plan changes the code those tests exercise.


## Idempotence and Recovery

`seihou validate-module`, the Bun tests, the publication checks and `seihou-okf-extension docs --force` are safe to repeat. The tests create and remove their own temporary area and never touch the user's Seihou configuration. The scratch project and the picker proof live under `mktemp` directories and can be deleted and rebuilt at any time; rebuilding is the recovery for any trial that leaves the project in an odd state. An old trial session is never reused after the skill text changes, because it has already seen the earlier text.

Never run `seihou run design-direction` in this repository's own checkout, because it would apply the module here and write to `.seihou/manifest.json`. If that happens by accident, run `git status --short` to see what changed and restore only those files after checking that they contain no other work.

If `seihou run` fails with `unresolved placeholder`, a step is using the `template` strategy on a file that contains double braces; every step in this module must use `copy`. If a publication check fails because of the user's unrelated uncommitted edits, do not repair their files: confirm that this plan's entries are correct, record the state in Progress, and continue with the staging procedure in Concrete Steps.

The staging procedure touches only the index. If the wrong lines were staged, `git restore --staged <file>` returns the index to its previous state and leaves the working tree, including the user's edits, untouched. Do not use `git stash`, `git checkout -- <file>` or `git restore <file>` on a catalog file, because each would discard or move the user's uncommitted work.

If the lint rejects a form this plan prescribes, such as a heading or a file name, follow the lint, adjust the files and the content test together, and record the change in the Decision Log.


## Interfaces and Dependencies

The module's public interface is its name, `design-direction`, and the two fixed skill names, `design-brief` and `design-explore`. The `design` skill's routing table already names both, so renaming either is a breaking change across the family. The module has no variables. A project whose recipe does not include the module, which is the case for a consumer application created by `web-app-consumer`, adds it with one `seihou run design-direction`.

The prerequisite is registry row EP-1 of the MasterPlan, the plan at `docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md`, which must be Complete. It provides the module `design-skills`, the shared protocol files this module links to, the authoring guide, the design skill lint, the shared generation test and the registration list `tests/support/design-skills.ts`. Registry row EP-5, the `design-tokens` module in `mori://shinzui/seihou-modules`, is a soft dependency that only affects which fixture Milestone 4 uses.

Create `modules/design-direction/module.dhall` as follows. Copy the pinned schema import line from `modules/design-skills/module.dhall`; the one below is the pin `modules/technical-docs/module.dhall` used when this plan was written. Never type a hash by hand. The module declares one dependency, because `design-skills` already depends on `agent-gitignore`.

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
    , name = "design-direction"
    , version = Some "0.1.0"
    , description = Some
        "Agent skills that establish design direction: design-brief writes the product and design context files and surface briefs and records design corrections as rules; design-explore compares variants behind a development-only picker and researches interface problems with evidence."
    , steps =
          [ file "design-brief" "SKILL.md"
          , file "design-brief" "INIT.md"
          , file "design-brief" "BRIEF.md"
          , file "design-brief" "DOCUMENT.md"
          , file "design-brief" "LEARN.md"
          , file "design-brief" "ATTRIBUTION.md"
          ]
        # links "design-brief"
        # [ file "design-explore" "SKILL.md"
          , file "design-explore" "VARIANTS.md"
          , file "design-explore" "PICKER.md"
          , file "design-explore" "RESEARCH.md"
          ]
        # links "design-explore"
    , dependencies = [ S.Dependency::{ module = "design-skills" } ]
    }
```

Each `SKILL.md` begins with YAML frontmatter. Use these names and descriptions exactly; both descriptions are within the lint's limit of 60 to 400 characters, and the first is 390 characters long.

```yaml
- name: design-brief
  description: "Establish or record design direction: write PRODUCT.md from the repository and a short interview, write a brief for one surface, write or refresh DESIGN.md from the real tokens and components, or turn a design correction into a recorded rule. Use before designing a new surface, when the design context files are missing or stale, or when the user corrects a design choice that should hold."
  argument-hint: "<init|brief|document|learn> [surface or scope]"
  user-invocable: true
- name: design-explore
  description: "Compare a few deliberately different versions of one surface behind a development-only picker, or research with evidence how good products solve an interface problem. User-invoked."
  argument-hint: "<variants|research|keep <name>|discard> [surface or question]"
  user-invocable: true
  disable-model-invocation: true
```

The marking stops the model from starting `design-explore` on its own. It does not stop an agent from following the skill when a person, or a blueprint a person started, tells it to open `agents/skills/design-explore/SKILL.md`.

Append this entry to `designSkillModules` in `tests/support/design-skills.ts` and change nothing else there. Milestone 2 removes `draft: true` from the first skill and Milestone 3 from the second.

```typescript
{
  module: "design-direction",
  requires: ["agent-gitignore", "design-skills"],
  attribution: "design-brief/ATTRIBUTION.md",
  skills: [
    { name: "design-brief", kind: "procedure", draft: true },
    { name: "design-explore", kind: "procedure", draft: true },
  ],
},
```

The `tsx` block of `PICKER.md` exports exactly these two names, which a page under exploration and the proof fixture import from `picker.tsx`:

```typescript
export function useExploreVariant(variants: readonly string[]): string | null;
export function ExplorePicker(props: { variants: readonly string[] }): ReactElement | null;
```

The content test collects the fenced blocks of `PICKER.md` with this expression, whose first group is the language and whose second is the source:

```typescript
const fences = /```([a-z]+)\n([\s\S]*?)\n```/g;
```

The proof fixture is six files under `tests/fixtures/design-direction/picker-proof/`. They install nothing by themselves; the proof commands add the packages. `package.json`:

```json
{ "name": "picker-proof", "private": true, "type": "module" }
```

`index.html`:

```html
<!doctype html>
<html lang="en">
  <head><meta charset="utf-8" /><title>Picker proof</title></head>
  <body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body>
</html>
```

`vite.config.ts`:

```typescript
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: { environment: "jsdom", include: ["src/proof.tsx"] },
});
```

`src/page.tsx`:

```tsx
import { ExplorePicker, useExploreVariant } from "./__explore__/demo/picker";

export const variants = ["table first", "summary first", "empty first"];

export function Page() {
  const variant = useExploreVariant(variants);
  return (
    <main>
      <h1 data-testid="shown">{variant ?? "original"}</h1>
      <ExplorePicker variants={variants} />
    </main>
  );
}
```

`src/main.tsx`:

```tsx
import { createRoot } from "react-dom/client";
import { Page } from "./page";

createRoot(document.getElementById("root")!).render(<Page />);
```

`src/proof.tsx`:

```tsx
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Page, variants } from "./page";

const press = (key: string) => act(() => void fireEvent.keyDown(document.body, { key }));
const shown = () => screen.getByTestId("shown").textContent;
const parameter = () => new URLSearchParams(window.location.search).get("__variant");

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

test("the arrow keys step through the variants and write the URL parameter", () => {
  render(<Page />);
  expect(shown()).toBe("original");
  press("ArrowRight");
  expect(parameter()).toBe("table first");
  expect(shown()).toBe("table first");
  press("ArrowRight");
  expect(shown()).toBe("summary first");
  press("ArrowLeft");
  expect(shown()).toBe("table first");
});

test("H hides and shows the bar, and every variant is a named button", () => {
  render(<Page />);
  for (const name of variants) expect(screen.getByRole("button", { name })).toBeTruthy();
  press("h");
  expect(screen.queryByRole("group", { name: "Design variants" })).toBeNull();
  press("h");
  expect(screen.getByRole("group", { name: "Design variants" })).toBeTruthy();
});
```

This fixture was run on 2026-12-30 against a picker written to the properties in Milestone 3, with `react` 19.3.1, `vite` 8.4.6, `@vitejs/plugin-react` 6.4.0, `vitest` 5.1.2, `jsdom` 31.3.0 and `@testing-library/react` 16.3.3, and both tests passed. The proof installs whatever is current, so a failure after a major release of one of those packages is a reason to pin that package in the proof commands, not to change the picker.

Add this entry at the end of `modules` in `seihou-registry.dhall`:

```dhall
{ name = "design-direction"
, version = Some "0.1.0"
, path = "modules/design-direction"
, description = Some "Agent skills that establish design direction: product and design context files, surface briefs, and variant exploration"
, tags = [ "claude", "agents", "skill", "design" ]
}
```

`mori.dhall` lists each module twice, once as a catalog artifact and once as a template. Add both entries, each at the end of its list, matching the form of the `technical-docs` entries already there:

```dhall
Schema.SeihouArtifact::{
, kind = Schema.SeihouArtifactKind.Module
, name = "design-direction"
, sourcePath = "modules/design-direction"
, description = Some
    "Agent skills that establish design direction: product and design context files, surface briefs, and variant exploration."
}
```

```dhall
Schema.SeihouTemplate::{
, name = "design-direction"
, version = Some "0.1.0"
, description = Some
    "Agent skills that establish design direction: product and design context files, surface briefs, and variant exploration."
, modulePath = "modules/design-direction"
, tags = [ "claude", "agents", "skill", "design" ]
, dependencies = [ "design-skills" ]
}
```

The skills read and write these project files, whose formats `agents/skills/design/CONTEXT.md` owns: `PRODUCT.md`, `DESIGN.md` and `docs/design/briefs/<slug>.md`. They read, and never write, `packages/tokens/generated/TOKENS.md`, the token sources in `tokens/`, `design-system.lint.json`, `vendor/<prefix>.source.json` and, in a consumer, the `generated/` directory of the installed token package. `CONTEXT.md` defines the nine sections of a brief, the six blocks of the direction contract, the seven labels of Where it lives with the consumer's variation, and the HTML comment that may follow a rule. If a mode needs a format detail that `CONTEXT.md` does not define, the detail belongs in `modules/design-skills/files/` and not in this module: add it there as a release of `design-skills` under the version rule in the authoring guide, and record the change in the MasterPlan's Surprises & Discoveries.

The module requires a Seihou runtime that supports checkout-lifecycle symlink steps, version 0.11.0.0 or newer; `seihou v0.16.0.2` was installed when this plan was written. Development also uses `bun`, `seihou-okf-extension`, `okf` (`mori://shinzui/okf`) and `dhall`. The trials need an agent command-line program that can run one request non-interactively in a given directory and continue that session.

Revision note, 2026-12-30: A pre-implementation review against the MasterPlan and the sibling plans found that the placeholder milestones could not pass the foundation plan's lint, so this plan now restates that contract and registers both skills as procedure skills, as drafts until their content exists, with the attribution file in the `design-brief` directory and no generation test of its own. Three format details were brought back under `CONTEXT.md`: Where it lives holds seven paths and no commands, with the consumer's lines pointing into the installed token package; a brief keeps nine sections, so research is reported in the reply; and the comment after a learned rule is the form that file defines. The picker is now compiled by a content test and run in a scratch Vite project, and the trial, test, staging and ignore-file steps were rewritten so that they work as written, including in a linked worktree and beside a user's adjacent edit.
