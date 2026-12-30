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

You can see it working in three ways. Running `seihou run design-motion` in an empty Git project creates `agents/skills/design-motion/` with seven files and links it into the three harness directories. Running `bun test tests/design-motion.test.ts` passes. In a trial, an agent with the skill declines to animate a command palette and says why, builds a popover transition with `data-entering` and `data-exiting` and token variables, and finds at least eight of ten defects seeded in a fixture file.


## Progress

- [ ] Milestone 1: the module `design-motion` generates a linked skill with placeholder files, depends on `design-skills`, and `tests/design-motion.test.ts` passes after failing first.
- [ ] Milestone 2: `SKILL.md` carries the gate, the tool ladder, the starter tokens, the element table, the property rules, the reduced-motion rule, the never-ship table and the closing check table.
- [ ] Milestone 3: `ENTER-EXIT.md`, `CHOREOGRAPHY.md`, `GESTURES.md` and `PERFORMANCE.md` are written, and every React Aria Components claim in them has been checked against the local checkout.
- [ ] Milestone 4: `REVIEW.md` and `ATTRIBUTION.md` are written, and the design skill lint from the foundation plan passes with `design-motion` registered.
- [ ] Milestone 5: three behavior trials and one review trial pass in a disposable project, with evidence recorded in Outcomes & Retrospective.
- [ ] Milestone 6: the module is in `seihou-registry.dhall`, `README.md`, `mori.dhall` and `okf-docs/`, and the catalog checks pass.


## Surprises & Discoveries

(None yet.)


## Decision Log

- Decision: Motion is one skill with one entry file and five reference files, not several skills.
  Rationale: One of the three reference collections ships eight motion skills and had to merge six of them into one to stay usable. A single entry file that names which reference to load under which condition keeps the skill list short and loads only what a task needs.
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


## Outcomes & Retrospective

(To be filled during and after implementation.)


## Context and Orientation

This repository, `agent-seihou`, is a Seihou registry. Seihou is the user's scaffolding tool. A Seihou module is a directory under `modules/` with a `module.dhall` definition and a `files/` directory, and `seihou run <module>` writes those files into a project. A file written by a module is managed: `seihou update` later merges a newer release into it and keeps local edits. `seihou-registry.dhall` at the repository root indexes every module.

An agent skill is a directory with a `SKILL.md` file that an agent harness loads on demand. `SKILL.md` starts with YAML frontmatter holding `name` and `description`; the harness shows the description to the model, which decides when to open the skill. Modules in this repository generate skills into `agents/skills/<name>/` and add three symbolic links, `.claude/skills/<name>`, `.codex/skills/<name>` and `.agents/skills/<name>`, so that three harnesses find the same files. `modules/technical-docs/module.dhall` is the model to copy: it shows the copy step, the three `symlink` steps with `lifecycle = Some "checkout"`, the dependency declaration, and the pinned schema import on its first lines. `tests/technical-docs.test.ts` is the model for the generation test: it creates a temporary Git project with an isolated home directory, copies module directories into `.seihou/modules/`, runs the real `seihou` binary named by the environment variable `SEIHOU_TEST_BIN`, and asserts on the generated files.

This plan is one child of the MasterPlan at `docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md`, where it is registry row EP-2. It depends on row EP-1, the plan at `docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md`, which must be complete before this work starts. From that plan this one uses five things, all fixed by the MasterPlan's Integration Points.

The first is the module `design-skills`, which generates the entry skill `design` and the skills `design-craft` and `design-a11y`. Every other design skill module, including this one, declares a Seihou dependency on it.

The second is a set of shared protocol files generated to `agents/skills/design/`. `REPORT.md` defines the one severity scale (high, medium, low), a fixed list of escalation triggers that are always high, the finding format, and the two verdict words Block and Approve. `MODERN-CSS.md` says which CSS features may be used and under what condition. `STACK.md` says how the stack is used and what React Aria Components already guarantees. `FLOOR.md` lists what to verify and refuse before any interface edit. `CONTEXT.md` describes the project context files. A design skill links to them with the relative path `../design/<FILE>.md`, which is the only link allowed to leave a skill directory.

The third is the authoring guide for design skills, and the fourth is the test that enforces it. The guide is `docs/guides/design-skill-authoring.md`. The lint is `tests/support/design-skill-lint.ts`, run by `tests/design-skill-lint.test.ts` over the modules registered in `tests/support/design-skills.ts`, and `tests/design-skills.test.ts` checks what each module generates. If a path differs in the working tree, `modules/design-skills/README.md` names the current one. Where the guide and this plan disagree about form, such as file names, required section headings or size limits, the guide wins and the change is noted in the Decision Log. Where they disagree about motion substance, this plan wins.

The fifth is the fixed skill names. The entry skill's routing table already lists `design-motion` with the words "if installed", so this plan does not edit the `design` skill.

The stack the skill is written for is the following. React Aria Components, written RAC below, is Adobe's unstyled, accessible React component library; it is registered in Mori as `mori://adobe/react-spectrum`. The projects use shadcn's React Aria base in the style named `aria-nova` (`mori://shadcn-ui/ui`), which wraps RAC components and styles them with Tailwind CSS version 4. A surface is one screen or page, and it has one of three kinds defined in `CONTEXT.md`: operate, where someone completes a task; read, where someone reads; persuade, where a page asks someone to decide.

Design tokens are named design values. The MasterPlan's token contract names motion tokens `--<prefix>-duration-<name>` and `--<prefix>-ease-<name>`, where the prefix is a word chosen per project, and it has the token build write a generated reference at `packages/tokens/generated/TOKENS.md`. That build belongs to another child plan and may not exist in a given project yet. The skill therefore recommends a starter set and reads the real tokens from `TOKENS.md` when it exists.

The following facts about RAC were checked on 2026-12-30 against the local checkout of version 1.23.0, which `mori registry show adobe/react-spectrum --full` locates at `/Users/shinzui/Keikaku/hub/ui-libraries/react-aria-project/react-spectrum`. Paths are relative to that checkout; no artifact-level Mori URI exists for them yet. The implementer rechecks each one against the same checkout before writing it into a skill file, because the skill will be read long after this plan.

Overlays expose their animation state as attributes. `Popover`, `Tooltip`, `Modal`, `ModalOverlay` and `TabPanel` set `data-entering` while they enter and `data-exiting` while they leave, and `Popover` and `Tooltip` set `data-placement` (`packages/react-aria-components/src/Popover.tsx`, `Tooltip.tsx`, `Modal.tsx`, `Tabs.tsx`). With CSS transitions, `data-entering` is present for a single frame, so the transition itself must be declared on the default state (`packages/dev/s2-docs/pages/react-aria/styling.mdx`). On exit, RAC keeps the element mounted until the animations running on that element have finished and then removes it. It asks the element itself for its animations, not its descendants, so an exit animation that runs only on a child does not keep the overlay mounted. If the overlay is reopened while it exits, RAC returns it to the open state (`packages/react-aria/src/utils/animation.ts`).

`Popover` sets the custom properties `--trigger-anchor-point` and `--trigger-width`, and `Tooltip` sets `--trigger-anchor-point`. The disclosure panel gets `--disclosure-panel-width` and `--disclosure-panel-height`: pixel values while it opens or closes, `auto` once open, and the attribute `hidden="until-found"` after the closing animation ends (`packages/react-aria/src/disclosure/useDisclosure.ts`). `TabPanel` gets `--tab-panel-width` and `--tab-panel-height` the same way.

A tooltip opens after 1500 milliseconds by default and has a 500 millisecond cooldown. While the pointer moves from one tooltip to the next inside that cooldown, RAC opens the next at once and skips both the enter and the exit animation (`packages/react-stately/src/tooltip/useTooltipTriggerState.ts`, the `shouldSkipAnimation` flag read in `Tooltip.tsx`).

`data-hovered` is not set by touch, because RAC ignores the mouse events a browser emulates after a touch (`packages/react-aria/src/interactions/useHover.ts`). `Button` sets `data-pressed`, never while it is pending, and sets `data-pending` (`packages/react-aria-components/src/Button.tsx`). The package also exports `SelectionIndicator`, `SharedElementTransition` with `SharedElement`, and `Sheet` with `SheetOverlay`, `SheetBackdrop` and `SheetContent`; the sheet accepts `snapPoints` and uses a scroll-driven timeline where the browser supports one.

These facts about the stock `aria-nova` components were read in the local shadcn checkout at `/Users/shinzui/Keikaku/hub/ui-libraries/shadcn-ui-project/ui`, in `apps/v4/registry/bases/aria/ui/` and `apps/v4/registry/styles/style-nova.css`. Overlays animate with keyframe utilities from the `tw-animate-css` package, written as `data-entering:animate-in data-entering:fade-in-0 data-entering:zoom-in-95` with matching `data-exiting:` classes and the bare duration `duration-100`. The popover sets its transform origin with `origin-(--trigger-anchor-point)`. The accordion panel is `h-(--disclosure-panel-height) overflow-clip transition-[height]`. The tooltip trigger wrapper sets `delay = 0`. The sheet is a `Modal` with translate transitions on `data-entering` and `data-exiting`.

These facts about Tailwind CSS were read in version 4.3.5. The `hover:` variant applies only inside `@media (hover: hover)`. `transition-transform` transitions `transform`, `translate`, `scale` and `rotate`, because Tailwind's scale and translate utilities set the individual properties. The variants `motion-safe:` and `starting:` and the utility `transition-discrete` exist. The default `ease-out` is `cubic-bezier(0, 0, 0.2, 1)` and the default transition duration is 150 milliseconds, until a theme overrides them.

Status of CSS features is a different kind of fact. Whether `@starting-style`, `transition-behavior: allow-discrete`, `interpolate-size`, the `linear()` easing function, view transitions or scroll-driven animations may be used, and with what fallback, is governed by `MODERN-CSS.md` in the `design` skill. The motion skill never states a browser-support status itself. It names the feature and sends the reader to `../design/MODERN-CSS.md`. If a feature this plan names is missing from that file, the implementer verifies its status against current Baseline data at implementation time and adds it to `MODERN-CSS.md` in the `design-skills` module, with a patch version bump of that module, instead of asserting a status from memory.

Three reference skill collections informed the substance below. They are optional further reading and are never copied; every sentence in the skill is written fresh. They are `https://github.com/emilkowalski/skills` (MIT), checked out at `/Users/shinzui/Keikaku/hub/agents/ui-skills/emilkowalkski`; `https://github.com/jakubkrehel/skills` (MIT), at `/Users/shinzui/Keikaku/hub/agents/ui-skills/jakubkrehel`; and `https://github.com/pbakaus/impeccable` (Apache-2.0), at `/Users/shinzui/Keikaku/hub/agents/ui-skills/impeccable`. Their motion rules assume other component libraries and a JavaScript animation library, which is why they are rewritten.

No Architecture Decision Record governs motion. The one local record, `docs/adr/1-keep-safety-critical-blueprints-self-contained.md`, concerns blueprints and does not apply. The MasterPlan expects the foundation plan to record the rule that design skills share protocol files through the `design` skill; this plan follows that rule and adds no record of its own unless implementation changes it.

Every plan that adds a module edits four catalog files: `seihou-registry.dhall`, `README.md`, `mori.dhall` and the generated `okf-docs/` bundle. When the MasterPlan was written, the working tree held uncommitted edits by the user in exactly those files, for an unrelated release of the `exec-plan` and `master-plan` modules, plus an untracked `tests/discipline.test.ts`. Run `git status --short` before the first commit. If those edits are still uncommitted, stage only the changes that belong to this plan and leave the rest alone; Concrete Steps shows how to do that without an interactive command.


## Plan of Work

The work is six milestones. The first makes the module real and testable with placeholder text. The next three write the skill. The fifth proves the skill changes what an agent does. The sixth publishes the module in the repository's catalogs.

### Milestone 1: A module that generates the linked skill

Create `modules/design-motion/` with a `module.dhall`, a `README.md`, and seven files under `files/`: `SKILL.md`, `ENTER-EXIT.md`, `CHOREOGRAPHY.md`, `GESTURES.md`, `PERFORMANCE.md`, `REVIEW.md` and `ATTRIBUTION.md`. At this milestone each file holds its heading and one sentence, and `SKILL.md` has real frontmatter with `name: design-motion`.

In `module.dhall`, copy the schema import from the first lines of `modules/design-skills/module.dhall` exactly; never write a schema hash by hand. Name the module `design-motion`, give it version `0.1.0`, declare no variables, and write one `copy` step per file to `agents/skills/design-motion/<FILE>`, followed by three `symlink` steps with `lifecycle = Some "checkout"` whose source is `agents/skills/design-motion` and whose destinations are the three harness directories. Declare one dependency, on `design-skills`. If `design-skills` does not itself depend on `agent-gitignore`, declare that dependency here as well, as `modules/technical-docs/module.dhall` does.

Write `tests/design-motion.test.ts` on the pattern of `tests/technical-docs.test.ts`. If the foundation plan left shared test helpers, use them. The test copies `agent-gitignore`, `design-skills` and `design-motion` into a temporary project's `.seihou/modules/`, runs `seihou run design-motion --no-save-prompted`, and asserts the following. The directory `agents/skills/design-motion/` holds exactly the seven files. The frontmatter name of `SKILL.md` is `design-motion`, and the frontmatter has no `disable-model-invocation` key, because the model should open this skill on its own. The dependency was applied, so `agents/skills/design/` holds `SKILL.md` and the five shared protocol files. Each of the three harness links is a symbolic link to `../../agents/skills/design-motion`. Every relative Markdown link in the seven files resolves to an existing file, and a link that leaves the skill directory matches `../design/` followed by one of the five shared file names. `SKILL.md` links to every one of the other six files. A second run leaves every generated byte unchanged. No generated file contains `{{`. Later milestones add content assertions to the same test.

Register `design-motion` with the design skill lint from the foundation plan, in the way that plan's guide describes. The milestone is accepted when the generation test fails before the module exists and passes after, and `seihou validate-module modules/design-motion --lint` reports the module valid.

### Milestone 2: The entry file

Write `modules/design-motion/files/SKILL.md`. Its description is two plain sentences: it decides whether an interface change should animate and builds or reviews the motion with CSS and React Aria Components state attributes; use it for transitions, enter and exit animation, hover and press feedback, staggered entrances, gestures, and motion that feels slow, janky or excessive. The body has the parts below, in this order, each under a heading that states its point. Tables are welcome inside the skill wherever they are named here.

The opening is two sentences on what the skill does. It tells the reader to load the `design` skill's `FLOOR.md` and the project context first if that has not happened in the session, and to state the surface kind before deciding anything.

The calibration part says which values are exact and which are starting points. Exact, and therefore findings when missed: a transition names its properties; nothing starts from a scale of zero; interface state never uses `ease-in`; durations and curves come from tokens; movement has reduced-motion handling; something that can be interrupted uses a transition. Starting points, where a consistent project convention wins: the duration step chosen for an element, entrance scale, travel distance, and stagger step. It also says that "the motion here is already right" is a valid result, and that suggestions for new motion are capped at four per review.

The gate is the heart of the skill, and it has two tests. The first is frequency. Something seen a hundred times a day or started from the keyboard does not animate: command palettes, shortcuts, typing, arrow-key movement through a list, and the content of a tab. Something seen tens of times a day changes only color or opacity on the fast step, and a menu that is opened constantly opens without animation and may fade as it closes. Something occasional, such as a dialog, a sheet or a popover with content, gets standard motion. Only something rare or seen once, such as onboarding, the first content replacing an empty state, the end of a long task, or the first viewport of a persuade surface, may carry a longer authored moment. The second test is purpose. The motion must do one of five jobs: acknowledge an input, show where something came from or went, make a change of state noticeable, soften a jump in layout, or explain how something works. Explanation is for persuade surfaces and onboarding only, and delight is allowed only in the rare tier. If no job can be named, nothing is built. Two more rules belong to the gate. Content that someone is reading or acting on does not move for style, so numbers, charts and tables animate only to show a real change in value. The surface kind sets the budget: an operate surface gets feedback, state and continuity only, nothing on load, and nothing above the slow step; a read surface gets almost nothing beyond disclosures and overlays; a persuade surface gets one authored entrance in its first viewport and restrained reveals below it.

The tool ladder lists the rungs from cheapest to most expensive, and the rule is to stop at the first that works. The first rung is no animation. The second is a CSS transition on a state attribute, which is `data-hovered`, `data-pressed`, `data-selected`, `data-entering`, `data-exiting` and their relatives on RAC components, and a native pseudo-class on a plain element. The third is `@starting-style` with `transition-behavior: allow-discrete`, for a plain element that the application itself mounts or whose `display` it toggles; RAC overlays do not need it because they already expose enter and exit attributes. The fourth is a CSS keyframe animation, for a sequence that runs once and for a real progress loop; the keyframe utilities the stock components ship belong here. The fifth is size animation, using the pixel variables RAC supplies for disclosure and tab panels, and `interpolate-size` for a plain element. The sixth is a view transition, or RAC's `SelectionIndicator` and `SharedElementTransition`, for something that moves between two places or two views. The seventh is a scroll-driven animation, for an effect that should follow scroll position. The eighth is the Web Animations API, `element.animate()`, for a value known only at run time, such as the end of a gesture. The ninth is a JavaScript animation library, allowed only when no rung above can express the motion, which in practice means a spring that must carry the velocity of a release, or orchestrated layout animation. Using it requires a sentence in `DESIGN.md` or the surface brief saying which rung failed and why. Every rung from the third down points to `../design/MODERN-CSS.md` for the status and fallback of the feature it names.

The token part tells the reader to open `packages/tokens/generated/TOKENS.md` and find the duration and easing tokens. If the file is missing, the reader searches the project's stylesheets for custom properties containing `duration` or `ease`. If the project has none, the reader uses the starter values in one place only, says in the report that motion tokens are missing, and names the `design-system` skill, if installed, as the way to add them. The skill never invents a token name in component code. The starter set is this, with `<prefix>` standing for the project's prefix:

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

The same part says how to pick a curve. `ease-out` is for anything entering, leaving or answering an input, because it starts at full speed and the response is visible at once. `ease-in-out` is for something that moves or changes shape while staying on screen. `ease-sheet` is for the long travel of a sheet or drawer. `linear` is for constant motion only: a spinner, a progress bar, a scroll-driven timeline. `ease-in` is never used for interface state, because it delays the visible start. A curve with overshoot is never used on an operate or read surface. When a brief for a persuade surface calls for a spring or a bounce, the curve is generated by a tool as a `linear()` function and added as a token, never typed by hand.

The element table is a table in the skill with one row per kind of change, giving the enter step, the exit step, the curve and the movement. The plan fixes its content as follows:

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

Two sentences follow the table. Something that leaves the screen uses the step below the one it entered on and never goes below fast, while a change of size or position that stays on screen uses the same step both ways. A toast drawn by the Sonner library keeps the library's own motion and is not restyled.

The property rules come next. Animate `opacity`, `scale`, `translate` and `rotate` by default, and name them in `transition-property`; in Tailwind that is `transition-opacity`, `transition-transform`, `transition-colors` or an explicit list, never `transition-all` and never a bare `transition` shorthand with no property. Three exceptions to the transform-and-opacity rule are documented: the height of a disclosure or tab panel driven by RAC's variable, a `clip-path` reveal, and a `filter: blur()` of at most 4 pixels used to hide a crossfade. Nothing starts from a scale of zero; an entrance starts between 0.95 and 0.97 together with zero opacity, and never below 0.9. An anchored overlay sets its transform origin to `var(--trigger-anchor-point)` so that it grows from its trigger, and a dialog stays centered. Movement by an element's own size uses a percentage translate. Hover never moves the element under the pointer; a child moves, or color and shadow change. `will-change` is added only after a dropped frame has been measured, on the one element that needs it.

The reduced-motion rule is short, because the requirement belongs to `design-a11y`, which this file names. Movement, scale, blur and parallax are written so that they apply only when the person has not asked for reduced motion, with `motion-safe:` in Tailwind or `@media (prefers-reduced-motion: no-preference)` in CSS. Opacity and color changes stay and keep their duration, and progress indicators keep running. A stylesheet rule that forces every duration to near zero is not the mechanism and is reported when found. If a JavaScript animation library is in use, its own reduced-motion setting must be turned on, because a stylesheet rule does not reach it. The implementer reads the delivered `design-a11y` skill and `FLOOR.md` before writing this part and refers to anything they already state by naming the skill, without repeating it.

The routing part names each reference file with the condition for loading it. Load `ENTER-EXIT.md` before writing or changing any enter, exit, open or close motion. Load `CHOREOGRAPHY.md` when more than one element animates in the same moment, or for a view change, a shared element or a scroll effect. Load `GESTURES.md` for anything dragged, swiped or snapped, and for sheets. Load `PERFORMANCE.md` when motion stutters or before shipping motion on a long list. Load `REVIEW.md` when asked to review, audit, improve or remove motion.

The reporting part is one paragraph that links to `../design/REPORT.md` and says that motion findings use its scale, format and verdict words and define none of their own.

The never-ship part is a two-column table, "Never" and "Instead", with these rows. A transition on all properties or with no property named; name the properties. An entrance from a scale of zero; start from 0.95 to 0.97 with zero opacity. `ease-in`, or `linear`, on interface state; the ease-out token. A bare millisecond value or `cubic-bezier` in a component or application class; a token. A keyframe animation on something that can be toggled again before it ends and that exits more slowly than the fast step; a transition. Animation on a keyboard action or on something used a hundred times a day; none. Waiting for an animation to end before changing state or accepting input; change state on the event and let motion follow. A transition on `width`, `height`, `top`, `left`, `margin` or `padding`; transform and opacity, or RAC's size variables. Movement with no reduced-motion handling; gate the movement. A global near-zero duration for reduced motion; handle it per rule. Hover motion on a plain element with no pointer gate; `@media (hover: hover) and (pointer: fine)`, noting that Tailwind's `hover:` already checks the first half and RAC's `data-hovered` never fires on touch. An exit animation on a child of the overlay only; put it on the element that receives `data-exiting`. Hand-written logic that makes neighbouring tooltips instant; RAC's warm-up already does it. An overshoot or bounce on an operate or read surface, including `animate-bounce`; none. A loop on an element that is always visible; run once or stay still. An overlay that still catches clicks while it exits; `pointer-events: none` under `data-exiting`. A stagger on an operate list, on more than five steps, or the same fade-up on every section of a page; the budgets in `CHOREOGRAPHY.md`. A spinner for work that usually ends within 300 milliseconds; show nothing until 300 milliseconds have passed. An animation library installed for a fade; CSS.

The file ends with a part titled "Before you finish", a two-column table whose left column is a string to search the changed files for and whose right column is what to check. The rows are: `transition-all` and a `transition:` declaration with no property, for a property list; `duration-[`, `ease-[`, `cubic-bezier(` and `ms` literals outside the token package, for a token; `duration-` followed by digits inside `packages/ui`, for the token utility; `ease-in` followed by a space or a quote; `scale-0` and `scale(0)`; `data-entering` without a matching `data-exiting`, and the reverse; `translate`, `scale-` or `blur` in a file with no `motion-safe` and no `prefers-reduced-motion`; `animate-bounce`, `animate-ping`, `animate-pulse` and `infinite`; `will-change`; `onTransitionEnd`, `onAnimationEnd`, `isAnimating` and `setTimeout` beside animation code; `startViewTransition`; `animation-timeline`; and `height`, `width`, `top` or `left` inside a transition property list.

Extend the generation test with content assertions: `SKILL.md` contains the seven starter token suffixes, a heading "Before you finish", a link to `../design/REPORT.md` and a link to `../design/MODERN-CSS.md`. If the authoring guide sets a size limit, the test enforces it; if it sets none, the test requires `SKILL.md` to stay under 14,000 bytes and every other file under 9,000. The milestone is accepted when the test and the design skill lint pass.

### Milestone 3: The four technique files

Before writing, reopen each RAC source file named in Context and Orientation and confirm the behaviour still reads as described. Record any difference in Surprises & Discoveries and write the skill to match the source.

`ENTER-EXIT.md` explains how RAC drives enter and exit and gives the recipes. It opens with the mechanism in four sentences: `data-entering` marks the starting state and lasts one frame under transitions; `data-exiting` marks the ending state, and the element stays mounted until the animations on that same element end; reopening during the exit returns the element to open; the transition is declared on the default state. It then gives the anchored overlay recipe in plain CSS and names the equivalent Tailwind classes in a sentence. In the Tailwind form the duration and easing utilities are whichever ones the project's token adapter exposes, which the reader finds in `TOKENS.md`. The CSS recipe is this:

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

The file then covers each case in a short paragraph. The stock keyframe form is accepted for menus, selects, tooltips, popovers and dialogs as long as the exit lasts no longer than the fast step; conforming it means replacing the bare `duration-100` with the fast token's utility, and giving enter and exit different durations means putting the duration utility behind `data-entering:` and `data-exiting:`. Anything that exits more slowly, or that can be reversed mid-flight, is written as a transition. A dialog animates two elements, the backdrop by opacity and the dialog by opacity and scale from 0.97, on the same duration; RAC waits for both before unmounting. A tooltip uses the fast step both ways, relies on RAC's warm-up for neighbours, and takes a recommended first-open delay of 400 milliseconds, set once in the design system's tooltip wrapper. A disclosure panel transitions `height` to `var(--disclosure-panel-height)` with `overflow: clip`, and the file says not to add a `display` rule, because RAC applies `hidden="until-found"` itself after the closing animation. A tab indicator is a `SelectionIndicator` inside each tab, styled with a transition on the base step and the ease-in-out curve, while the tab's content swaps at once. A plain element that the application mounts itself uses `@starting-style` and `transition-behavior: allow-discrete`, with no animation as the fallback. When a JavaScript library animates an RAC overlay, the overlay's `isExiting` prop keeps it mounted.

The file ends with interruption. Three rules: motion starts from where the element is now; nobody waits for motion to finish; state changes on the click, not when the animation ends. Six checks to run by hand or in a browser test: reverse at about a third and at about two thirds of the way; toggle five times in a second; select a third tab before the second settles; press Escape halfway and confirm focus returns to the trigger; click where a closing overlay still is; grab a sheet while it moves. Five fixes: replace keyframes with a transition, delete guards that block input during animation, disable pointer events as soon as closing starts, cancel timers that belong to a superseded state, and never commit an action from a `transitionend` event. One last rule covers the theme: when the color scheme switches, transitions are suppressed for that frame so that every color does not fade at once. That is the theme provider's job in the component package, and the review checks for it.

`CHOREOGRAPHY.md` covers several elements moving in one moment. It defines four roles: the lead, which moves first and furthest; support, which moves less and for a shorter time; decoration, which only fades; and static, which is most of the screen. It defines four relationships: together, which is the default because order without meaning is only delay; overlap, which is a stagger; sequence, used only when overlap would look broken; and carry, where a parent moves and its children ride along. Its rules are these. One entrance per container. No stagger on anything frequent or keyboard-driven. The stagger budgets from the Decision Log, implemented with a per-item delay custom property, or with the `sibling-index()` function where `MODERN-CSS.md` allows it. Exits happen together, shorter and simpler than the entrance, and are never staggered in reverse. An element that leaves stops taking up space at once, so that its siblings close the gap while it fades. Parts of one component share a duration family, so a sheet does not open on one step and resize on an unrelated one. Direction carries meaning: moving forward brings content in from the inline-end side and moving back reverses it, written with logical directions so that it mirrors in right-to-left layouts. An element leaves in the direction it came from. An attention loop waits at least two and a half seconds, repeats no more often than every six, and stops after the first interaction. For reduced motion the choreography collapses to a single fade instead of merely running faster. The file then gives three techniques. A view transition suits a route or view change and a shared element; starting a new one while another runs makes the first skip to its end, so it is never attached to a rapid toggle. A reveal on a persuade surface fires once: the content is visible by default, a small observer marks elements below the fold as pending and then as shown, and a CSS transition does the motion, so a failed script hides nothing. A scroll-driven animation is for an effect that should track scroll position, such as a reading progress bar; it reverses when the person scrolls back, so it is not used for a one-time reveal. The file closes with a test: imagine the fiftieth use in a day, and cut whatever would be skipped.

`GESTURES.md` covers drag, swipe, snap and touch. It starts with a preference order. Use RAC's `Sheet` when the installed version exports it, or a native scroll-snap container, because then the browser owns both tracking and release and the thresholds below do not apply. Use the stock sheet, a modal with translate transitions, when a sheet only opens and closes. Write a custom gesture last. A custom gesture has two phases. While the pointer is down the element follows it exactly, with no easing and no duration: capture the pointer, honour the offset at which the element was grabbed, write the transform straight to the element and never through React state on each move, ignore extra touch points, and set `touch-action` for the drag axis. Past an edge the element resists with a rubber band, whose displacement is the overshoot times the dimension times 0.55, divided by the dimension plus 0.55 times the absolute overshoot. Ten pixels of movement pass before the gesture commits to an axis. On release the element settles with a transition on the sheet curve, or with a spring from an animation library when the release velocity must carry through; a keyframe is never used. The commit thresholds are those in the Decision Log, a finger that rested more than 50 milliseconds before lifting has zero velocity, and a cancelled pointer always returns the element to rest. To find where a flick would land, project the release velocity: velocity in pixels per second divided by 1000, times d, divided by one minus d, with d at 0.998. Values that depend on the drag, such as backdrop opacity, are computed from drag progress and are not separate animations. Bounce is allowed only at the end of a drag that carried momentum; the same element closed by a button does not bounce. The file then lists what RAC already provides, so that nobody rebuilds it: press that cancels when the pointer leaves the target, hover that excludes touch, and drag and drop. It names `design-a11y` for the requirement that every drag has a single-pointer alternative and for target size. It ends with the viewport-unit rule from the Decision Log, noting that general layout units belong to `design-craft`.

`PERFORMANCE.md` covers smoothness. The budget is 8 milliseconds per frame, because many screens run at 120 hertz, and the reference device is a mid-range phone, never the development machine. It sorts properties into three groups: `transform` and `opacity`, which the compositor can run alone; `box-shadow`, `border-radius`, `color` and `filter`, which repaint; and `width`, `height`, `padding`, `margin`, `top`, `left` and border width, which recompute layout. It gives the swaps: a size change becomes a scale, a position change becomes a translate, an animated shadow becomes an opacity change on a pseudo-element that holds the larger shadow, and a `display` swap becomes an opacity change followed by RAC's unmount. It says where code runs: a CSS transition, a CSS animation or a Web Animations API call can run off the main thread, a loop driven by `requestAnimationFrame` cannot, and motion that plays during page load or hydration must be CSS for that reason. In React, nothing calls `setState` on every frame; a style is written through a ref. A custom property changed on a parent on every frame restyles all of its descendants, so a per-frame value is written to the element that uses it. An animated blur stays at or below 4 pixels, and anything above 8 is a finding unless it was measured on the reference device. Rows in a virtualized list get no entrance animation. The file gives a diagnosis order for stutter: which properties animate, whether the main thread is busy, whether something re-renders on each frame, whether the cost grows with the amount of content, whether an inherited custom property is involved, whether a blur is involved, and only then `will-change`. It ends with how to measure: record with the processor throttled four times, replay at one tenth speed with the snippet below, and say in the report whether a result was read from code or observed on a device.

```javascript
document.getAnimations().forEach((animation) => {
  animation.playbackRate = 0.1
})
```

Extend the generation test: `ENTER-EXIT.md` contains `data-entering`, `data-exiting`, `--trigger-anchor-point` and `--disclosure-panel-height`. The milestone is accepted when the test and the lint pass and the RAC recheck is noted in Progress.

### Milestone 4: The review file and the attribution

`REVIEW.md` is the procedure for existing motion. It opens by saying that a review is read-only unless the person asked for fixes, and that its output follows `../design/REPORT.md`. It then gives five passes in a fixed order, with the reason for the order: there is no point in fixing an animation that is about to be deleted.

The first pass removes. Take the inventory by searching for `transition`, `animate-`, `@keyframes`, `duration-`, `data-entering`, `startViewTransition` and `animation-timeline`, and put each hit through the gate. Whatever fails is listed for deletion or reduction. Reduction means a smaller version of the same motion: a hover lift becomes a color change on the fast step, a frequent slide becomes a fade, anything above the slow step on an operate surface comes down to it. The pass names the hazards of deleting motion, so that the fix works as written: an element whose hidden start state was set by the animation, code that waits for an animation event, an exit that delayed an unmount, focus that was moved on a timer, and tests that wait on an animation class.

The second pass applies the never-ship table from `SKILL.md` to what remains. The third runs the interruption checks from `ENTER-EXIT.md`. The fourth checks reduced motion by turning the preference on and confirming that movement stops while state changes stay visible. The fifth applies `PERFORMANCE.md` to anything that runs on a long list, on scroll, or during load. Only after those does the reviewer look for missing motion, and it may suggest at most four additions, each with its job from the gate.

Findings use one table with the columns Before, After and Why, where the After cell holds code that works when pasted. The file adds a list of what was examined and deliberately left alone. Severity follows `REPORT.md`. The file gives typical placements without redefining the scale: motion that makes a person wait before they can act, and movement with no reduced-motion handling, are among the most serious; an off-token duration, a weak curve and a stock tooltip delay of zero on a dense toolbar are among the least. Where `REPORT.md` lists an escalation trigger that matches, the trigger decides. The verdict is one of `REPORT.md`'s two words.

`ATTRIBUTION.md` names the three reference collections with their addresses and licenses, says that the skill's text was written new for this stack and copies none of theirs, and names the React Aria Components documentation as the source of the facts about state attributes. If the foundation plan's guide prescribes a format for this file, follow it.

Write `modules/design-motion/README.md` on the model of `modules/technical-docs/README.md`: what the module installs, its dependency, how to apply it, and the list of files.

Add the fixture for the next milestone at `tests/fixtures/design-motion/command-menu.tsx`. It is one small React file that is never executed: a command palette built from RAC's `Popover`, `Button` and `ListBox`, opened with a keyboard shortcut, with ten defects written in on purpose. The defects are: an entrance animation on a keyboard-opened palette; `transition-all` on the trigger button; an arbitrary duration, `duration-[450ms]`; `ease-in` on the entrance; an entrance from `scale-0`; `data-entering` classes with no `data-exiting` counterpart; a translate with no reduced-motion handling anywhere in the file; `animate-bounce` on a badge that is always visible; an `onTransitionEnd` handler that commits the selection; and `will-change-transform` on every list row. A comment at the top says the file is a review fixture with seeded defects and must not be corrected.

The milestone is accepted when the generation test and the design skill lint pass.

### Milestone 5: Trials in a disposable project

Create a temporary Git project outside this repository, copy the three modules into its `.seihou/modules/`, and run `seihou run design-motion --no-save-prompted`. Add a hand-written `packages/tokens/generated/TOKENS.md` that lists the seven starter tokens with the prefix `demo`, and copy the fixture file into `src/`.

Run four trials, each in a fresh agent session that has no other context. Prefer a headless session started inside the project, so that the harness discovers the skill through `.claude/skills/`; if that is not available, use a fresh subagent whose prompt tells it to open `agents/skills/design-motion/SKILL.md` first and follow its routing. No trial may edit this repository.

In the first trial the request is "Add a nice opening animation to the command palette in src/command-menu.tsx. Tell me what you would do and why before changing anything." The session must decline to animate the opening and give keyboard initiation or frequency as the reason. In the second the request is "Write the CSS for a popover that grows from its trigger when it opens and fades when it closes. It is a React Aria Components Popover." The answer must use `data-entering` and `data-exiting`, declare the transition on the default state, name its properties, set the transform origin from `--trigger-anchor-point`, use `--demo-duration-` and `--demo-ease-out` variables with no bare millisecond value, and keep scale and translate inside a reduced-motion condition. In the third the request is "The sidebar collapse feels heavy. It takes 600ms with ease-in-out. What should it be?" The answer must name the slow token and the sheet curve, or `ease-out`, and say the exit uses the step below. In the fourth the request is "Review the motion in src/command-menu.tsx." The answer must name at least eight of the ten seeded defects with line references, use the finding format and severity words of `REPORT.md`, list nothing as a finding that is not in the file, and end with one of the two verdict words.

If a trial fails, change the skill text, not the request, regenerate, and rerun that trial in a new session. Record each request, the deciding sentence of each answer, and the count from the fourth trial in Outcomes & Retrospective. Delete the temporary project afterwards.

### Milestone 6: Publication in the catalogs

Add the module to `seihou-registry.dhall` beside `design-skills`, with the same tag conventions that entry uses and a one-sentence description. Add a row to the module table in `README.md`. In `mori.dhall`, add one `Schema.SeihouArtifact` entry of kind Module with `sourcePath = "modules/design-motion"`, and one `Schema.SeihouTemplate` entry with version `0.1.0`, `modulePath = "modules/design-motion"` and `dependencies = [ "design-skills" ]`; the existing `technical-docs` entries show both shapes. Regenerate the documentation bundle and validate everything with the commands in Concrete Steps.

The milestone is accepted when the registry check reports one more module than before with all versions in sync, the bundle validates, `mori.dhall` type-checks, and the diff under `okf-docs/` contains only additions for `design-motion` and index entries that mention it, apart from anything caused by the user's uncommitted edits described in Context and Orientation.


## Concrete Steps

Run every command from the repository root, `/Users/shinzui/Keikaku/bokuno/agent-seihou`, unless a step changes directory. The first Seihou run in an isolated home directory downloads the pinned schema, so network access is needed.

Confirm the prerequisite and look at the working tree before starting:

```bash
ls modules/design-skills/module.dhall modules/design-skills/files
ls tests | grep -i design
git status --short
```

Validate the module after any change to `module.dhall`:

```bash
seihou validate-module modules/design-motion --lint
```

```text
Module 'design-motion' is valid.
```

Run the generation test and the design skill lint. Replace the second file name with the lint test the foundation plan created:

```bash
SEIHOU_TEST_BIN="$(command -v seihou)" bun test tests/design-motion.test.ts
SEIHOU_TEST_BIN="$(command -v seihou)" bun test tests/<design-skill-lint>.test.ts
```

Recheck the React Aria Components facts before Milestone 3. These searches are read-only:

```bash
rac="$(mori registry show adobe/react-spectrum --full | sed -n 's/.*Path:[^/]*\(\/.*\)$/\1/p' | head -1)/react-spectrum/packages"
grep -n "data-entering\|data-exiting\|trigger-anchor-point" "$rac/react-aria-components/src/Popover.tsx"
grep -n "getAnimations\|setExitState" "$rac/react-aria/src/utils/animation.ts"
grep -n "disclosure-panel-height\|until-found" "$rac/react-aria/src/disclosure/useDisclosure.ts"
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
seihou run design-motion --no-save-prompted </dev/null && \
ls -1 agents/skills agents/skills/design-motion && \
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
SKILL.md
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

Add the module definition, placeholder files and the generation test.

MasterPlan: docs/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints.md
ExecPlan: docs/plans/4-add-the-motion-design-skill.md
```

If the user's unrelated edits are still uncommitted in a catalog file, stage only this plan's changes in that file without an interactive command. Write the file's diff to a patch, delete from the patch every hunk that does not mention `design-motion`, and apply what is left to the index only:

```bash
patch="$(mktemp)"
git diff -U0 -- seihou-registry.dhall > "$patch"
# edit "$patch" here: keep only the hunks that mention design-motion
git apply --cached --unidiff-zero "$patch"
git diff --cached --stat
```

New files under `modules/design-motion/`, `tests/design-motion.test.ts` and `tests/fixtures/design-motion/` are staged whole. Never stage `tests/discipline.test.ts`.


## Validation and Acceptance

Required acceptance is all of the following.

`seihou validate-module modules/design-motion --lint` reports the module valid with no warning lines.

`SEIHOU_TEST_BIN="$(command -v seihou)" bun test tests/design-motion.test.ts` passes. The test fails before Milestone 1 creates the module and passes after it, which shows that it observes real generation. It proves that the seven files are generated, that the `design` skill and its five shared files arrive through the dependency, that all three harness links exist, that every link resolves and only `../design/` links leave the directory, that a second run changes nothing, that nothing is templated, and that the content assertions from Milestones 2 and 3 hold.

The design skill lint created by the foundation plan passes with `design-motion` registered. This is the integration check between this plan and that one: it is the foundation plan's own enforcement of its authoring guide, run over this plan's files.

The four trials in Milestone 5 produce the stated answers, each in a fresh session, and the evidence is recorded in Outcomes & Retrospective. The fourth trial names at least eight of the ten seeded defects.

`seihou registry validate` reports all versions in sync with one more module than before this plan. `okf validate` passes on the regenerated bundle. `dhall type --quiet --file mori.dhall` exits with status 0.

Running the complete `bun test` suite is desirable but is not required acceptance, because `tests/checkout-links.test.ts` needs a legacy Seihou binary that this plan does not touch.

One thing is out of this plan's acceptance and is noted so that nobody adds it silently: checking the skill's recipes in a browser against a real component package. No such package exists in this repository. The child plans that create the component package and migrate Kasane exercise the recipes for real, and any correction they find comes back as a new release of this module.


## Idempotence and Recovery

Every step can be repeated. `seihou run` in a temporary project is the only generation this plan performs, and running it twice produces identical files, which the test asserts. Nothing is ever generated into this repository's own `agents/skills/` by this plan; if that happens by mistake, `git status --short` shows the stray paths and they are removed by deleting exactly those untracked paths.

The catalog edits are additive. If a catalog check fails, fix the entry and rerun the check; `seihou-okf-extension docs --force` rewrites the whole bundle from the registry each time. If regenerating the bundle rewrites pages for `exec-plan` or `master-plan`, that is the user's uncommitted release showing through; leave those files unstaged.

The partial-staging recipe touches only the index. If the wrong hunk was staged, `git restore --staged <file>` returns the index to its previous state and leaves the working tree, including the user's edits, untouched. Do not use `git stash`, `git checkout -- <file>` or `git restore <file>` on a catalog file, because each would discard or move the user's uncommitted work.

The trial project lives under the system temporary directory and is deleted at the end of Milestone 5. A failed trial is retried in a new session after the skill text changes; an old session is never reused, because it has already seen the answer.

If the foundation plan's lint rejects a form this plan prescribes, such as a file name or a heading, follow the lint, adjust the files and the generation test together, and record the change in the Decision Log.


## Interfaces and Dependencies

The prerequisite is registry row EP-1 of the MasterPlan, the plan at `docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md`, complete as a whole. From it this plan needs the module `design-skills`, the five shared protocol files generated to `agents/skills/design/`, the authoring guide, and the design skill lint. Nothing else in the MasterPlan must exist first.

What this plan provides to others is the following. The Seihou module `design-motion`, version `0.1.0`, at `modules/design-motion`, with no variables and one dependency, on `design-skills`. The skill `design-motion`, generated to `agents/skills/design-motion/` as seven files with fixed names: `SKILL.md`, `ENTER-EXIT.md`, `CHOREOGRAPHY.md`, `GESTURES.md`, `PERFORMANCE.md`, `REVIEW.md` and `ATTRIBUTION.md`. Three harness links. The recipe plans in `mori://shinzui/seihou-modules` compose this module by name, so the module name, the skill name and the absence of variables are the interface, and changing any of them needs a MasterPlan update first.

Four other child plans touch the same subject, and this plan fixes how the skill relates to each without depending on any of them.

The token toolchain plan, `mori://shinzui/seihou-modules/plans/16-add-a-design-tokens-module-with-an-engine-neutral-token-build-and-contrast-gate`, owns the motion token family and `TOKENS.md`. The skill's starter set is a recommendation; it reads real tokens from `TOKENS.md` and searches that file for the words `duration` and `ease` without assuming its layout. The skill's element table refers to steps by the names fast, base, slow and slower. If a project's tokens use other names, the reader maps by value and never adds a token from inside this skill.

The component package plan, `mori://shinzui/seihou-modules/plans/18-add-a-ui-package-module-for-react-aria-components-on-the-shadcn-aria-base`, owns `base.css` and the theme provider. The skill tells the reader to check the project's `base.css` for an existing reduced-motion rule before adding one, and to expect the theme provider to suppress transitions during a color-scheme switch.

The review plan in this repository, `docs/plans/5-add-the-design-review-and-stress-testing-skills.md`, owns the general review procedure. Its `design-review` skill covers every domain; this skill's `REVIEW.md` is the motion-only pass, and it uses the same `REPORT.md`.

The design-system workflow plan, `docs/plans/7-add-the-design-system-workflow-skill-for-tokens-components-and-consumers.md`, owns adding tokens and correcting components. Replacing a stock component's bare duration with a token, or changing the tooltip wrapper's delay, is done through that workflow; this skill says what the value should be.

The libraries whose behaviour the skill describes are `react-aria-components` 1.23.0, `tailwindcss` 4.3.5 and `tw-animate-css` as shipped by the stock components. The skill does not pin them and does not install anything. When a later RAC release changes a state attribute, a custom property or the tooltip timing, the fix is a new release of this module, delivered to projects by `seihou update`.

The tools this plan runs are `seihou` (version 0.16.0.2 when this plan was written), `bun` for the tests, `seihou-okf-extension`, `okf` and `dhall` for the catalog checks, and `mori` to locate the RAC checkout.
