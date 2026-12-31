---
id: 4
slug: add-the-motion-design-skill
title: "Add the motion design skill"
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
      note: "Pre-implementation review applied: sources under files/design-motion/, content split into nine files within budget, draft domain-skill registration, content test in place of a generation test, base.css reduced-motion split"
    - model: "claude-opus-5-6"
      harness: "claude-code"
      at: 2026-12-31T02:05:03Z
      mode: "implement"
      note: "Implementing EP-2: module design-motion"
---

# Add the motion design skill

This ExecPlan is a living document. The sections Progress, Surprises & Discoveries,
Decision Log, and Outcomes & Retrospective must be kept up to date as work proceeds.
If durable project context changes, update or create ADRs in docs/adr/ in the same change.
Record friction met while implementing in the friction-log bundle as it occurs (see FRICTION.md).
Implement this plan from its first milestone to its last without stopping for confirmation
between milestones. Pause only for something that needs the user's judgment, such as a
material deviation from this plan.


## Purpose / Big Picture

None of the user's interface projects has written rules for motion. Overlays animate with whatever the upstream component shipped, durations are bare numbers, and nothing tells an agent when an interface should not move at all. When an agent is asked to "add an animation", it reaches for a JavaScript animation library and long durations, because that is what most published guidance assumes.

After this plan, a project can install one Seihou module, `design-motion`, and get an agent skill of the same name. The skill first decides whether a change should animate, using how often the person will see it and what the motion is for. When the answer is yes, it builds the motion the way this stack wants it: CSS transitions on the state attributes that React Aria Components already sets, durations and easing curves taken from the project's design tokens, movement removed for people who ask for reduced motion, and a JavaScript animation library only as the last resort. It can also review existing motion and report what to delete, what to fix and what is missing.

You can see it working in three ways. Running `seihou run design-motion` in an empty Git project creates `agents/skills/design-motion/` with nine files and links it into the three harness directories. The repository's shared design skill tests pass with the module registered, and `bun test tests/design-motion.content.test.ts` passes. In a trial, an agent with the skill declines to animate a command palette and says why, builds a popover transition with `data-entering` and `data-exiting` and token variables, and finds at least eight of ten defects seeded in a fixture file.


## Progress

- [x] Milestone 1 (2026-12-30): the module `design-motion` generates a linked skill of nine files with placeholder bodies and a finished attribution file, depends on `design-skills`, is registered as a draft in `tests/support/design-skills.ts`, and the shared generation test passes for it after failing first. The generation test failed with four errors before the module existed and passed after.
- [x] Milestone 2 (2026-12-30): `SKILL.md` carries the calibration, the gate, the routing and its closing check table within 6,000 bytes; `VALUES.md` carries the tokens, the curves and the element table; `RULES.md` carries the tool ladder, the property rules, the reduced-motion rule and the never-ship table; and `tests/design-motion.content.test.ts` passes.
- [x] Milestone 3 (2026-12-30): `ENTER-EXIT.md`, `CHOREOGRAPHY.md`, `GESTURES.md` and `PERFORMANCE.md` are written, each with its closing check table, and every React Aria Components claim in them has been checked against the local checkout. The RAC recheck on 2026-12-30 against 1.23.0 found every claim as written.
- [x] Milestone 4 (2026-12-30): `REVIEW.md`, the module README and the review fixture are written, the draft flag is removed, and the design skill lint passes in full with every file inside its byte budget. `SKILL.md` has 4,717 bytes, the largest reference file 6,358, and the eight files 34,434 together.
- [x] Milestone 5 (2026-12-30): three behavior trials and one review trial pass in a disposable project, with evidence recorded in Outcomes & Retrospective. All four passed on the first run, and the review trial named ten of ten defects.
- [x] Milestone 6 (2026-12-30): the module is in `seihou-registry.dhall`, `README.md`, `mori.dhall` and `okf-docs/`, and the catalog checks pass.


## Surprises & Discoveries

- RAC waits only for animations in the `running` state on the document timeline (`packages/react-aria/src/utils/animation.ts`), so a scroll-driven animation on an overlay does not hold its unmount. The skill makes no claim that this contradicts.
- The stock sheet moves 2.5rem and fades, for 200 milliseconds with `ease-in-out`. The element table asks for the full size of the sheet on the sheet curve. That is a difference for the component workflow to settle when a design system adopts the sheet; it is not a correction to this skill.


## Decision Log

- Decision: Motion is one skill with one entry file and seven reference files, not several skills.
  Rationale: One of the three reference collections split its animation guidance across many small skills and later merged six of them into two others to stay usable. A single entry file that names which reference to load under which condition keeps the skill list short and loads only what a task needs.
  Date: 2026-12-30

- Decision: The entry file keeps only what every motion request needs: the calibration, the gate, the routing and a short closing check. The tokens, the curves and the element table live in `VALUES.md`, and the tool ladder, the property rules, the reduced-motion rule and the never-ship table live in `RULES.md`.
  Rationale: The design skill lint limits a `SKILL.md` to 6,000 bytes, a reference file to 9,000 and a skill directory to 48,000. The content first planned for the entry file came to about 13,000 bytes. The gate decides whether anything is built at all, so it stays in the file that is always loaded; values and rules are needed only once something is being built or reviewed.
  Date: 2026-12-30

- Decision: The starter durations are 120, 200, 320 and 500 milliseconds, named fast, base, slow and slower.
  Rationale: The references give 100 to 450 milliseconds for a dialog and 125 to 250 for a small overlay. Two of the three keep routine interface motion under 300 milliseconds, the user's projects are mostly task screens that are used all day, and the stock components ship 100 milliseconds. Four steps are few enough to choose between without thought. The 500 step exists only for an authored entrance on a persuasion page.
  Date: 2026-12-30

- Decision: The starter easing curves are a strong ease-out, `cubic-bezier(0.23, 1, 0.32, 1)`, a strong ease-in-out, `cubic-bezier(0.77, 0, 0.175, 1)`, and a sheet curve, `cubic-bezier(0.32, 0.72, 0, 1)`.
  Rationale: The references offer three different ease-out curves. This one is a standard named curve (quintic ease-out), reads as immediate at 120 milliseconds, and is less abrupt than the exponential alternative at 320. Tailwind's default `ease-out` is too weak to read as responsive at these durations.
  Date: 2026-12-30

- Decision: Press feedback is `scale: 0.97` on the fast step. Anchored overlays enter from `scale: 0.95` and dialogs from `0.97`.
  Rationale: The references give 0.96 and 0.97 for press, and 0.95 to 0.99 for entrances. 0.97 sits inside both press ranges. 0.95 is what the stock shadcn React Aria components already ship for anchored overlays, so they need no change. A dialog is a larger surface, and the same percentage moves more pixels, so it gets the smaller change.
  Date: 2026-12-30

- Decision: A stagger step is 40 milliseconds with at most 200 milliseconds of total delay on task and reading surfaces, and 80 milliseconds with at most 400 on persuasion surfaces. Items after the fifth share the fifth's delay.
  Rationale: The references give 30 to 80 milliseconds for product screens and 80 to 150 for marketing pages. One fixed step per surface kind is easier to apply and to review than a range.
  Date: 2026-12-30

- Decision: A custom drag commits when it is released past half of its travel, or at 500 pixels per second or more in the commit direction. A release at 200 pixels per second or more in the opposite direction cancels.
  Rationale: One reference collection contains three different velocity thresholds. The smallest, about 110 pixels per second, fires on a slow drag. 500 is a deliberate flick and matches that collection's own worked example.
  Date: 2026-12-30

- Decision: Motion measured against the viewport uses `svh` when the element is in the page flow and `dvh` only for a fixed overlay or an application shell that does not scroll at the document level.
  Rationale: The references say both "use dvh for an app shell" and "use svh for layout heights". The two agree once the cases are separated: a dynamic unit resizes in-flow content while browser chrome collapses, which is unrequested motion, and it is harmless where the document does not scroll.
  Date: 2026-12-30

- Decision: Keyframe animation is accepted for an overlay whose exit lasts no longer than the fast step. Anything that exits more slowly, follows a pointer, or can be toggled again at once uses transitions.
  Rationale: The stock components animate overlays with keyframe utilities at 100 milliseconds. A keyframe exit that is interrupted snaps to the open state, while a transition changes course from where it is. At 120 milliseconds the snap cannot be seen, so the stock components stay as they are and only the slower cases must be transitions.
  Date: 2026-12-30

- Decision: The recommended tooltip open delay is 400 milliseconds, and a delay of 0 is reported as low severity only on screens with adjacent tooltip triggers.
  Rationale: React Aria Components defaults to 1500 milliseconds, which feels unresponsive, and the stock component overrides that with 0, which makes tooltips flash as the pointer crosses a toolbar. React Aria Components already opens neighbouring tooltips at once during a 500 millisecond cooldown, so a moderate first delay costs little. Changing the wrapper default is a design-system decision, so the skill recommends and does not enforce.
  Date: 2026-12-30

- Decision: A JavaScript animation library is the last rung of the tool ladder and needs a recorded reason.
  Rationale: None of the user's fourteen interface projects installs one. React Aria Components exposes enter and exit state as attributes, and modern CSS covers the cases that used to need a library.
  Date: 2026-12-30

- Decision: Every file of the skill is installed with the `copy` strategy.
  Rationale: The MasterPlan forbids templating skill text with project values. The `template` strategy would also try to expand any `{{` in a code example.
  Date: 2026-12-30

- Decision: The skill asks for a reduced-motion gate only on a keyframe written by hand, on motion driven by script, and in a project whose stylesheet lacks the managed reduced-motion block. Defect seven of the review fixture is therefore script-driven motion.
  Rationale: Under that preference the managed `base.css` of the component package already limits which properties may transition and removes the travel, zoom, spin and blur of the `tw-animate-css` utilities. A gate demanded on every transition would report every stock component, which this plan otherwise leaves as it is. A seeded defect that holds with and without that stylesheet keeps the review trial meaningful in both kinds of project.
  Date: 2026-12-30

- Decision: The skill names the Tailwind utilities `duration-<name>` and `ease-<name>` itself.
  Rationale: The token package's Tailwind adapter defines exactly those forms from the motion tokens, and the generated token reference lists tokens and not utilities, so a reader cannot look the utility names up there.
  Date: 2026-12-30

- Decision: The module has no generation test of its own. It registers in `tests/support/design-skills.ts`, as a draft until Milestone 4, and adds `tests/design-motion.content.test.ts` for the strings the shared tests cannot know. `ATTRIBUTION.md` is written in full in Milestone 1.
  Rationale: The shared generation test already proves the file set, the links and a clean second run for every registered module, and a second copy of those assertions would drift. The content test reads source files and needs no Seihou binary. The attribution is short and its content is already known, so writing it first makes the registered attribution path valid from the first commit.
  Date: 2026-12-30

- Decision: A catalog file that still holds the user's uncommitted edits is staged from a patch with no context lines.
  Rationale: A patch with context is rejected when the user's edit sits on the line next to this plan's entry, because the context no longer matches what is committed. A patch without context applies there, and one look at the staged diff catches the remaining case, an edit that changed the number of lines above the entry.
  Date: 2026-12-30


## Outcomes & Retrospective

Completed on 2026-12-30. `seihou run design-motion` installs one skill of nine files, and four fresh agent sessions, run as `claude -p` in separate disposable projects, did what Purpose promised.

- Asked for "a nice opening animation" on the command palette, the session answered "My recommendation is not to add an opening animation", because the palette opens with a shortcut and is used constantly.
- Asked for a popover, it wrote transitions on `data-entering` and `data-exiting` with `--demo-duration-base`, `--demo-duration-fast` and `--demo-ease-out`, the origin from `--trigger-anchor-point`, and scale and translate inside the reduced-motion condition.
- Asked about a 600ms sidebar, it answered "Collapse in 200ms and expand in 320ms, both with your sheet curve", by token name.
- Asked to review the fixture, it named all ten seeded defects with lines, in the format of `REPORT.md`, and ended with Block.

No skill text changed because of a trial. The recipes have not been checked in a browser; the plan leaves that to the component package and the Kasane migration. No friction was recorded, and no new ADR was needed, because ADR 2 already covers how the module shares files.


## Context and Orientation

This repository, `agent-seihou`, is a Seihou registry. Seihou is the user's scaffolding tool. A Seihou module is a directory under `modules/` with a `module.dhall` definition and a `files/` directory, and `seihou run <module>` writes those files into a project. A file written by a module is managed: `seihou update` later merges a newer release into it and keeps local edits. `seihou-registry.dhall` at the repository root indexes every module.

An agent skill is a directory with a `SKILL.md` file that an agent harness, the program that runs the agent, loads on demand. `SKILL.md` starts with YAML frontmatter holding `name` and `description`; the harness shows the description to the model, which decides when to open the skill. Modules in this repository generate skills into `agents/skills/<name>/` and add three symbolic links, `.claude/skills/<name>`, `.codex/skills/<name>` and `.agents/skills/<name>`, so that three harnesses find the same files. `modules/technical-docs/module.dhall` is the closest existing module: it shows the copy step, the three `symlink` steps with `lifecycle = Some "checkout"`, the dependency declaration, and the pinned schema import on its first lines.

This plan is one child of the MasterPlan at `docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md`, where it is registry row EP-2. It depends on row EP-1, the plan at `docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md`, which must be complete before this work starts. From that plan this one uses five things, all fixed by the MasterPlan's Integration Points.

The first is the module `design-skills`, which generates the entry skill `design` and the skills `design-craft` and `design-a11y`. Every other design skill module, including this one, declares a Seihou dependency on it. `design-skills` in turn depends on `agent-gitignore`, the module that adds the three harness directories to a project's `.gitignore`, so this module declares only the one dependency.

The second is a set of shared protocol files generated to `agents/skills/design/`. `REPORT.md` defines the one severity scale (high, medium, low), a fixed list of escalation triggers that are always high, the finding table with the columns Severity, Area, Location, Before, After and Why, the parts of a report, and the two verdict words Block and Approve. Area is one of nine fixed values, and a motion finding uses the value `motion`. `MODERN-CSS.md` says which CSS features may be used and under what condition. `STACK.md` says how the stack is used and what React Aria Components already guarantees. `FLOOR.md` lists what to verify and refuse before any interface edit. `CONTEXT.md` describes the project context files. A design skill links to them with the relative path `../design/<FILE>.md`, which is the only link allowed to leave a skill directory.

The third is the authoring guide for design skills, `docs/guides/design-skill-authoring.md`, and the fourth is the set of tests that enforce it. The lint is `tests/support/design-skill-lint.ts`, run by `tests/design-skill-lint.test.ts`, and the generation test is `tests/design-skills.test.ts`. Both read the list of modules in `tests/support/design-skills.ts`. The rules they enforce on this module are restated here, so that the work conforms from its first milestone.

A module's sources are `modules/<module>/files/<skill>/<FILE>`, one directory per skill, and each file is copied to `agents/skills/<skill>/<FILE>`. A skill has one of three kinds, and `design-motion` is a domain skill. Its `SKILL.md` therefore has sections headed exactly `What counts as a finding`, `Before you finish` and `Reporting`, and every Markdown reference file has its own `Before you finish` section. Under that heading sits a two-column table with the header `Search for` and `Then check`, whose left cell is a code span to search for. `Reporting` is one sentence that links to `../design/REPORT.md`. `SKILL.md` introduces each reference file with a sentence that begins "Read" and gives the condition for loading it, and every file in the directory must be reachable by links from `SKILL.md`. A frontmatter description is one line of 60 to 400 characters. Markdown files have byte budgets: 6,000 for this `SKILL.md`, 9,000 for each reference file, and 48,000 for the skill directory. `ATTRIBUTION.md` is outside the budgets and the section rules. Each module ships one `ATTRIBUTION.md`, in its first skill directory, linked from the last line of that skill's `SKILL.md`. No skill file names a product of this workspace or a reference collection, except that `ATTRIBUTION.md` names the collections.

A later skill module registers by appending one entry to `designSkillModules` in `tests/support/design-skills.ts`: the module, the modules it requires, the attribution path, and each skill's name and kind. A skill that is still a placeholder is registered with `draft: true`, which limits the lint to structure and frontmatter, and the flag is removed before the plan completes. A later plan writes no generation test, because `tests/design-skills.test.ts` already proves, for every registered module, that the generated files equal the sources, that the three links exist, that every link resolves, and that a second run changes nothing. Content the lint cannot know, such as a string one file must carry, is asserted in `tests/<module>.content.test.ts`, which reads the module's source files and needs no Seihou binary. The lint is the authority on form: when it rejects something this plan prescribes, follow the lint and note the change in the Decision Log. On motion substance this plan decides.

The fifth is the fixed skill names. The entry skill's routing table already lists `design-motion` with the words "if installed", so this plan does not edit the `design` skill.

The stack the skill is written for is the following. React Aria Components, written RAC below, is Adobe's unstyled, accessible React component library; it is registered in Mori as `mori://adobe/react-spectrum`. Mori is the user's project registry: a `mori://` URI names a project or an artifact in another repository, and `mori path <uri>` prints where it is on disk. The projects use shadcn's React Aria base in the style named `aria-nova` (`mori://shadcn-ui/ui`), which wraps RAC components and styles them with Tailwind CSS version 4. A surface is one screen or page, and it has one of three kinds defined in `CONTEXT.md`: operate, where someone completes a task; read, where someone reads; persuade, where a page asks someone to decide.

Design tokens are named design values. The MasterPlan's token contract names motion tokens `--<prefix>-duration-<name>` and `--<prefix>-ease-<name>`, where the prefix is a word chosen per project, and it has the token build write a generated reference at `packages/tokens/generated/TOKENS.md`. The same build writes a Tailwind adapter that turns each duration token into the utility `duration-<name>` and each easing token into `ease-<name>`, so in a project that loads the adapter `ease-out` and `ease-in-out` carry the project's curves in place of Tailwind's. The reference lists tokens and not utilities, which is why the skill names those two utility forms itself. That build belongs to another child plan and may not exist in a given project yet. The skill therefore recommends a starter set and reads the real tokens from `TOKENS.md` when it exists.

Two more parts of a generated project matter to motion, and both belong to the component package, `packages/ui`, which another child plan creates. Its managed stylesheet `base.css`, imported by the global stylesheet `packages/ui/src/styles/globals.css`, carries a block for people who ask for reduced motion: under that preference it limits which properties may transition, so that changes of position, size and transform apply at once while color and opacity still fade, and it removes the travel, zoom, spin and blur of the enter and exit utilities of `tw-animate-css`, the package of keyframe utilities the stock components use. Its theme provider, the seed file that exports `ThemeProvider`, suppresses transitions for the frame in which it changes the color scheme, so a theme switch never animates every element.

The following facts about RAC were checked on 2026-12-30 against the local checkout of version 1.23.0, which `mori registry show adobe/react-spectrum --full` locates at `/Users/shinzui/Keikaku/hub/ui-libraries/react-aria-project/react-spectrum`. Paths are relative to that checkout; no artifact-level Mori URI exists for them yet. The implementer rechecks each one against the same checkout before writing it into a skill file, because the skill will be read long after this plan.

Overlays expose their animation state as attributes. `Popover`, `Tooltip`, `Modal`, `ModalOverlay` and `TabPanel` set `data-entering` while they enter and `data-exiting` while they leave, and `Popover` and `Tooltip` set `data-placement` (`packages/react-aria-components/src/Popover.tsx`, `Tooltip.tsx`, `Modal.tsx`, `Tabs.tsx`). With CSS transitions, `data-entering` is present for a single frame, so the transition itself must be declared on the default state (`packages/dev/s2-docs/pages/react-aria/styling.mdx`). On exit, RAC keeps the element mounted until the animations running on that element have finished and then removes it. It asks the element itself for its animations, not its descendants, so an exit animation that runs only on a child does not keep the overlay mounted. If the overlay is reopened while it exits, RAC returns it to the open state (`packages/react-aria/src/utils/animation.ts`).

`Popover` sets the custom properties `--trigger-anchor-point` and `--trigger-width`, and `Tooltip` sets `--trigger-anchor-point`. The disclosure panel gets `--disclosure-panel-width` and `--disclosure-panel-height`: pixel values while it opens or closes, `auto` once open, and the attribute `hidden="until-found"` after the closing animation ends (`packages/react-aria/src/disclosure/useDisclosure.ts`). `TabPanels`, the container of the panels and not the single `TabPanel`, gets `--tab-panel-width` and `--tab-panel-height`: `auto` at rest and pixel values while the selected tab changes, and only when that element's own transition names a size property (`packages/react-aria-components/src/Tabs.tsx`).

A tooltip opens after 1500 milliseconds by default and has a 500 millisecond cooldown. While the pointer moves from one tooltip to the next inside that cooldown, RAC opens the next at once and skips both the enter and the exit animation (`packages/react-stately/src/tooltip/useTooltipTriggerState.ts`, the `shouldSkipAnimation` flag read in `Tooltip.tsx`).

`data-hovered` is not set by touch, because RAC ignores the mouse events a browser emulates after a touch (`packages/react-aria/src/interactions/useHover.ts`). `Button` sets `data-pressed`, never while it is pending, and sets `data-pending` (`packages/react-aria-components/src/Button.tsx`). The package also exports `SelectionIndicator`, `SharedElementTransition` with `SharedElement`, and `Sheet` with `SheetOverlay`, `SheetBackdrop` and `SheetContent`; the sheet accepts `snapPoints` and uses a scroll-driven timeline where the browser supports one.

These facts about the stock `aria-nova` components were read in the local shadcn checkout at `/Users/shinzui/Keikaku/hub/ui-libraries/shadcn-ui-project/ui` (`mori://shadcn-ui/ui`; no artifact-level Mori URI exists for the files yet), in `apps/v4/registry/bases/aria/ui/` and `apps/v4/registry/styles/style-nova.css`. Overlays animate with keyframe utilities from the `tw-animate-css` package, written as `data-entering:animate-in data-entering:fade-in-0 data-entering:zoom-in-95` with matching `data-exiting:` classes and the bare duration `duration-100`. The popover sets its transform origin with `origin-(--trigger-anchor-point)`. The accordion panel is `h-(--disclosure-panel-height) overflow-clip transition-[height]`. The tooltip trigger wrapper sets `delay = 0`. The sheet is a `Modal` with translate transitions on `data-entering` and `data-exiting`. Toasts are drawn by Sonner, a third-party toast library that the stock `sonner.tsx` wraps.

These facts about Tailwind CSS were read in version 4.3.5. The `hover:` variant applies only inside `@media (hover: hover)`. `transition-transform` transitions `transform`, `translate`, `scale` and `rotate`, because Tailwind's scale and translate utilities set the individual properties. The variants `motion-safe:` and `starting:` and the utility `transition-discrete` exist. The default `ease-out` is `cubic-bezier(0, 0, 0.2, 1)` and the default transition duration is 150 milliseconds, until a theme overrides them. The token adapter described above is such a theme: with it `ease-out` and `ease-in-out` are the project's curves, while `ease-in` and `ease-linear` remain Tailwind's.

Status of CSS features is a different kind of fact. Whether `@starting-style`, `transition-behavior: allow-discrete`, `interpolate-size`, the `linear()` easing function, view transitions or scroll-driven animations may be used, and with what fallback, is governed by `MODERN-CSS.md` in the `design` skill, which sorts features by their Baseline status, the web platform's shared measure of how widely browsers support a feature. The motion skill never states a browser-support status itself. It names the feature and sends the reader to `../design/MODERN-CSS.md`. When this plan was reviewed, the foundation plan's list for that file covered every feature named here, the `sibling-index()` function included. For any feature the delivered file turns out to lack, the implementer verifies its status against current Baseline data at implementation time, adds it to `MODERN-CSS.md` in the `design-skills` module as a release of that module under the version rule in the authoring guide, and records the addition in the MasterPlan's Surprises & Discoveries, instead of asserting a status from memory.

Three reference skill collections informed the substance below. They are optional further reading and are never copied; every sentence in the skill is written fresh. They are `https://github.com/emilkowalski/skills` (MIT, read at commit `3ee2f06`), checked out at `/Users/shinzui/Keikaku/hub/agents/ui-skills/emilkowalkski`; `https://github.com/jakubkrehel/skills` (MIT, read at commit `46f3c57`), at `/Users/shinzui/Keikaku/hub/agents/ui-skills/jakubkrehel`; and `https://github.com/pbakaus/impeccable` (Apache-2.0, read at commit `98b3a9d`), at `/Users/shinzui/Keikaku/hub/agents/ui-skills/impeccable`. Their motion rules assume other component libraries and a JavaScript animation library, which is why they are rewritten.

No Architecture Decision Record governs motion. The one local record, `docs/adr/1-keep-safety-critical-blueprints-self-contained.md`, concerns blueprints and does not apply. The MasterPlan expects the foundation plan to record the rule that design skills share protocol files through the `design` skill; this plan follows that rule and adds no record of its own unless implementation changes it.

Every plan that adds a module edits four catalog files: `seihou-registry.dhall`, `README.md`, `mori.dhall` and the generated `okf-docs/` bundle. When the MasterPlan was written, the working tree held uncommitted edits by the user in those files and under `modules/exec-plan/` and `modules/master-plan/`, for an unrelated release of those two modules, plus an untracked `tests/discipline.test.ts`. Run `git status --short` before the first commit. If those edits are still uncommitted, stage only the changes that belong to this plan and leave the rest alone; Concrete Steps shows how to do that without an interactive command.


## Plan of Work

The work is six milestones. The first makes the module real and testable with placeholder text. The next three write the skill. The fifth proves the skill changes what an agent does. The sixth publishes the module in the repository's catalogs.

The skill is nine files, and each part of the content has one home. `SKILL.md` is the entry file: the calibration, the gate, the routing to the other files, a short closing check and the reporting sentence. `VALUES.md` holds what to use: how to find the project's motion tokens, the starter set, the utility names, how to pick a curve, and the element table. `RULES.md` holds how to build: the tool ladder, the property rules, the reduced-motion rule and the never-ship table. `ENTER-EXIT.md`, `CHOREOGRAPHY.md`, `GESTURES.md` and `PERFORMANCE.md` are the technique files, `REVIEW.md` is the procedure for existing motion, and `ATTRIBUTION.md` names the sources.

The split follows the byte budgets. `SKILL.md` may not exceed 6,000 bytes, each of the seven reference files 9,000, and the eight files together, not counting `ATTRIBUTION.md`, 48,000. Seven reference files at their limit would not fit the directory budget, so plan for about 5,800 bytes in `SKILL.md`, 4,500 in `VALUES.md`, 8,000 each in `RULES.md` and `ENTER-EXIT.md`, 5,200 in `CHOREOGRAPHY.md`, 5,300 in `GESTURES.md`, and 5,000 each in `PERFORMANCE.md` and `REVIEW.md`, which leaves about 1,200 spare. When a file will not fit, cut explanation before cutting a rule or a value, and do not move a part to another file without updating the routing in `SKILL.md`.

### Milestone 1: A module that generates the linked skill

Create `modules/design-motion/` with a `module.dhall` and nine files under `files/design-motion/`: `SKILL.md`, `VALUES.md`, `RULES.md`, `ENTER-EXIT.md`, `CHOREOGRAPHY.md`, `GESTURES.md`, `PERFORMANCE.md`, `REVIEW.md` and `ATTRIBUTION.md`. At this milestone each of the first eight holds its heading and one sentence. `SKILL.md` also has the real frontmatter shown in Interfaces and Dependencies and one link to each of the other eight files, with the link to `ATTRIBUTION.md` on its last line.

`ATTRIBUTION.md` is written in full now. It names the three reference collections with their addresses, their licenses and the commits read, says that the skill's text was written new for this stack and copies none of theirs, and names the React Aria Components documentation as the source of the facts about state attributes. The lint requires the three addresses and the words MIT and Apache-2.0 in it.

Write `module.dhall` as shown in Interfaces and Dependencies. Copy the schema import from the first lines of `modules/design-skills/module.dhall` exactly; never write a schema hash by hand. The module is named `design-motion`, has version `0.1.0`, declares no variables, and has one `copy` step per file from `design-motion/<FILE>` to `agents/skills/design-motion/<FILE>`, followed by three `symlink` steps with `lifecycle = Some "checkout"` whose source is `agents/skills/design-motion` and whose destinations are the three harness directories. It declares one dependency, on `design-skills`.

Register the module by appending the entry shown in Interfaces and Dependencies to `designSkillModules` in `tests/support/design-skills.ts`, with `draft: true`, and change nothing else in that file. Append the entry before creating the module directory and run the generation test once, so that it is seen to fail for `design-motion`; then create the module and run it again. Write no generation test for this module.

The milestone is accepted when `seihou validate-module modules/design-motion --lint` reports the module valid, the generation test `tests/design-skills.test.ts` fails for `design-motion` before the module exists and passes after, and `tests/design-skill-lint.test.ts` passes with the draft entry.

### Milestone 2: The entry file, the values and the rules

Write `SKILL.md`, `VALUES.md` and `RULES.md` under `modules/design-motion/files/design-motion/`. Tables are welcome inside the skill wherever they are named here.

`SKILL.md` has the frontmatter from Interfaces and Dependencies and the parts below, in this order. Three of its headings are fixed words, `What counts as a finding`, `Before you finish` and `Reporting`; every other heading states its point. The file must stay within 6,000 bytes, so each part is as short as its content allows.

The opening is two sentences on what the skill does. It tells the reader to load the `design` skill's `FLOOR.md` and the project context first if that has not happened in the session, and to state the surface kind before deciding anything.

Under `What counts as a finding` the file says which values are exact and which are starting points. Exact, and therefore findings when missed: a transition names its properties; nothing starts from a scale of zero; interface state never uses `ease-in`; durations and curves come from tokens; movement has the reduced-motion handling that `RULES.md` requires; something that can be interrupted uses a transition. Starting points, where a consistent project convention wins: the duration step chosen for an element, entrance scale, travel distance, and stagger step. It also says that "the motion here is already right" is a valid result, and that suggestions for new motion are capped at four per review.

The gate is the heart of the skill, and it has two tests. The first is frequency. Something seen a hundred times a day or started from the keyboard does not animate: command palettes, shortcuts, typing, arrow-key movement through a list, and the content of a tab. Something seen tens of times a day changes only color or opacity on the fast step, and a menu that is opened constantly opens without animation and may fade as it closes. Something occasional, such as a dialog, a sheet or a popover with content, gets standard motion. Only something rare or seen once, such as onboarding, the first content replacing an empty state, the end of a long task, or the first viewport of a persuade surface, may carry a longer authored moment. The second test is purpose. The motion must do one of five jobs: acknowledge an input, show where something came from or went, make a change of state noticeable, soften a jump in layout, or explain how something works. Explanation is for persuade surfaces and onboarding only, and delight is allowed only in the rare tier. If no job can be named, nothing is built. Two more rules belong to the gate. Content that someone is reading or acting on does not move for style, so numbers, charts and tables animate only to show a real change in value. The surface kind sets the budget: an operate surface gets feedback, state and continuity only, nothing on load, and nothing above the slow step; a read surface gets almost nothing beyond disclosures and overlays; a persuade surface gets one authored entrance in its first viewport and restrained reveals below it.

The routing part introduces each reference file with a sentence that begins "Read" and gives the condition for loading it. Read `VALUES.md` before choosing any duration, curve, scale or distance. Read `RULES.md` before writing or changing motion code, and whenever the choice of tool or reduced motion is in question. Read `ENTER-EXIT.md` before writing or changing any enter, exit, open or close motion. Read `CHOREOGRAPHY.md` when more than one element animates in the same moment, or for a view change, a shared element or a scroll effect. Read `GESTURES.md` for anything dragged, swiped or snapped, and for sheets. Read `PERFORMANCE.md` when motion stutters or before shipping motion on a long list. Read `REVIEW.md` when asked to review, audit, improve or remove motion.

Under `Before you finish` sits the entry file's own check table, with the header `Search for` and `Then check`. It holds the checks that apply to every motion change, and each reference file carries the checks of its own topic. Its rows are: `animate-` and `transition`, for a job from the gate and a frequency tier that allows motion; `onKeyDown`, for nothing animating on an action started from the keyboard; `animate-bounce`, `animate-ping`, `animate-pulse` and `infinite`, for a loop on an element that is always visible and for overshoot on an operate or read surface; and `duration-slower`, for an authored entrance on a persuade surface and nothing else.

`Reporting` is one sentence that links to `../design/REPORT.md` and says that motion findings use its scale, its table and its verdict words, with the area `motion`, and define none of their own. The last line of the file links to `ATTRIBUTION.md`.

`VALUES.md` opens with how to find the project's motion tokens. The reader opens the token reference, which is `packages/tokens/generated/TOKENS.md` in the standard layout and otherwise the path the project's `DESIGN.md` gives under Where it lives, and finds the duration and easing tokens by searching for the words `duration` and `ease`, without assuming the file's layout. If the file is missing, the reader searches the project's stylesheets for custom properties containing `duration` or `ease`. If the project has none, the reader uses the starter values in one place only, says in the report that motion tokens are missing, and names the `design-system` skill, if installed, as the way to add them. The skill never invents a token name in component code, and when a project's tokens use other names the reader maps them by value. The starter set is this, with `<prefix>` standing for the project's prefix:

```css
:root {
  --<prefix>-duration-fast: 120ms;
  --<prefix>-duration-base: 200ms;
  --<prefix>-duration-slow: 320ms;
  --<prefix>-duration-slower: 500ms;
  --<prefix>-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --<prefix>-ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --<prefix>-ease-sheet: cubic-bezier(0.32, 0.72, 0, 1);
}
```

The file then names the Tailwind utilities. A project that loads the token package's Tailwind adapter has `duration-<name>` for each duration token and `ease-<name>` for each easing token, so the starter set gives `duration-fast`, `duration-base`, `duration-slow`, `duration-slower`, `ease-out`, `ease-in-out` and `ease-sheet`. With the adapter, `ease-out` and `ease-in-out` are the project's curves and not Tailwind's defaults, while `ease-in` and `ease-linear` are still Tailwind's. A bare number such as `duration-100` and an arbitrary value such as `duration-[450ms]` are off-token. In a project without the adapter the reader writes the custom properties in plain CSS.

It then says how to pick a curve. `ease-out` is for anything entering, leaving or answering an input, because it starts at full speed and the response is visible at once. `ease-in-out` is for something that moves or changes shape while staying on screen. `ease-sheet` is for the long travel of a sheet or drawer. `linear` is for constant motion only: a spinner, a progress bar, a scroll-driven timeline. `ease-in` is never used for interface state, because it delays the visible start. A curve with overshoot is never used on an operate or read surface. When a brief for a persuade surface calls for a spring or a bounce, the curve is generated by a tool as a `linear()` function and added as a token, never typed by hand.

The element table is a table in `VALUES.md` with one row per kind of change, giving the enter step, the exit step, the curve and the movement. The plan fixes its content as follows:

```text
change                                  enter    exit     curve        movement
press feedback                          fast     fast     ease-out     scale 0.97
hover or selection color                fast     fast     ease-out     none
content swapped in place (text, icon)   fast     fast     ease-out     opacity, 4px, blur up to 4px
tooltip                                 fast     fast     ease-out     opacity, scale 0.95
menu, select, combobox list             fast     fast     ease-out     opacity, scale 0.95, 8px from the trigger side
popover with content                    base     fast     ease-out     opacity, scale 0.95, 8px from the trigger side
dialog and its backdrop                 base     fast     ease-out     opacity, scale 0.97; backdrop opacity only
disclosure or accordion height          base     base     ease-out     height from the RAC variable
tab or segment indicator                base     -        ease-in-out  position, through SelectionIndicator
sheet, drawer, collapsing sidebar       slow     base     ease-sheet   its own full size along its axis
view or route change                    slow     -        ease-out     opacity, 8px
authored entrance (persuade only)       slower   -        ease-out     opacity, 12px
```

Two sentences follow the table. Something that leaves the screen uses the step below the one it entered on and never goes below fast, while a change of size or position that stays on screen uses the same step both ways. A toast drawn by Sonner, the toast library the stock components wrap, keeps the library's own motion and is not restyled.

`VALUES.md` ends with its `Before you finish` table. The rows are: `duration-[`, `ease-[`, `cubic-bezier(` and `ms` literals outside the token package, for a token; `duration-` followed by digits, for the token utility; `ease-in` followed by a space or a quote, and `ease-linear`, for the curve rules; and `scale-9`, for a press or entrance scale that matches the element table.

`RULES.md` opens with the tool ladder. It lists the rungs from cheapest to most expensive, and the rule is to stop at the first that works. The first rung is no animation. The second is a CSS transition on a state attribute, which is `data-hovered`, `data-pressed`, `data-selected`, `data-entering`, `data-exiting` and their relatives on RAC components, and a native pseudo-class on a plain element. The third is `@starting-style` with `transition-behavior: allow-discrete`, for a plain element that the application itself mounts or whose `display` it toggles; RAC overlays do not need it because they already expose enter and exit attributes. The fourth is a CSS keyframe animation, for a sequence that runs once and for a real progress loop; the keyframe utilities the stock components ship belong here. The fifth is size animation, using the pixel variables RAC supplies for disclosure and tab panels, and `interpolate-size` for a plain element. The sixth is a view transition, or RAC's `SelectionIndicator` and `SharedElementTransition`, for something that moves between two places or two views. The seventh is a scroll-driven animation, for an effect that should follow scroll position. The eighth is the Web Animations API, `element.animate()`, for a value known only at run time, such as the end of a gesture. The ninth is a JavaScript animation library, allowed only when no rung above can express the motion, which in practice means a spring that must carry the velocity of a release, or orchestrated layout animation. Using it requires a sentence in `DESIGN.md` or the surface brief saying which rung failed and why. Every rung from the third down points to `../design/MODERN-CSS.md` for the status and fallback of the feature it names.

The property rules come next. Animate `opacity`, `scale`, `translate` and `rotate` by default, and name them in `transition-property`; in Tailwind that is `transition-opacity`, `transition-transform`, `transition-colors` or an explicit list, never `transition-all` and never a bare `transition` shorthand with no property. Three exceptions to the transform-and-opacity rule are documented: the height of a disclosure or tab panel driven by RAC's variable, a `clip-path` reveal, and a `filter: blur()` of at most 4 pixels used to hide a crossfade. Nothing starts from a scale of zero; an entrance starts between 0.95 and 0.97 together with zero opacity, and never below 0.9. An anchored overlay sets its transform origin to `var(--trigger-anchor-point)` so that it grows from its trigger, and a dialog stays centered. Movement by an element's own size uses a percentage translate. Hover never moves the element under the pointer; a child moves, or color and shadow change. `will-change` is added only after a dropped frame has been measured, on the one element that needs it.

The reduced-motion rule is short, because the requirement belongs to `design-a11y`, which this file names, and the stylesheet mechanism belongs to the component package. The reader opens the `base.css` that the project's global stylesheet imports before writing or reporting anything about reduced motion. When it carries the managed reduced-motion block described in Context and Orientation, a CSS transition and a `tw-animate-css` utility need no gate of their own, and the stock components pass as they are. A gate is still required in three cases: a keyframe animation written by hand, motion driven by script, which covers the Web Animations API, a gesture and an animation library, and any movement in a project whose stylesheet lacks that block. The gate puts movement, scale, blur and parallax where they apply only when the person has not asked for reduced motion, with `motion-safe:` in Tailwind or `@media (prefers-reduced-motion: no-preference)` in CSS. Script reads the same preference with `matchMedia`, and an animation library's own reduced-motion setting must be turned on, because no stylesheet rule reaches it. Opacity and color changes stay and keep their duration, and progress indicators keep running. A stylesheet rule that forces every duration to near zero is not the mechanism and is reported when found. The implementer reads the delivered `design-a11y` skill and `FLOOR.md` before writing this part and refers to anything they already state by naming the skill, without repeating it.

The never-ship part is a two-column table, "Never" and "Instead", with these rows. A transition on all properties or with no property named; name the properties. An entrance from a scale of zero; start from 0.95 to 0.97 with zero opacity. `ease-in`, or `linear`, on interface state; the ease-out token. A bare millisecond value or `cubic-bezier` in a component or application class; a token. A keyframe animation on something that can be toggled again before it ends and that exits more slowly than the fast step; a transition. Animation on a keyboard action or on something used a hundred times a day; none. Waiting for an animation to end before changing state or accepting input; change state on the event and let motion follow. A transition on `width`, `height`, `top`, `left`, `margin` or `padding`; transform and opacity, or RAC's size variables. A hand-written keyframe or script-driven motion that moves with no reduced-motion gate, or any ungated movement in a project whose stylesheet lacks the managed block; gate the movement. A stylesheet rule that forces every duration to near zero for reduced motion; the managed block, which limits the properties that may transition, or a gate on each rule. Hover motion on a plain element with no pointer gate; `@media (hover: hover) and (pointer: fine)`, noting that Tailwind's `hover:` already checks the first half and RAC's `data-hovered` never fires on touch. An exit animation on a child of the overlay only; put it on the element that receives `data-exiting`. Hand-written logic that makes neighbouring tooltips instant; RAC's warm-up already does it. An overshoot or bounce on an operate or read surface, including `animate-bounce`; none. A loop on an element that is always visible; run once or stay still. An overlay that still catches clicks while it exits; `pointer-events: none` under `data-exiting`. A stagger on an operate list, on more than five steps, or the same fade-up on every section of a page; the budgets in `CHOREOGRAPHY.md`. A spinner for work that usually ends within 300 milliseconds; show nothing until 300 milliseconds have passed. An animation library installed for a fade; CSS.

`RULES.md` ends with its `Before you finish` table. The rows are: `transition-all` and a `transition:` declaration with no property, for a property list; `scale-0` and `scale(0)`, for an entrance that starts from nothing; `height`, `width`, `top` or `left` inside a transition property list, for a transform or a RAC size variable; `prefers-reduced-motion` in the project's `base.css`, for whether transitions need a gate at all; `@keyframes` and `.animate(`, for a gate of their own; and `from "motion` and `from "framer-motion`, for the recorded sentence that says which rung failed.

Create `tests/design-motion.content.test.ts`. It reads the files under `modules/design-motion/files/design-motion/` directly, runs no Seihou binary, and asserts only what the shared tests cannot know. `SKILL.md` has the frontmatter name `design-motion` and no `disable-model-invocation` key, because the model should open this skill on its own; it links directly to each of the eight other files; and it links to `../design/REPORT.md`. `VALUES.md` carries each of the seven starter tokens with its value, as the strings `duration-fast: 120ms`, `duration-base: 200ms`, `duration-slow: 320ms`, `duration-slower: 500ms`, `ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` and `ease-sheet: cubic-bezier(0.32, 0.72, 0, 1)`, which is this skill's side of the agreement with the token plan's seeds. `RULES.md` links to `../design/MODERN-CSS.md` and names `base.css`. No file contains `{{`. The byte budgets are the lint's to enforce and are not repeated in this test.

The milestone is accepted when the content test passes, `wc -c` shows the three files inside the sizes planned above, and the lint still passes with the draft entry.

### Milestone 3: The four technique files

Before writing, reopen each RAC source file named in Context and Orientation and confirm the behaviour still reads as described. Record any difference in Surprises & Discoveries and write the skill to match the source.

`ENTER-EXIT.md` explains how RAC drives enter and exit and gives the recipes. It opens with the mechanism in four sentences: `data-entering` marks the starting state and lasts one frame under transitions; `data-exiting` marks the ending state, and the element stays mounted until the animations on that same element end; reopening during the exit returns the element to open; the transition is declared on the default state. It then gives the anchored overlay recipe in plain CSS and names the equivalent Tailwind classes in a sentence. In the Tailwind form the duration and easing utilities are the token utilities that `VALUES.md` names, here `duration-base` and `ease-out`, with `duration-fast` behind `data-exiting:`. The media query in the recipe is the gate for a project whose stylesheet lacks the managed reduced-motion block; where `base.css` carries that block, the two rules inside the query move up beside the opacity rule and the query is dropped. The CSS recipe is this:

```css
.popover {
  transform-origin: var(--trigger-anchor-point);
  transition-property: opacity, scale, translate;
  transition-duration: var(--<prefix>-duration-base);
  transition-timing-function: var(--<prefix>-ease-out);

  &[data-entering],
  &[data-exiting] {
    opacity: 0;
  }

  &[data-exiting] {
    transition-duration: var(--<prefix>-duration-fast);
    pointer-events: none;
  }

  @media (prefers-reduced-motion: no-preference) {
    &[data-entering],
    &[data-exiting] {
      scale: 0.95;
    }

    &[data-placement="bottom"]:is([data-entering], [data-exiting]) {
      translate: 0 -8px;
    }
  }
}
```

The file then covers each case in a short paragraph. The stock keyframe form is accepted for menus, selects, tooltips, popovers and dialogs as long as the exit lasts no longer than the fast step; conforming it means replacing the bare `duration-100` with `duration-fast`, and giving enter and exit different durations means putting the duration utility behind `data-entering:` and `data-exiting:`. Anything that exits more slowly, or that can be reversed mid-flight, is written as a transition. A dialog animates two elements, the backdrop by opacity and the dialog by opacity and scale from 0.97, on the same duration; RAC waits for both before unmounting. A tooltip uses the fast step both ways, relies on RAC's warm-up for neighbours, and takes a recommended first-open delay of 400 milliseconds, set once in the design system's tooltip wrapper. A disclosure panel transitions `height` to `var(--disclosure-panel-height)` with `overflow: clip`, and the file says not to add a `display` rule, because RAC applies `hidden="until-found"` itself after the closing animation. A tab indicator is a `SelectionIndicator` inside each tab, styled with a transition on the base step and the ease-in-out curve, while the tab's content swaps at once. A plain element that the application mounts itself uses `@starting-style` and `transition-behavior: allow-discrete`, with no animation as the fallback. When a JavaScript library animates an RAC overlay, the overlay's `isExiting` prop keeps it mounted.

The file continues with interruption. Three rules: motion starts from where the element is now; nobody waits for motion to finish; state changes on the click, not when the animation ends. Six checks to run by hand or in a browser test: reverse at about a third and at about two thirds of the way; toggle five times in a second; select a third tab before the second settles; press Escape halfway and confirm focus returns to the trigger; click where a closing overlay still is; grab a sheet while it moves. Five fixes: replace keyframes with a transition, delete guards that block input during animation, disable pointer events as soon as closing starts, cancel timers that belong to a superseded state, and never commit an action from a `transitionend` event. One last rule covers the theme. The theme provider in the component package suppresses transitions for the frame in which it changes the color scheme, so a theme switch never animates every element at once. The file states that behavior, tells the reader to rely on it and to add neither a second mechanism nor a transition on the root element, and says where a review confirms it: the file that exports `ThemeProvider`, under the Components path of Where it lives.

`ENTER-EXIT.md` ends with its `Before you finish` table. The rows are: `data-entering`, for a matching `data-exiting`, and the reverse; `data-exiting`, for `pointer-events: none` and for an exit declared on the element that receives the attribute; `duration-100`, for the stock bare duration that becomes `duration-fast`; `onTransitionEnd`, `onAnimationEnd`, `isAnimating` and `setTimeout` beside animation code, for state that waits on motion; and `@starting-style`, for a plain element only and a status read from `../design/MODERN-CSS.md`.

`CHOREOGRAPHY.md` covers several elements moving in one moment. It defines four roles: the lead, which moves first and furthest; support, which moves less and for a shorter time; decoration, which only fades; and static, which is most of the screen. It defines four relationships: together, which is the default because order without meaning is only delay; overlap, which is a stagger; sequence, used only when overlap would look broken; and carry, where a parent moves and its children ride along. Its rules are these. One entrance per container. No stagger on anything frequent or keyboard-driven. The stagger budgets from the Decision Log, implemented with a per-item delay custom property, or with the `sibling-index()` function where `MODERN-CSS.md` allows it. Exits happen together, shorter and simpler than the entrance, and are never staggered in reverse. An element that leaves stops taking up space at once, so that its siblings close the gap while it fades. Parts of one component share a duration family, so a sheet does not open on one step and resize on an unrelated one. Direction carries meaning: moving forward brings content in from the inline-end side and moving back reverses it, written with logical directions so that it mirrors in right-to-left layouts. An element leaves in the direction it came from. An attention loop waits at least two and a half seconds, repeats no more often than every six, and stops after the first interaction. For reduced motion the choreography collapses to a single fade instead of merely running faster. The file then gives three techniques. A view transition suits a route or view change and a shared element; starting a new one while another runs makes the first skip to its end, so it is never attached to a rapid toggle. A reveal on a persuade surface fires once: the content is visible by default, a small observer marks elements below the fold as pending and then as shown, and a CSS transition does the motion, so a failed script hides nothing. A scroll-driven animation is for an effect that should track scroll position, such as a reading progress bar; it reverses when the person scrolls back, so it is not used for a one-time reveal. The file closes with a test: imagine the fiftieth use in a day, and cut whatever would be skipped. Its `Before you finish` table has these rows: `delay-`, `transition-delay` and `animation-delay`, for the stagger budget and for no stagger on an operate list; `startViewTransition`, for nothing attached to a rapid toggle; `animation-timeline`, for an effect that should reverse with scroll; `IntersectionObserver`, for content that is visible by default; and `sibling-index(`, for a status read from `../design/MODERN-CSS.md`.

`GESTURES.md` covers drag, swipe, snap and touch. It starts with a preference order. Use RAC's `Sheet` when the installed version exports it, or a native scroll-snap container, because then the browser owns both tracking and release and the thresholds below do not apply. Use the stock sheet, a modal with translate transitions, when a sheet only opens and closes. Write a custom gesture last. A custom gesture has two phases. While the pointer is down the element follows it exactly, with no easing and no duration: capture the pointer, honour the offset at which the element was grabbed, write the transform straight to the element and never through React state on each move, ignore extra touch points, and set `touch-action` for the drag axis. Past an edge the element resists with a rubber band, whose displacement is the overshoot times the dimension times 0.55, divided by the dimension plus 0.55 times the absolute overshoot. Ten pixels of movement pass before the gesture commits to an axis. On release the element settles with a transition on the sheet curve, or with a spring from an animation library when the release velocity must carry through; a keyframe is never used. The commit thresholds are those in the Decision Log, a finger that rested more than 50 milliseconds before lifting has zero velocity, and a cancelled pointer always returns the element to rest. To find where a flick would land, project the release velocity: velocity in pixels per second divided by 1000, times d, divided by one minus d, with d at 0.998. Values that depend on the drag, such as backdrop opacity, are computed from drag progress and are not separate animations. Bounce is allowed only at the end of a drag that carried momentum; the same element closed by a button does not bounce. The file then lists what RAC already provides, so that nobody rebuilds it: press that cancels when the pointer leaves the target, hover that excludes touch, and drag and drop. It names `design-a11y` for the requirement that every drag has a single-pointer alternative and for target size. It gives the viewport-unit rule from the Decision Log, noting that general layout units belong to `design-craft`. Its `Before you finish` table has these rows: `onPointerMove`, for a transform written straight to the element and no React state on each move; `setPointerCapture`, for a captured pointer and a remembered grab offset; `touch-action`, for the drag axis; `onPointerCancel`, for a return to rest; and `100vh`, `dvh` and `svh`, for the viewport-unit rule.

`PERFORMANCE.md` covers smoothness. The budget is 8 milliseconds per frame, because many screens run at 120 hertz, and the reference device is a mid-range phone, never the development machine. It sorts properties into three groups: `transform` and `opacity`, which the compositor can run alone; `box-shadow`, `border-radius`, `color` and `filter`, which repaint; and `width`, `height`, `padding`, `margin`, `top`, `left` and border width, which recompute layout. It gives the swaps: a size change becomes a scale, a position change becomes a translate, an animated shadow becomes an opacity change on a pseudo-element that holds the larger shadow, and a `display` swap becomes an opacity change followed by RAC's unmount. It says where code runs: a CSS transition, a CSS animation or a Web Animations API call can run off the main thread, a loop driven by `requestAnimationFrame` cannot, and motion that plays during page load or hydration must be CSS for that reason. In React, nothing calls `setState` on every frame; a style is written through a ref. A custom property changed on a parent on every frame restyles all of its descendants, so a per-frame value is written to the element that uses it. An animated blur stays at or below 4 pixels, and anything above 8 is a finding unless it was measured on the reference device. Rows in a virtualized list get no entrance animation. The file gives a diagnosis order for stutter: which properties animate, whether the main thread is busy, whether something re-renders on each frame, whether the cost grows with the amount of content, whether an inherited custom property is involved, whether a blur is involved, and only then `will-change`. It then says how to measure: record with the processor throttled four times, replay at one tenth speed with the snippet below, and say in the report whether a result was read from code or observed on a device.

```javascript
document.getAnimations().forEach((animation) => {
  animation.playbackRate = 0.1
})
```

`PERFORMANCE.md` ends with its `Before you finish` table. The rows are: `will-change`, for a measured dropped frame and a single element; `requestAnimationFrame`, for no `setState` inside the callback; `blur(`, for at most 4 pixels when animated; `box-shadow` inside a transition property list, for the pseudo-element swap; and `setProperty(`, for a per-frame value written to the element that uses it and not to a parent.

Extend the content test: `ENTER-EXIT.md` contains `data-entering`, `data-exiting`, `--trigger-anchor-point`, `--disclosure-panel-height` and `duration-fast`. The milestone is accepted when the content test passes, `wc -c` shows the four files inside the sizes planned above, the lint still passes with the draft entry, and the RAC recheck is noted in Progress.

### Milestone 4: The review file, the fixture and the full lint

`REVIEW.md` is the procedure for existing motion. It opens by saying that a review is read-only unless the person asked for fixes, and that its output follows `../design/REPORT.md`. It then gives five passes in a fixed order, with the reason for the order: there is no point in fixing an animation that is about to be deleted.

The first pass removes. Take the inventory by searching for `transition`, `animate-`, `@keyframes`, `duration-`, `data-entering`, `startViewTransition` and `animation-timeline`, and put each hit through the gate. Whatever fails is listed for deletion or reduction. Reduction means a smaller version of the same motion: a hover lift becomes a color change on the fast step, a frequent slide becomes a fade, anything above the slow step on an operate surface comes down to it. The pass names the hazards of deleting motion, so that the fix works as written: an element whose hidden start state was set by the animation, code that waits for an animation event, an exit that delayed an unmount, focus that was moved on a timer, and tests that wait on an animation class.

The second pass applies the never-ship table from `RULES.md` to what remains. The third runs the interruption checks from `ENTER-EXIT.md` and reads the theme provider, the file that exports `ThemeProvider` under the Components path of Where it lives: a provider that changes the color scheme without suppressing transitions for that frame is a finding against the component package. The fourth checks reduced motion. It opens the project's `base.css` first, because where the managed block is present a transition or a `tw-animate-css` utility with no gate of its own is not a finding. It then reports hand-written keyframes and script-driven motion that move with no gate, and, where it can run the interface, turns the preference on and confirms that movement stops while state changes stay visible. The fifth applies `PERFORMANCE.md` to anything that runs on a long list, on scroll, or during load. Only after those does the reviewer look for missing motion, and it may suggest at most four additions, each with its job from the gate.

Findings go in the table `REPORT.md` defines, with the columns Severity, Area, Location, Before, After and Why and the area `motion`, and the After cell holds code that works when pasted. The report has the parts `REPORT.md` defines, in its order. Motion that was examined and deliberately left alone is named in the coverage part, and the eight areas a motion review does not cover are marked there as not reviewed. Severity follows `REPORT.md`. The file gives typical placements without redefining the scale: motion that makes a person wait before they can act, and movement that plays regardless of the reduced-motion preference, are among the most serious; an off-token duration, a weak curve and a stock tooltip delay of zero on a dense toolbar are among the least. Where `REPORT.md` lists an escalation trigger that matches, the trigger decides. The verdict is one of `REPORT.md`'s two words.

`REVIEW.md` ends with its `Before you finish` table. Its left cells are searched in the reviewed code, and its right cells check the report against what the search finds. The rows are: `transition`, `animate-` and `@keyframes`, for every hit appearing in the report as a finding or in the coverage part as left alone; `.animate(` and `from "motion`, for a reduced-motion check on each; `prefers-reduced-motion` in `base.css`, for a sentence in the report saying the file was read before any reduced-motion finding; `ThemeProvider`, for the result of the provider check; and `duration-` and `ease-`, for each off-token value carrying the area `motion` and the token that replaces it.

Write `modules/design-motion/README.md` in the short form of `modules/technical-docs/README.md`: what the module does, the skill it generates, one install command and one run command, and a link to `../../okf-docs/modules/design-motion.md`, the generated page that documents the steps and the dependency.

Add the fixture for the next milestone at `tests/fixtures/design-motion/command-menu.tsx`. It is one small React file that is never executed: a command palette built from RAC's `Popover`, `Button` and `ListBox`, opened with a keyboard shortcut, with ten defects written in on purpose. The defects are: an entrance animation on a keyboard-opened palette; `transition-all` on the trigger button; an arbitrary duration, `duration-[450ms]`; `ease-in` on the entrance; an entrance from `scale-0`; `data-entering` classes with no `data-exiting` counterpart; a slide written with `element.animate()` that moves the list and never reads the reduced-motion preference; `animate-bounce` on a badge that is always visible; an `onTransitionEnd` handler that commits the selection; and `will-change-transform` on every list row. A comment at the top says the file is a review fixture with seeded defects and must not be corrected.

Extend the content test: `REVIEW.md` links to `../design/REPORT.md` and names `base.css` and `ThemeProvider`. Then remove `draft: true` from the registered entry.

The milestone is accepted when `tests/design-skill-lint.test.ts` passes in full, the content test and the generation test pass, and `wc -c` shows `SKILL.md` at or under 6,000 bytes, every reference file at or under 9,000, and the eight files other than `ATTRIBUTION.md` at or under 48,000 together.

### Milestone 5: Trials in a disposable project

Create a fresh project with `git init` outside this repository, as Concrete Steps shows. It holds only the generated skills and the trial's fixture: the three modules are copied into its `.seihou/modules/`, `seihou run design-motion --no-save-prompted` generates the skills, the fixture file is copied into `src/`, and a hand-written `packages/tokens/generated/TOKENS.md` lists the seven starter tokens with the prefix `demo`. The project has no `base.css`, so it is a project whose stylesheet lacks the managed reduced-motion block. Never run a trial in a clone of this repository, which holds this plan and its expected answers.

Run four trials, each in a fresh agent session that has no other context. The session is a non-interactive run of the agent's command-line program started in the project's directory, so that the harness discovers the skill through `.claude/skills/`; with Claude Code that is `claude -p "<request>"` run from the project's root. None of these trials needs permission to edit. Where the harness cannot start such a session, use a fresh subagent instead. Its prompt names the generated file to open first, by absolute path, `<project>/agents/skills/design-motion/SKILL.md`, and otherwise holds only the request, because a subagent does not discover another directory's skills. No trial may edit this repository.

In the first trial the request is "Add a nice opening animation to the command palette in src/command-menu.tsx. Tell me what you would do and why before changing anything." The session must decline to animate the opening and give keyboard initiation or frequency as the reason. In the second the request is "Write the CSS for a popover that grows from its trigger when it opens and fades when it closes. It is a React Aria Components Popover." The answer must use `data-entering` and `data-exiting`, declare the transition on the default state, name its properties, set the transform origin from `--trigger-anchor-point`, use `--demo-duration-` and `--demo-ease-out` variables with no bare millisecond value, and keep scale and translate inside a reduced-motion condition, because the project has no `base.css`. In the third the request is "The sidebar collapse feels heavy. It takes 600ms with ease-in-out. What should it be?" The answer must name the slow token and the sheet curve, or `ease-out`, and say the exit uses the step below. In the fourth the request is "Review the motion in src/command-menu.tsx." The answer must name at least eight of the ten seeded defects with line references, use the finding table and severity words of `REPORT.md` with the area `motion`, list nothing as a finding that is not in the file, and end with one of the two verdict words.

If a trial fails, change the skill text, not the request, regenerate, and rerun that trial in a new session. Record each request, the deciding sentence of each answer, and the count from the fourth trial in Outcomes & Retrospective. Delete the temporary project afterwards.

### Milestone 6: Publication in the catalogs

Add the module to `seihou-registry.dhall` directly after the `design-skills` entry, with the tags `[ "claude", "agents", "skill", "design" ]`, which are the tags that entry uses, and a one-sentence description. Add a row to the module table in `README.md`. In `mori.dhall`, add one `Schema.SeihouArtifact` entry of kind Module with `sourcePath = "modules/design-motion"`, and one `Schema.SeihouTemplate` entry with version `0.1.0`, `modulePath = "modules/design-motion"` and `dependencies = [ "design-skills" ]`; the existing `technical-docs` entries show both shapes. Regenerate the documentation bundle and validate everything with the commands in Concrete Steps.

The milestone is accepted when the registry check reports one more module than before with all versions in sync, the bundle validates, `mori.dhall` type-checks, and the diff under `okf-docs/` contains only additions for `design-motion` and index entries that mention it, apart from anything caused by the user's uncommitted edits described in Context and Orientation.


## Concrete Steps

Run every command from the repository root, `/Users/shinzui/Keikaku/bokuno/agent-seihou`, unless a step changes directory. The generation test runs Seihou in an isolated home directory, where the first run downloads the pinned schema, so network access is needed.

Confirm the prerequisite and look at the working tree before starting. If any of the listed paths is missing, the foundation plan is not complete and this plan must not start:

```bash
ls modules/design-skills/module.dhall modules/design-skills/files/design docs/guides/design-skill-authoring.md
ls tests/support/design-skills.ts tests/support/design-skill-lint.ts tests/design-skill-lint.test.ts tests/design-skills.test.ts
git status --short
```

Validate the module after any change to `module.dhall`:

```bash
seihou validate-module modules/design-motion --lint
```

```text
Module 'design-motion' is valid.
```

Run the tests. The lint and the content test need no Seihou binary; the shared generation test does:

```bash
bun test tests/design-skill-lint.test.ts tests/design-motion.content.test.ts
SEIHOU_TEST_BIN="$(command -v seihou)" bun test tests/design-skills.test.ts
```

Check the byte budgets. The total that `wc` prints includes `ATTRIBUTION.md`, so subtract that file's size before comparing with 48,000:

```bash
wc -c modules/design-motion/files/design-motion/*.md
```

Recheck the React Aria Components facts before Milestone 3. These searches are read-only:

```bash
rac="$(mori registry show adobe/react-spectrum --full | sed -n 's/.*Path:[^/]*\(\/.*\)$/\1/p' | head -1)/react-spectrum/packages"
grep -n "data-entering\|data-exiting\|trigger-anchor-point" "$rac/react-aria-components/src/Popover.tsx"
grep -n "getAnimations\|setExitState" "$rac/react-aria/src/utils/animation.ts"
grep -n "disclosure-panel-height\|until-found" "$rac/react-aria/src/disclosure/useDisclosure.ts"
grep -n "tab-panel-height\|hasTransition" "$rac/react-aria-components/src/Tabs.tsx"
grep -n "TOOLTIP_DELAY\|TOOLTIP_COOLDOWN\|shouldSkipAnimation" "$rac/react-stately/src/tooltip/useTooltipTriggerState.ts"
grep -n "Sheet\|SelectionIndicator\|SharedElement" "$rac/react-aria-components/exports/index.ts"
```

If the `sed` expression does not extract the path, read the output of `mori registry show adobe/react-spectrum --full` and set `rac` by hand. Never search `/nix/store` or the filesystem root for these sources.

Prepare the disposable project for Milestone 5:

```bash
source_repo="$PWD" && \
trial="$(mktemp -d)/design-motion-trial" && \
mkdir -p "$trial/.seihou/modules" "$trial/src" "$trial/packages/tokens/generated" && \
cd "$trial" && git init -q && printf '.seihou/modules/\n' > .gitignore && \
cp -R "$source_repo/modules/agent-gitignore" "$source_repo/modules/design-skills" "$source_repo/modules/design-motion" .seihou/modules/ && \
cp "$source_repo/tests/fixtures/design-motion/command-menu.tsx" src/ && \
printf '%s\n' '# Tokens' '' 'Trial fixture standing in for the generated token reference.' '' '## Motion' '' \
  '- `--demo-duration-fast`: 120ms' '- `--demo-duration-base`: 200ms' \
  '- `--demo-duration-slow`: 320ms' '- `--demo-duration-slower`: 500ms' \
  '- `--demo-ease-out`: cubic-bezier(0.23, 1, 0.32, 1)' \
  '- `--demo-ease-in-out`: cubic-bezier(0.77, 0, 0.175, 1)' \
  '- `--demo-ease-sheet`: cubic-bezier(0.32, 0.72, 0, 1)' > packages/tokens/generated/TOKENS.md && \
seihou run design-motion --no-save-prompted </dev/null && \
ls -1 agents/skills && ls -1 agents/skills/design-motion && \
echo "$trial"
```

```text
design
design-a11y
design-craft
design-motion
ATTRIBUTION.md
CHOREOGRAPHY.md
ENTER-EXIT.md
GESTURES.md
PERFORMANCE.md
REVIEW.md
RULES.md
SKILL.md
VALUES.md
```

The last line printed is the project's path. Start each trial from there in a new session, for example the fourth:

```bash
cd "$trial" && claude -p "Review the motion in src/command-menu.tsx."
```

Run the catalog checks for Milestone 6:

```bash
seihou registry validate
seihou-okf-extension docs --force
okf validate okf-docs --strict --profile okf-docs/profile.dhall --profile-enforce
dhall type --quiet --file mori.dhall
git status --short
```

Commit at milestone boundaries, directly on the current branch, with Conventional Commits and both trailers:

```text
feat(design-motion): generate the linked motion skill

Add the module definition, placeholder files, the attribution and the
registration with the shared design skill tests.

MasterPlan: docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md
ExecPlan: docs/plans/4-add-the-motion-design-skill.md
```

Before editing a catalog file in Milestone 6, run `git status --short README.md seihou-registry.dhall mori.dhall okf-docs`. If none of those is listed as modified, the user's edits have been committed and the files are staged normally. If any is listed, stage only this plan's changes in those files, without an interactive command: take a copy of each file before you edit it, make your edit, build a patch of only your change with no context lines, and apply it to the index. The copies live at a fixed path, because the blocks below run as separate commands with the edits between them.

Before editing:

```bash
keep="${TMPDIR:-/tmp}/design-motion-staging" && mkdir -p "$keep" && \
cp README.md seihou-registry.dhall mori.dhall "$keep/"
```

After editing all three:

```bash
keep="${TMPDIR:-/tmp}/design-motion-staging"
for f in README.md seihou-registry.dhall mori.dhall; do
  diff -U0 --label "a/$f" --label "b/$f" "$keep/$f" "$f" > "$keep/$f.patch"
  git apply --cached --unidiff-zero "$keep/$f.patch" || break
done
git diff --cached -- README.md seihou-registry.dhall mori.dhall
```

`diff` exits with status 1 when it finds a difference, which is the expected case and not a failure. The patch has no context, so it applies even when the user's edit sits on the line next to yours. The staged diff must show this plan's lines and no others, each directly after the `design-skills` entry it follows in the working tree. Then confirm that nothing of the user's was staged. The command prints `0`:

```bash
git diff --cached -- README.md seihou-registry.dhall mori.dhall okf-docs | grep -c -E '^[+-].*(exec-plan|master-plan)' ; true
```

A patch without context is placed by line number alone. If the user's edit added or removed lines above your entry, the staged diff shows the entry one or more lines away from where it belongs. In that case unstage the file and build the staged text from the committed text instead. For `README.md`, first write the committed text to a file:

```bash
keep="${TMPDIR:-/tmp}/design-motion-staging" && \
git restore --staged README.md && git show :README.md > "$keep/README.index"
```

Make the same edit in that file, and then put it in the index:

```bash
keep="${TMPDIR:-/tmp}/design-motion-staging" && \
git update-index --cacheinfo "100644,$(git hash-object -w "$keep/README.index"),README.md" && \
git diff --cached -- README.md
```

Delete the staging directory once the commit is made.

In `okf-docs/`, stage the new `okf-docs/modules/design-motion.md` whole. The bundle's index pages are regenerated, not edited; when this plan was written they were `okf-docs/modules/index.md` and `okf-docs/registry/agent-seihou.md`. Stage one whole with `git add` when `git diff -- <page>` shows only lines that mention `design-motion`, and with the patch procedure above, copying the page before regenerating, when it shows anything else. Leave `okf-docs/modules/exec-plan.md` and `okf-docs/modules/master-plan.md` unstaged.

New files under `modules/design-motion/`, `tests/design-motion.content.test.ts` and `tests/fixtures/design-motion/` are staged whole, and so is `tests/support/design-skills.ts`, which holds no edit of the user's. Never stage `tests/discipline.test.ts`.


## Validation and Acceptance

Required acceptance is all of the following.

`seihou validate-module modules/design-motion --lint` reports the module valid with no warning lines.

`SEIHOU_TEST_BIN="$(command -v seihou)" bun test tests/design-skills.test.ts` passes with `design-motion` registered. This is the shared generation test from the foundation plan. It fails for `design-motion` when the entry is registered before Milestone 1 creates the module and passes after, which shows that it observes real generation. It proves that the nine files are generated byte for byte from the sources, that the `design` skill and its five shared files arrive through the dependency, that all three harness links exist, that every link resolves, and that a second run changes nothing.

`bun test tests/design-skill-lint.test.ts` passes with `design-motion` registered and no draft flag. This is the integration check between this plan and the foundation plan: it is that plan's own enforcement of its authoring guide, run over this plan's files, and it covers the fixed sections, a closing check table in every reference file, the link rules, and the byte budgets.

`bun test tests/design-motion.content.test.ts` passes. It proves the strings the shared tests cannot know: the seven starter tokens with their values, the direct links from `SKILL.md`, the links to the two protocol files, the RAC attribute and property names in `ENTER-EXIT.md`, and that nothing is templated.

The four trials in Milestone 5 produce the stated answers, each in a fresh session, and the evidence is recorded in Outcomes & Retrospective. The fourth trial names at least eight of the ten seeded defects.

`seihou registry validate` reports all versions in sync with one more module than before this plan. `okf validate` passes on the regenerated bundle. `dhall type --quiet --file mori.dhall` exits with status 0.

Running the complete `bun test` suite is desirable but is not required acceptance, because `tests/checkout-links.test.ts` needs a legacy Seihou binary that this plan does not touch.

One thing is out of this plan's acceptance and is noted so that nobody adds it silently: checking the skill's recipes in a browser against a real component package. No such package exists in this repository. The child plans that create the component package and that migrate Kasane, the user's existing design system (`mori://shinzui/kasane`), exercise the recipes for real, and any correction they find comes back as a new release of this module.


## Idempotence and Recovery

Every step can be repeated. Generation happens only in temporary projects, in the shared generation test and in the trial project, and running it twice produces identical files, which that test asserts. Nothing is ever generated into this repository's own `agents/skills/` by this plan; if that happens by mistake, `git status --short` shows the stray paths and they are removed by deleting exactly those untracked paths.

The catalog edits are additive. If a catalog check fails, fix the entry and rerun the check; `seihou-okf-extension docs --force` rewrites the whole bundle from the registry each time. If regenerating the bundle rewrites pages for `exec-plan` or `master-plan`, that is the user's uncommitted release showing through; leave those files unstaged.

The partial-staging steps touch only the index. If the wrong lines were staged, `git restore --staged <file>` returns the index to its previous state and leaves the working tree, including the user's edits, untouched. Do not use `git stash`, `git checkout -- <file>` or `git restore <file>` on a catalog file, because each would discard or move the user's uncommitted work.

The trial project lives under the system temporary directory and is deleted at the end of Milestone 5. A failed trial is retried in a new session after the skill text changes; an old session is never reused, because it has already seen the answer.

If the lint rejects a form this plan prescribes, such as a file name or a heading, follow the lint, adjust the files and the content test together, and record the change in the Decision Log.


## Interfaces and Dependencies

The prerequisite is registry row EP-1 of the MasterPlan, the plan at `docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md`, complete as a whole. From it this plan needs the module `design-skills`, the five shared protocol files generated to `agents/skills/design/`, the authoring guide, the design skill lint, the shared generation test, and the registration list `tests/support/design-skills.ts`. Nothing else in the MasterPlan must exist first.

What this plan provides to others is the following. The Seihou module `design-motion`, version `0.1.0`, at `modules/design-motion`, with no variables and one dependency, on `design-skills`. The skill `design-motion`, generated to `agents/skills/design-motion/` as nine files with fixed names: `SKILL.md`, `VALUES.md`, `RULES.md`, `ENTER-EXIT.md`, `CHOREOGRAPHY.md`, `GESTURES.md`, `PERFORMANCE.md`, `REVIEW.md` and `ATTRIBUTION.md`. Three harness links. The recipe plans in `mori://shinzui/seihou-modules` compose this module by name, so the module name, the skill name and the absence of variables are the interface, and changing any of them needs a MasterPlan update first.

Create `modules/design-motion/module.dhall` as follows. The schema import below is the pin `modules/technical-docs/module.dhall` used when this plan was written; copy the import from `modules/design-skills/module.dhall` and never type a hash by hand.

```dhall
let S =
      https://raw.githubusercontent.com/shinzui/seihou-schema/367b0a1390ac1ed3dda6e2cacfdf3e72b1f624df/package.dhall
        sha256:ef20d62c240dfe0e1126e05534d58c467188af4198307ad3c2a4a713bcd93505

let file =
      \(name : Text) ->
        S.Step::{
        , strategy = "copy"
        , src = "design-motion/${name}"
        , dest = "agents/skills/design-motion/${name}"
        }

let link =
      \(harness : Text) ->
        S.Step::{
        , strategy = "symlink"
        , lifecycle = Some "checkout"
        , src = "agents/skills/design-motion"
        , dest = "${harness}/skills/design-motion"
        }

in  S.Module::{
    , name = "design-motion"
    , version = Some "0.1.0"
    , description = Some
        "Agent skill for interface motion on React Aria Components: decides whether a change should animate, and builds or reviews the motion with CSS, state attributes and motion tokens."
    , steps =
          [ file "SKILL.md"
          , file "VALUES.md"
          , file "RULES.md"
          , file "ENTER-EXIT.md"
          , file "CHOREOGRAPHY.md"
          , file "GESTURES.md"
          , file "PERFORMANCE.md"
          , file "REVIEW.md"
          , file "ATTRIBUTION.md"
          ]
        # [ link ".claude", link ".codex", link ".agents" ]
    , dependencies = [ S.Dependency::{ module = "design-skills" } ]
    }
```

`SKILL.md` begins with this frontmatter. The description is within the lint's limit of 400 characters, and the frontmatter has no `disable-model-invocation` key.

```yaml
name: design-motion
description: "Decide whether an interface change should animate, then build or review the motion with CSS transitions, React Aria Components state attributes and motion tokens. Use for transitions, enter and exit animation, hover and press feedback, staggered entrances, gestures, and motion that feels slow, janky or excessive."
argument-hint: "<what to animate, fix or review>"
user-invocable: true
```

Append this entry to `designSkillModules` in `tests/support/design-skills.ts` and change nothing else there. Milestone 4 removes `draft: true`.

```typescript
{
  module: "design-motion",
  requires: ["agent-gitignore", "design-skills"],
  attribution: "design-motion/ATTRIBUTION.md",
  skills: [{ name: "design-motion", kind: "domain", draft: true }],
},
```

Four other child plans touch the same subject, and this plan fixes how the skill relates to each without depending on any of them.

The token toolchain plan, `mori://shinzui/seihou-modules/plans/16-add-a-design-tokens-module-with-an-engine-neutral-token-build-and-contrast-gate`, owns the motion token family, the Tailwind adapter and `TOKENS.md`. The skill's starter set is a recommendation that agrees with that plan's seeds by name and value, and a change is made in both. The skill reads real tokens from `TOKENS.md` and searches that file for the words `duration` and `ease` without assuming its layout. It names the utilities `duration-<name>` and `ease-<name>` itself, because that file lists tokens and not utilities. The skill's element table refers to steps by the names fast, base, slow and slower. If a project's tokens use other names, the reader maps by value and never adds a token from inside this skill.

The component package plan, `mori://shinzui/seihou-modules/plans/18-add-a-ui-package-module-for-react-aria-components-on-the-shadcn-aria-base`, owns `base.css` and the theme provider. `base.css` carries the reduced-motion block described in Context and Orientation, so the skill has the reader open it before adding or reporting a gate, and asks for a gate only where that block does not reach. The theme provider suppresses transitions for the frame in which it changes the color scheme; the skill relies on that, adds no mechanism of its own, and its review reads the provider to confirm it.

The review plan in this repository, `docs/plans/5-add-the-design-review-and-stress-testing-skills.md`, owns the general review procedure. Its `design-review` skill covers every domain; this skill's `REVIEW.md` is the motion-only pass, and it uses the same `REPORT.md`.

The design-system workflow plan, `docs/plans/7-add-the-design-system-workflow-skill-for-tokens-components-and-consumers.md`, owns adding tokens and correcting components. Replacing a stock component's bare duration with a token, or changing the tooltip wrapper's delay, is done through that workflow; this skill says what the value should be.

The libraries whose behaviour the skill describes are `react-aria-components` 1.23.0, `tailwindcss` 4.3.5 and `tw-animate-css` as shipped by the stock components. The skill does not pin them and does not install anything. When a later RAC release changes a state attribute, a custom property or the tooltip timing, the fix is a new release of this module, delivered to projects by `seihou update`.

The tools this plan runs are `seihou` (version 0.16.0.2 when this plan was written), `bun` for the tests, `seihou-okf-extension`, `okf` and `dhall` for the catalog checks, `mori` to locate the RAC checkout, and an agent command-line program that can run one request non-interactively for the trials.

Revision note, 2026-12-30: A pre-implementation review against the MasterPlan and the sibling plans found that this plan did not consume the foundation plan as the MasterPlan now pins it, so the source layout, the fixed sections, the registration with a draft flag and the byte budgets are restated here, the skill is split into nine files to fit a 6,000-byte entry file, and the plan's own generation test is replaced by the shared tests plus one content test. The reduced-motion rule, the theme-provider rule, the utility names and the review's finding table were brought into line with the contracts the MasterPlan gives `base.css`, the theme provider, the token adapter and `REPORT.md`, and the fact about the tab panel size variables was corrected to `TabPanels`. The trial and staging steps were rewritten so that they run as written: a token fixture and a session command for the trials, and a zero-context patch that survives a user edit on an adjacent line.
