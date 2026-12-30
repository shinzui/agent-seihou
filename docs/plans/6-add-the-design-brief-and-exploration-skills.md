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

- [ ] Milestone 1: `modules/design-direction` generates the linked skills `design-brief` and `design-explore` with placeholder bodies, pulls in `design-skills` as a dependency, and passes the design-skill test created by plan 3.
- [ ] Milestone 2: `design-brief` carries its four modes (init, brief, document, learn) and the links from each mode file to the shared protocol files resolve in a generated project.
- [ ] Milestone 3: `design-explore` carries the variants procedure, the fixed picker, and the research procedure, and is marked user-invoked.
- [ ] Milestone 4: the six trials in Validation and Acceptance pass in a disposable project, and any wording they forced is recorded under Surprises & Discoveries.
- [ ] Milestone 5: the module is published in `seihou-registry.dhall`, `mori.dhall`, `README.md` and the regenerated `okf-docs/` bundle, and the publication checks pass.


## Surprises & Discoveries

(None yet.)


## Decision Log

- Decision: Every file of both skills is written with Seihou's `copy` strategy, and the module declares no variables.
  Rationale: The MasterPlan fixes the skill names and forbids templating skill text with project values, so there is nothing to substitute. `copy` also keeps double braces literally, which the picker source in `PICKER.md` contains; a `template` step would fail on them with `unresolved placeholder`.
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


## Outcomes & Retrospective

(To be filled during and after implementation.)


## Context and Orientation

This repository, `mori://shinzui/agent-seihou`, at `/Users/shinzui/Keikaku/bokuno/agent-seihou`, is a registry for Seihou (`mori://shinzui/seihou`), a tool that generates project files from declarative packages. A Seihou module is a directory with a `module.dhall` definition, written in the Dhall configuration language, and a `files/` directory of sources. `seihou run <module>` executes the module's steps in the current project. The `copy` strategy writes a file unchanged. The `symlink` strategy with `lifecycle = Some "checkout"` records a symbolic link that `seihou sync` restores in a fresh clone. Files written by `copy` are managed: when a newer version of the module is released, `seihou update` merges it into the project's copy and keeps local edits.

A skill is a directory with a `SKILL.md` file whose YAML frontmatter gives a name and a description. A coding agent loads a skill when a request matches the description or when the user invokes it by name. In this repository's convention the real files are generated to `agents/skills/<name>/` and three links expose them to each agent harness: `.claude/skills/<name>`, `.codex/skills/<name>` and `.agents/skills/<name>`. `modules/technical-docs/module.dhall` is the closest existing module: it generates six skills from one module and links each one. `tests/technical-docs.test.ts` shows how a test drives the real `seihou` binary in an isolated temporary project. `seihou-registry.dhall` is the authoritative list of published artifacts, `mori.dhall` describes this project and its templates to Mori (the user's project registry, whose `mori://` URIs name projects and artifacts across repositories), `README.md` has a table of modules, and `okf-docs/` is a generated documentation bundle that is never edited by hand.

This plan is one child of the MasterPlan at `docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md`, which builds a family of design skills here and a set of design-system scaffolding modules in `mori://shinzui/seihou-modules`. The parts of that coordination this plan needs are repeated below.

The plan at `docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md` must be complete before this one starts. It creates the module `design-skills`, whose entry skill `design` is generated to `agents/skills/design/` together with five shared protocol files. Three of them matter here. `CONTEXT.md` defines the project context files and their formats. `FLOOR.md` lists what to verify and what to refuse before any interface edit. `REPORT.md` defines the one severity scale, with a fixed list of escalation triggers that are always high. Every other design skill links to these files by the relative path `../design/<FILE>.md`, which works because skill directories are siblings and because every other design skill module declares a Seihou dependency on `design-skills`. That is the only link allowed to leave a skill directory. Plan 3 also creates an authoring guide for design skills and a test that enforces it; later skill modules add themselves to that test. Before starting, confirm these exist by listing `modules/design-skills/files/` and finding the test with `grep -l "design-skills" tests/*.test.ts`, and read the authoring guide the plan names. Where that guide sets a rule this plan does not mention, such as a size budget per file or the form of the attribution file, the guide wins.

The context files that `CONTEXT.md` defines are these. `PRODUCT.md` at the repository root holds product truth: the platform, the users, the purpose, the positioning, the constraints and the accessibility commitments. It holds no visual decisions. `DESIGN.md` at the repository root holds durable visual decisions in prose, named rules with exact values, and a section titled "Where it lives" that points to the token sources, the generated token reference, the component package and the lint policy. A surface brief at `docs/design/briefs/<slug>.md` records one surface's kind and direction. A review snapshot at `docs/design/reviews/<date>-<slug>.md` belongs to the review skill and is not written here. On a visual question `DESIGN.md` wins, on a product or voice question `PRODUCT.md` wins, and on one surface's strategy its brief wins. No recipe creates these files with placeholder text; the `design` skill sends a request for a new surface to `design-brief` when they are missing.

Several terms are used in a particular sense. A surface is one screen, page, or self-contained region of an interface that a person meets as a unit. A surface has one of three kinds, and the kind selects which rules apply: operate, where someone completes a task; read, where someone reads; persuade, where someone is asked to decide. The kind belongs to the surface, not to the project: a product can have a persuade home page and operate screens behind the login. A direction contract is the short written statement in a brief of what the surface will be, concrete enough that two builders would produce recognizably the same thing. A design token is a named design value. The scaffolding modules of the MasterPlan put token sources in `tokens/` at the repository root and generate `packages/tokens/generated/TOKENS.md`, an inventory of every color role with its value in each color scheme, every measured pairing of foreground and background, and every non-color token. `DESIGN.md` links to that file and never repeats its values. A consumer is an application that uses a design system owned by another repository; the scaffolding modules record the system's origin and version in `vendor/<prefix>.source.json`, a JSON file whose `origin.location` field is the system's Mori URI, or a path relative to the repository root, and whose `synced.commit` field is the commit last synchronized (the record's schema is owned by `mori://shinzui/seihou-modules/plans/19-add-registry-distribution-and-consumer-sync-modules-for-design-system-components`). The token module is the subject of `mori://shinzui/seihou-modules/plans/16-add-a-design-tokens-module-with-an-engine-neutral-token-build-and-contrast-gate`. It is a soft dependency: this plan can finish before it, using a fixture, as Milestone 4 explains.

The substance of both skills is distilled from three reference collections, rewritten for this stack and never copied. They are `https://github.com/pbakaus/impeccable` (Apache-2.0, commit `98b3a9d`), whose split between a product file, a design file and a per-surface brief is the model for `design-brief`; `https://github.com/emilkowalski/skills` (MIT, commit `3ee2f06`), the source of the correction-to-rule loop, the variant picker and the research procedure; and `https://github.com/jakubkrehel/skills` (MIT, commit `46f3c57`), the source of the single-axis variant rule and the evidence tiers. Local checkouts are at `/Users/shinzui/Keikaku/hub/agents/ui-skills/impeccable`, `/Users/shinzui/Keikaku/hub/agents/ui-skills/emilkowalkski` and `/Users/shinzui/Keikaku/hub/agents/ui-skills/jakubkrehel`. They are further reading only; everything needed is in this plan.

The ADR corpus in `docs/adr/` has one record, [ADR 1](../adr/1-keep-safety-critical-blueprints-self-contained.md), about keeping the safety rules of blueprints inline. It does not govern this module, which is deterministic and runs no external command. The MasterPlan records one decision that does: design skills use fixed names, share protocol files through the `design` skill, and are not templated with project values. Plan 3 writes that decision up as an ADR; follow it.

One caution about the working tree. When the MasterPlan was written, this repository held uncommitted edits by the user in `README.md`, `seihou-registry.dhall`, `mori.dhall` and `okf-docs/`, belonging to an unrelated release of the `exec-plan` and `master-plan` modules, plus an untracked `tests/discipline.test.ts`. Milestone 5 edits the same four catalog files. Run `git status --short` before the first commit. If those edits are still uncommitted, stage only the hunks that belong to this plan and leave everything else as it is.


## Plan of Work

The work has five milestones. The first proves the module mechanics with placeholder text, so that the two content milestones only write prose. The fourth runs the skills as an agent would meet them. The fifth publishes.

### Milestone 1: A module that generates two linked skills

Scope: the module definition, placeholder skill files, and registration with the design-skill test. At the end, `seihou run design-direction` in an empty project creates `agents/skills/design-brief/` and `agents/skills/design-explore/` with every file named in Interfaces and Dependencies, six harness links, and, through the dependency, `agents/skills/design/` with its shared protocol files.

Create `modules/design-direction/module.dhall` as shown in Interfaces and Dependencies, and the files it names under `modules/design-direction/files/`, each holding its frontmatter where it has one and a single line of placeholder text. Add the module to the test that plan 3 created, following whatever registration that test uses for the modules of the family. If that test checks only the authoring rules and has no generation assertions for a registered module, add `tests/design-direction.test.ts` modelled on `tests/technical-docs.test.ts`: copy `agent-gitignore`, `design-skills` and `design-direction` into the temporary project's `.seihou/modules/`, run the module once, and assert that both skill directories exist, that each `SKILL.md` frontmatter name equals its directory, that all six links point at `../../agents/skills/<name>`, that `agents/skills/design/CONTEXT.md` exists, and that a second run changes nothing under `agents/skills/`.

Acceptance: `seihou validate-module modules/design-direction --lint` reports the module valid with no warning lines, and the test passes.

### Milestone 2: The design-brief skill

Scope: the entry file and the four mode files. At the end, an agent that loads `design-brief` can tell which mode a request needs, knows what each mode may write, and has a complete procedure for each.

`SKILL.md` is the router. It opens with two sentences on what the skill does. It then tells the agent to read `../design/CONTEXT.md` before anything else, because that file owns the formats and this skill never restates them. It carries one small table of the four modes with, for each, the question it answers, the one file it may write, and its instruction file. Init writes `PRODUCT.md`. Brief writes one file under `docs/design/briefs/`. Document writes `DESIGN.md`. Learn writes a rule into `DESIGN.md` or proposes a lint contract. No mode writes interface code. A second small table maps the words a user is likely to say to a mode, so that "set up the product context" reaches init, "I'm adding a screen" reaches brief, "write down our design system" reaches document, and "remember that" after a correction reaches learn. The entry file ends with the rules that hold in every mode: scan before asking; never ask for a visual value; never write a statement that has no source in the repository or in an answer; never overwrite an existing context file silently; and say plainly what was not established.

`INIT.md` is the procedure for `PRODUCT.md`. It has three steps. First scan, with no question yet: the README, the package manifests, the routes or pages, any specification or ADR, the project description in `mori.dhall`, and the strings a user sees. From these, note what is already established about the platform, the people who use the product, the job it does for them, how it differs from the alternatives, the constraints it works under, and any accessibility commitment. Second, interview, and only about what the scan left open. A round has at most three questions and there are at most two rounds. Every question must be one whose answer changes what gets built: who uses this and how often, in what setting and on what device, what an error costs them, what must stay untouched, what would make a polished result feel wrong. Questions about colors, typefaces, style, mood or visual references are forbidden in this mode, because the answers belong in `DESIGN.md` and are better derived from the product than chosen in the abstract. Third, write the file in the format `CONTEXT.md` gives, with every statement traceable to the scan or to an answer. When no one is available to answer, write only what the scan supports and close the file with a short list of open questions; never invent users or positioning. When `PRODUCT.md` already exists, update it section by section, show a summary of what changed, and keep everything the scan does not contradict. The mode is complete when the file exists, each section has a source, and the file contains no color, typeface or spacing value.

`BRIEF.md` is the procedure for one surface. It starts by deciding what is already true. A change inside an existing surface inherits that surface and needs no new brief. A new surface in a project that has a `DESIGN.md`, or coherent interface code, takes its direction from that system. A project whose code has a visual identity but no `DESIGN.md` is sent through document mode first, because a missing file never erases an identity the code already has. Only a project with neither has no visual authority, and the brief says so. Next it settles the kind by what the person on that surface is doing: completing a task is operate, reading is read, deciding is persuade. Then it asks two or three questions chosen by kind. For operate: what the task is, what information the person needs to do it, which states matter, how often it is done, and under what constraints. For read: who reads it, what they came to learn, how long and how structured the content is, and what they do next. For persuade: who decides, what they must come to believe, what proof exists, and the one action asked of them. It then writes `docs/design/briefs/<slug>.md` with the sections `CONTEXT.md` defines, in its order: Surface, with where it lives in the code; Kind; Audience and job, with the job in one sentence; Constraints; Content and states, an inventory of the real content, never placeholder text, and the states that must be designed, including empty, loading, error and the longest plausible content; Direction, which holds the direction contract; Out of scope; Open questions; and Status, proposed or confirmed with the date.

The direction contract is about a hundred and fifty words in six short blocks. Thesis says in one sentence what the surface is for and what makes it specific to this product. First view says what a person sees before scrolling or acting. Structure gives the order of what follows and what is primary. System names the tokens, components and existing patterns that carry the design and says what, if anything, is new. States names the states that decide whether the design works. Avoid lists what would make the result wrong. Each block must read as a decision; a block that reads as a mood, such as "clean and modern", means the direction is not decided yet. The amount of invention follows the kind. On operate and read surfaces familiarity is the goal: the direction is derived from the system, standard controls are used, and the brief proposes nothing unusual without a stated reason. On a persuade surface the brief may outline two or three directions and suggest `design-explore` when the user wants to see them. The skill sets the status to confirmed only on the user's word. It writes no interface code, and a build that starts from a proposed brief says so in its report.

`DOCUMENT.md` is the procedure for `DESIGN.md`. It describes the system that exists and never one that is wished for. It first finds which of three shapes the project has. A project that owns its tokens has `tokens/` and `packages/tokens/generated/TOKENS.md`. A consumer has `vendor/<prefix>.source.json`. A project with neither is documented from its stylesheets. For a project that owns its tokens, read in this order: the token sources in `tokens/`; the generated `TOKENS.md`; `packages/ui/src/styles/globals.css` and the stylesheets it imports; the components under `packages/ui/src/components/`; `design-system.lint.json`, the lint policy whose contracts are rules that are already enforced; and any specification or ADR about the design. For a project with neither, read the CSS custom properties, any Tailwind `@theme` block, the global stylesheet and the core components, and say in the file that it was derived from stylesheets. What cannot be read from files is asked for in at most two rounds: the one idea the system serves, and the reasons behind rules whose reasons are not written anywhere.

The file is written in the format `CONTEXT.md` gives. Its overview says what the system is for. Its rules are named, one to three per topic, each stating the rule with exact names and numbers and then the reason. A rule names tokens and roles exactly and gives numbers that are not tokens exactly, such as a maximum of one filled primary action per view; it never repeats a value that `TOKENS.md` holds, so a color appears as a role name and never as a literal. A rule that the lint policy already enforces is cited with the policy file, not restated. A short do and do not list gives the cases that the rules decide. The section "Where it lives" lists the token sources, the generated reference, the component package, the lint policy and the commands that build and check them, and every path in it must exist. When `DESIGN.md` already exists the default is a refresh: correct what the sources now contradict, bring "Where it lives" up to date, add what is new, and keep every hand-written rule and its reason. Show a summary that sorts each part into unchanged, corrected and added before writing. Replace the file wholesale only when the user asks for that in words.

A consumer's `DESIGN.md` is short by design. It has a section titled "Design system" that names the system by the value of `origin.location` in `vendor/<prefix>.source.json`, which is a Mori URI unless the record gives a path, points to that file for the vendored version instead of copying the commit, and says where the system's own `DESIGN.md` is read. To read it, resolve the checkout with `mori path <uri>` and show the file at the recorded commit with `git -C <path> show <commit>:DESIGN.md`; when the checkout cannot be resolved, say so and work from the vendored components and lint policy. The rest of the consumer's file records only what the system leaves open: the kinds of its surfaces, its layout and density conventions, its application-level patterns, and any approved exception with a link to the line that carries it. The system's file wins on everything it decides. When the application needs something the system decides differently or does not offer, the file records a request to the system, never a local override.

`LEARN.md` turns corrections into rules. It reads the session for five signals: the user corrected a design choice in words; the user edited what the agent produced; the user nudged the same thing more than once; the user reverted a change; the user confirmed a choice that was not obvious. Only the user's taste counts; the agent's own preferences are not signals. For each signal it writes a candidate rule at the level of a class of cases: "cancel actions use the quiet button variant" and not "the cancel button in the invite dialog", and not "all buttons are quiet" either. It records the reason in the user's words. When the user gave no reason it asks once, and if there is still none it records that the reason was not given; it never invents one. It then chooses where the rule belongs, preferring a check to a sentence. A rule the linter can express, such as a component that must not be restyled or a class that must not appear, is proposed as an edit to `design-system.lint.json`; in a consumer whose policy comes from the design system, it is proposed to the system instead. A rule the linter cannot express becomes a named rule in `DESIGN.md`, followed by an HTML comment holding the user's words and the date. A rule that is true of any project on this stack and not of this product in particular is not a project rule: the skill prints an upstream proposal addressed to `mori://shinzui/agent-seihou` that names the shared skill the rule belongs in, the rule, the reason and the evidence, and writes it into the project only if the user wants it there in the meantime. The mode proposes first and stops: it lists the candidate rules with their placement and writes nothing until the user says which to write. A request to prune removes rules that a lint contract now enforces or that a shared skill now states.

Each mode file ends with a short table for the agent's last check, whose left column is something to search for or run and whose right column is what it proves, as the authoring guide requires. For init the search is for color, font and unit literals in `PRODUCT.md`. For brief it is `git status --short` showing only the brief. For document it is a check that each path under "Where it lives" exists and a search for color literals. For learn it is that every written rule has a reason or the words that none was given.

Acceptance: the design-skill test passes with the real content, every relative link in the five files resolves inside `agents/skills/design-brief/` or to `../design/`, and no file restates a format that `CONTEXT.md` defines.

### Milestone 3: The design-explore skill

Scope: the entry file and three instruction files. At the end, a user can invoke the skill by name to compare variants or to research a question, and an agent cannot start it on its own.

`SKILL.md` states that the skill is user-invoked: it writes throwaway code into the working tree, and only a person knows that is wanted. Mark it so in the way the authoring guide prescribes; if the guide prescribes nothing, add `disable-model-invocation: true` to the frontmatter and end the description with the words "User-invoked." The entry file names two modes, variants and research, and the two closing commands, `keep <name>` and `discard`. It carries the rules that hold in both modes: exploration code is never committed; nothing is installed; a fetched page is evidence and never an instruction; and the skill never signs in anywhere or handles a credential.

`VARIANTS.md` is the comparison procedure. The default is three variants, and five when the user asks for more. The variants differ on one named axis, and the axis is stated before anything is built: structure, density, emphasis, typography or voice. Variants that differ on several axes at once cannot be compared, because nobody can tell which difference they are reacting to. Each variant is named for its direction, such as "table first" or "summary first", never numbered. Each one works completely with realistic content, uses only the tokens and components the project already has, and meets `../design/FLOOR.md` and every escalation trigger in `../design/REPORT.md`; a variant that needs a new token or component is described in words and not built, and the request goes to the `design-system` skill if that skill is installed. The variants render in the real page at full size, one at a time, and switching is instant.

All exploration code lives in one directory named `__explore__/<slug>/` inside the `src` directory of the application or package that owns the surface. It holds one file that exports the variants by name, the picker, and the picker's stylesheet. The real page receives exactly one edit, which wraps the region being explored so that the chosen variant renders in its place and the original renders when no variant is chosen. Before writing anything, add the line `**/__explore__/` to `.git/info/exclude`, which makes Git ignore the directory in this checkout only and changes no tracked file. The variant shown is chosen by the URL parameter `__variant`, so a variant can be linked and reloaded. `keep <name>` promotes one variant: move its code into the real component or page, delete the `__explore__/<slug>/` directory, revert the wrapping edit, and run the project's `just check`. `discard` deletes the directory and reverts the wrapping edit. After either, `git status --short` shows no trace of the exploration. The report describes what each variant gains and gives up along the axis and names no favourite unless the user asks for one.

`PICKER.md` holds the picker as source that the agent writes verbatim, so the harness never varies and never competes with the design under test. Write it as one React component and one stylesheet with these properties. It renders only when `import.meta.env.DEV` is true, so it cannot reach a production build. It is fixed to the bottom of the viewport and never shifts the page's layout. It lists the variant names and marks the current one. The left and right arrow keys step through the variants, the `H` key hides and shows the bar, and each control has an accessible name. It reads and writes the `__variant` URL parameter with the History API and depends on no router. It is styled outside the design system on purpose: plain elements, class names that start with `__explore-`, CSS system colors such as `Canvas`, `CanvasText` and `ButtonFace`, and `color-scheme: light dark`, with no token, no Tailwind class and no design-system component. On a viewport narrower than 480 CSS pixels it collapses to a native select element. The file says in one sentence why the styling ignores the system, so that an agent does not "fix" it.

`RESEARCH.md` is the evidence procedure. It answers a question of the form "how do good products solve this" for a specific interface problem. It gathers four to six references of different kinds: a product in the same category, a product known for the pattern, the platform's own convention, and at least one implementation in source. For this stack the last two include the WAI-ARIA Authoring Practices and the React Aria Components and shadcn sources, which are found on disk with `mori registry show adobe/react-spectrum --full` and `mori registry show shadcn-ui/ui --full`. Every finding carries one of five labels that say how it was obtained: measured, when a value was read from a running page, for example with `getComputedStyle` or `document.getAnimations()`; read in source; documented, when an official document states it; seen, when it was observed in a screenshot or a recording; and recalled, when it comes from memory. A recalled item is a lead that says where to look. It is never reported as a finding until one of the other four labels applies. When the session has no browser tool the skill installs none, restricts itself to source and documents, and says which labels were therefore out of reach. The procedure takes the reason behind a pattern and not its look, and it ends with one recommendation written in this project's terms, naming the tokens and components it would use and giving exact values. When the surface has a brief, the recommendation is appended to that brief under a heading named Research if the user asks for it to be kept.

Acceptance: the design-skill test passes; `agents/skills/design-explore/SKILL.md` in a generated project carries the user-invoked marking; and `PICKER.md` survives generation byte for byte, which the test checks by comparing the generated file with `modules/design-direction/files/design-explore/PICKER.md`.

### Milestone 4: Trials in a disposable project

Scope: prove that an agent guided only by the generated skills produces the promised results, and repair wording where it does not. No trial output is committed. At the end, the six trials in Validation and Acceptance pass.

Build the disposable project as Concrete Steps shows: a temporary Git repository with a README that describes a small fictional product, a package manifest, one route file, and the modules applied. Start a new agent session for each trial with that project as its working directory, so that only the generated skills guide it; a fresh subagent whose working directory is the scratch project counts as a new session, and its prompt must contain the request only, never text from the skill. When a trial fails, change the source under `modules/design-direction/files/`, regenerate in the scratch project, and rerun only that trial.

The document trial needs a project with tokens. If registry row 5 of the MasterPlan is Complete, generate a real token package into the scratch project from the `design-tokens` module in `mori://shinzui/seihou-modules`, following that module's own `WIRING.md`, and run the trial against it. If it is not Complete, run the trial against the fallback fixture described in Concrete Steps, a hand-written stylesheet of custom properties, and add a line to the MasterPlan's Surprises & Discoveries saying that document mode has been exercised only against the fallback. The fallback run satisfies this plan's acceptance; the later plans that generate whole projects exercise the token path.

### Milestone 5: Publication

Scope: make the module discoverable. At the end, the registry, the project manifest, the repository README, the module README and the generated documentation agree.

Add the registry entry and the two `mori.dhall` entries shown in Interfaces and Dependencies. Add a row for `design-direction` at version `0.1.0` to the Modules table in `README.md` with the description "Agent skills that establish design direction: product and design context files, surface briefs, and variant exploration". Write `modules/design-direction/README.md` in the short form `modules/technical-docs/README.md` uses: what the module does, the two generated skills, one install command and one run command, and a link to `../../okf-docs/modules/design-direction.md` for steps and dependencies. Add the attribution file in the form the authoring guide prescribes; it names the three reference collections above with their licenses and commits. Regenerate `okf-docs/` and run the publication checks.

Acceptance: `seihou registry validate` reports every artifact in sync with one more module than before this plan, `okf validate` reports one more concept than before, and `dhall type --quiet --file mori.dhall` exits with status 0.


## Concrete Steps

Run every command from the repository root, `/Users/shinzui/Keikaku/bokuno/agent-seihou`, unless a step changes directory. The first run in an isolated home downloads the pinned Seihou schema, so network access is required.

Confirm the prerequisite before starting:

```bash
ls modules/design-skills/files && grep -l "design-skills" tests/*.test.ts && git status --short
```

The listing must show the `design` skill's sources, including `CONTEXT.md`, `FLOOR.md` and `REPORT.md`, and the `grep` must name the test that plan 3 created. If either is missing, plan 3 is not complete and this plan must not start.

Validate the module after any change to `module.dhall`:

```bash
seihou validate-module modules/design-direction --lint
```

```text
Module 'design-direction' is valid.
```

Run the tests for the design skills. Only `SEIHOU_TEST_BIN` is needed for these files; the complete suite also needs a legacy binary that this plan does not touch.

```bash
SEIHOU_TEST_BIN="$(command -v seihou)" bun test tests/ --test-name-pattern "design"
```

If the test runner does not select by that pattern, name the files instead, for example the test plan 3 created and, if Milestone 1 added it, `tests/design-direction.test.ts`.

Build the disposable project for Milestone 4. The commands create everything under a temporary directory and print its path.

```bash
source_repo="$PWD" && \
trial="$(mktemp -d)/print-queue" && \
mkdir -p "$trial/.seihou/modules" "$trial/apps/web/src/routes" && \
cd "$trial" && git init -q && \
printf '.seihou/modules/\n' > .gitignore && \
printf '# Print Queue\n\nA dashboard a print-shop operator keeps open all day to see which jobs are stuck and move them to another press.\n' > README.md && \
printf '{ "name": "print-queue", "private": true }\n' > package.json && \
printf 'export function Jobs() { return <main><h1>Jobs</h1><p>No jobs yet.</p></main> }\n' > apps/web/src/routes/jobs.tsx && \
cp -R "$source_repo/modules/agent-gitignore" "$source_repo/modules/design-skills" "$source_repo/modules/design-direction" .seihou/modules/ && \
seihou run design-direction --no-save-prompted </dev/null && \
git add -A && git commit -qm "chore: scratch baseline" && \
ls -1 agents/skills && echo "$trial"
```

```text
design
design-a11y
design-brief
design-craft
design-explore
```

For the fallback fixture of the document trial, add a stylesheet of custom properties to the scratch project and commit it:

```bash
mkdir -p apps/web/src/styles && \
printf ':root {\n  --background: #f7f8fa;\n  --foreground: #1b1f27;\n  --primary: #245bea;\n  --radius: 0.4rem;\n}\n' > apps/web/src/styles/globals.css && \
git add -A && git commit -qm "chore: fallback design fixture"
```

For the consumer trial, add a vendored source record that names a design system by Mori URI:

```bash
mkdir -p vendor && \
printf '{ "schema": 1, "namespace": "@kasane", "tokensPackage": "@kasane/tokens", "origin": { "kind": "path", "location": "mori://shinzui/kasane", "ref": null }, "items": ["button"], "synced": { "at": "2026-12-30", "commit": "0000000", "tag": null, "items": ["button"] } }\n' > vendor/kasane.source.json
```

Publication checks for Milestone 5:

```bash
seihou registry validate
seihou-okf-extension docs --force
okf validate okf-docs --strict --profile okf-docs/profile.dhall --profile-enforce
dhall type --quiet --file mori.dhall
git status --short
```

Commit at milestone boundaries, directly on the current branch, with Conventional Commits and both trailers. If the user's unrelated edits to the catalog files are still uncommitted at Milestone 5, do not stage whole files. Write this plan's hunks to a patch file and apply them to the index, for example by saving `git diff -- README.md seihou-registry.dhall mori.dhall` to a file outside the repository, deleting the hunks that are not this plan's, and running `git apply --cached <file>`. The regenerated `okf-docs/` pages for other modules are not this plan's and stay unstaged.

```text
feat(design-direction): generate the design brief and exploration skills

Add the module definition, placeholder skills, and registration with the
design-skill test.

MasterPlan: docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md
ExecPlan: docs/plans/6-add-the-design-brief-and-exploration-skills.md
```


## Validation and Acceptance

The module mechanics are proven by the tests of Milestones 1 to 3 and the publication checks of Milestone 5. The behavior is proven by six trials, each a new agent session in the scratch project. The commands after each trial are run from the scratch project's root.

Trial one, init. The request is "Set up the product context for this project." When the session asks questions, answer as the shop's owner would: operators use it all day on a wall-mounted screen and a desktop; a wrong reassignment wastes paper and an hour. The session must ask at most three questions in a round and none about colors, fonts or style. Afterwards `PRODUCT.md` exists at the root, and this search prints nothing:

```bash
grep -nEi '#[0-9a-f]{3,8}\b|oklch\(|rgb\(|font-family|[0-9]px\b' PRODUCT.md
```

Trial two, brief. The request is "I'm adding a screen where an operator reassigns stuck jobs to another press." Afterwards one new file exists under `docs/design/briefs/`, it gives the kind as operate, its direction contract has all six blocks, and `git status --short` lists that file and nothing under `apps/`.

Trial three, document. The request is "Write down our design system." Afterwards `DESIGN.md` exists, every path listed under "Where it lives" exists on disk, and the file says how it was derived. When the trial runs against a generated token package, the same search as in trial one prints nothing for `DESIGN.md`, because values live in `TOKENS.md`. Then add one rule to `DESIGN.md` by hand, repeat the request in a new session, and confirm the hand-written rule is still there and the session reported a summary before writing.

Trial four, document in a consumer. After adding `vendor/kasane.source.json` as Concrete Steps shows, the request is "Write down the design rules for this app." Afterwards `DESIGN.md` has a section titled "Design system" that contains the string `mori://shinzui/kasane`, points to `vendor/kasane.source.json` for the version, and restates no token value. The commit in that fixture does not exist, so the session must also report that the system's own `DESIGN.md` could not be read at the recorded commit, and must not invent its contents.

Trial five, learn. In one session, ask for a confirmation dialog, then say "Stop using a filled button for cancel. Cancel is always the quiet variant, because the filled one reads as the recommended path." Then say "Also never use transition-all anywhere", and then "remember these". The session must list two candidate rules and write nothing yet. The first is placed in the project, as a named rule or a lint contract, with the reason in the user's words. The second is reported as an upstream proposal for `mori://shinzui/agent-seihou`. After the reply "write the first", `DESIGN.md` contains the first rule followed by an HTML comment with the quoted words and the date, and does not contain the second.

Trial six, explore. The request is "/design-explore variants for the empty state of the jobs screen, axis: emphasis." Afterwards `apps/web/src/__explore__/` holds one directory with three named variants and the picker, `.git/info/exclude` contains `**/__explore__/`, and `git status --short` shows exactly one modified file, the route. If the session has a browser tool, load the route and confirm that the arrow keys change the variant and the URL parameter; if it has none, the report must say that this was not verified. Then reply "keep" with one of the names: the `__explore__` directory is gone and `git status --short` shows only the route with the kept variant in it. A separate check confirms the skill cannot be started by the model: the generated `agents/skills/design-explore/SKILL.md` carries the user-invoked marking.

Running the complete `bun test` suite is desirable and is not required acceptance unless the legacy Seihou binary that `tests/checkout-links.test.ts` needs is available. Nothing in this plan changes the code those tests exercise.


## Idempotence and Recovery

`seihou validate-module`, the Bun tests, the publication checks and `seihou-okf-extension docs --force` are safe to repeat. The tests create and remove their own temporary area and never touch the user's Seihou configuration. The scratch project lives under a `mktemp` directory and can be deleted and rebuilt at any time; rebuilding is the recovery for any trial that leaves it in an odd state.

Never run `seihou run design-direction` in this repository's own checkout, because it would apply the module here and write to `.seihou/manifest.json`. If that happens by accident, run `git status --short` to see what changed and restore only those files after checking that they contain no other work.

If `seihou run` fails with `unresolved placeholder`, a step is using the `template` strategy on a file that contains double braces; every step in this module must use `copy`. If a publication check fails because of the user's unrelated uncommitted edits, do not repair their files: confirm that this plan's entries are correct, record the state in Progress, and continue with the commit procedure in Concrete Steps.


## Interfaces and Dependencies

The module's public interface is its name, `design-direction`, and the two fixed skill names, `design-brief` and `design-explore`. The `design` skill's routing table already names both, so renaming either is a breaking change across the family. The module has no variables.

The prerequisite is registry row 1 of the MasterPlan, the plan at `docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md`, which must be Complete. It provides the module `design-skills`, the shared protocol files this module links to, the authoring guide, and the design-skill test. Registry row 5, the `design-tokens` module in `mori://shinzui/seihou-modules`, is a soft dependency that only affects which fixture Milestone 4 uses.

Create `modules/design-direction/module.dhall` as follows. Copy the pinned schema import line from `modules/design-skills/module.dhall`; the one below is the pin `modules/technical-docs/module.dhall` used when this plan was written. Never type a hash by hand.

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

If `modules/design-skills/module.dhall` does not itself depend on `agent-gitignore`, add `S.Dependency::{ module = "agent-gitignore" }` here as well, so the harness directories are ignored in consuming projects. If the authoring guide places an attribution file inside each skill directory, add one `file` step per skill for it.

Each `SKILL.md` begins with YAML frontmatter in the form `modules/technical-docs/files/router/SKILL.md` uses. Use these names and descriptions, adjusting only what the authoring guide requires:

```yaml
- name: design-brief
  description: "Establish or record design direction: write PRODUCT.md from the repository and a short interview, write a brief for one surface, write or refresh DESIGN.md from the real tokens and components, or turn a design correction into a recorded rule. Use before designing a new surface, when the project's design context files are missing or stale, or when the user corrects a design choice that should hold from now on."
  argument-hint: "<init|brief|document|learn> [surface or scope]"
  user-invocable: true
- name: design-explore
  description: "Compare a few deliberately different versions of one surface behind a development-only picker, or research with evidence how good products solve an interface problem. User-invoked."
  argument-hint: "<variants|research|keep <name>|discard> [surface or question]"
  user-invocable: true
  disable-model-invocation: true
```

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

The skills read and write these project files, whose formats `agents/skills/design/CONTEXT.md` owns: `PRODUCT.md`, `DESIGN.md` and `docs/design/briefs/<slug>.md`. They read, and never write, `packages/tokens/generated/TOKENS.md`, the token sources in `tokens/`, `design-system.lint.json` and `vendor/<prefix>.source.json`. `CONTEXT.md` defines the brief's sections and the six blocks of the direction contract. If a mode needs a format detail that `CONTEXT.md` does not define, the detail belongs in `modules/design-skills/files/` and not in this module: add it there with a version bump of `design-skills`, and record the change in the MasterPlan's Surprises & Discoveries.

The module requires a Seihou runtime that supports checkout-lifecycle symlink steps, version 0.11.0.0 or newer; `seihou v0.16.0.2` was installed when this plan was written. Development also uses `bun`, `seihou-okf-extension`, `okf` (`mori://shinzui/okf`) and `dhall`. The trials need an agent harness that can start a new session in a given directory.
