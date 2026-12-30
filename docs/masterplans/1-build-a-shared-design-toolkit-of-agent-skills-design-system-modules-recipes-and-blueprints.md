---
id: 1
slug: build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints
title: "Build a shared design toolkit of agent skills, design-system modules, recipes and blueprints"
kind: master-plan
created_at: 2026-12-30T22:54:47Z
provenance:
  created_by:
    model: "claude-fable-5-2"
    harness: "claude-code"
    at: 2026-12-30T22:54:47Z
---

# Build a shared design toolkit of agent skills, design-system modules, recipes and blueprints

This MasterPlan is a living document. The sections Progress, Surprises & Discoveries,
Decision Log, and Outcomes & Retrospective must be kept up to date as work proceeds.
If durable project context changes, update or create ADRs in docs/adr/ in the same change.
Implement the child plans in the order the Dependency Graph gives, without stopping for
confirmation between them. Pause only for something that needs the user's judgment, such as
a change to the scope of the initiative.


## Vision & Scope

Today every user-interface project in this workspace builds its design layer by hand. Fourteen projects under `/Users/shinzui/Keikaku/bokuno` use React with React Aria Components, and they disagree on token names (four naming schemes), color formats, dark-mode mechanisms (five), radius bases, fonts and lint rules. The same thirty-eight components exist as 241 copied files with 144 distinct contents, and the same upstream component bugs were fixed separately in several repositories. One project, Kasane, solved the problem properly for itself: it has layered design tokens, a contrast gate, a lint policy that enforces the tokens, and a component registry. Nothing generates that setup for the next project, and no agent skill tells an agent how to design well on this stack.

After this initiative, a new project gets that whole design layer from one command, and an agent working in it has a small set of skills that know the stack. Concretely, the user can do the following.

Run one Seihou recipe to create a design-system repository, a web application, a landing page, a personal site, or a themed documentation site. Each one arrives with design tokens that build and pass a contrast gate, a lint policy that rejects raw colors and off-token values, a component package on the shadcn React Aria base, and only the agent skills that kind of project needs.

Ask an agent to add a token or a component to a design system and get the same result every time, because one skill carries the workflow, the definition of done, and the known upstream defects.

Ask an agent to design, review, stress-test or animate an interface and get work that follows written rules with exact values, drawn from three reference skill collections and rewritten for React Aria Components, the shadcn React Aria base, and modern CSS.

Improve a rule or a script once, release the module, and pull the improvement into every project with `seihou update`, without losing project-owned files.

The scope has four deliberate boundaries. Native mobile applications are not built here: the token build emits a platform-neutral resolved file as the seam, mobile-web quality rules are part of the skills, and a React Native bootstrap is a follow-up initiative. Astryx, Meta's design system, is not integrated here: the token build has an adapter boundary and a naming scheme that keeps the door open, and an Astryx adapter is a follow-up. Existing applications other than Kasane are not migrated here: the initiative delivers an adoption blueprint that makes those migrations repeatable. Kasane itself is migrated onto the shared modules as the real-world proof, by the user's decision on 2026-12-30; its consumer Hiroba is verified against the migrated Kasane but not modified.

These terms are used throughout.

Seihou is the user's scaffolding tool (`mori://shinzui/seihou`). A Seihou module is a versioned directory with a `module.dhall` and a `files/` directory; `seihou run <module>` writes its files into a project. A file has a lifecycle. A managed file is owned by the module, and `seihou update` three-way merges a newer release into it while keeping local edits. A seed file is created once and then belongs to the project; Seihou never overwrites it. A recipe is a named composition of modules, possibly from more than one Seihou registry. A blueprint is an agent-driven task: Seihou applies some base modules and then starts an agent with a prompt and reference files. A Seihou registry is a Git repository that indexes modules, recipes and blueprints in `seihou-registry.dhall`. Two Seihou registries matter here: this repository, `mori://shinzui/agent-seihou`, which holds agent skills, and `mori://shinzui/seihou-modules`, which holds project scaffolds.

Mori is the user's project registry. A `mori://` URI is the canonical way to name a project or an artifact in another repository, and `mori path <uri>` resolves one to a location on disk.

React Aria Components, written RAC below, is Adobe's accessible, unstyled React component library (`mori://adobe/react-spectrum`). shadcn/ui (`mori://shadcn-ui/ui`) is a collection of copyable components installed by the `shadcn` command-line tool. Its React Aria base is the set of shadcn components built on RAC; the style used in this workspace is named `aria-nova`. A component registry, in shadcn's sense, is a set of JSON files that the `shadcn` tool reads to install component source into a project. This plan always says "component registry" for that and "Seihou registry" for the other meaning.

A design token is a named design value such as a color or a radius. This plan uses three layers of color tokens: a palette of raw ramps, roles that give palette steps a job per color scheme, and domain semantics that name product concepts. DTCG is the Design Tokens Community Group JSON format used for token source files. A pairing is a foreground role and a background role that are used together, and the contrast gate is the build step that refuses to write output when a pairing misses its required contrast ratio.

`@shadcn/lint` is the linter the user calls "shadcn/ui lint": an Oxlint plugin with six rules that reject raw colors, arbitrary values, inline styles, unknown classes, dynamic class names and restyling of design-system components.

Kasane (`mori://shinzui/kasane`, at `/Users/shinzui/Keikaku/bokuno/kasane`) is the design system for the user's Kikan products, and Hiroba (`mori://shinzui/hiroba`) is the first application that consumes it.


## Decomposition Strategy

The work divides along one line that the user already draws: agent skills live in this repository, and deterministic scaffolding lives in `mori://shinzui/seihou-modules`. Inside each side the split is by functional concern, and each child plan produces something that can be verified alone.

On the skill side there are five concerns. The foundation and core knowledge come first: the conventions every design skill follows, the shared protocol files, and the skills for craft and accessibility. Motion is its own plan because its source material is large and its module is optional per project. Review and stress-testing are the verification procedures. Brief and exploration are the direction-setting procedures for new work. The design-system workflow skill is last on this side because it documents commands and files that only exist once the scaffolding modules do.

On the scaffolding side there are seven concerns, and they follow the layers Kasane proved: the token toolchain, the lint enforcement that reads the token output, the component package that uses both, the distribution of components to other repositories, the workspace and application scaffolds with the recipes that compose everything, the content-site recipes, and the blueprints that drive the agent-led parts of bootstrapping and adoption.

The thirteenth plan migrates Kasane. It lives in the Kasane repository because that is where its commits land.

Three alternatives were rejected. A single skill with many commands, as one reference collection does it, would install every procedure in every project and defeat the requirement that each project carry only what it needs. One large scaffold module that seeds a whole workspace, as the existing `docs-microapp` module does, would make every file project-owned and nothing updatable, which is the opposite of a shared base that is easy to improve. Publishing the token toolchain as an npm package would need publishing infrastructure that does not exist, while Seihou already delivers and updates managed files.

The design is generalized from Kasane instead of invented. Kasane's repository layout, script names, token layering and lint policy are the defaults of the new modules, so that the migration in the last proof plan is an adoption in place and so that two years of the user's decisions carry over.

The following Architecture Decision Records shaped the decomposition.

In this repository, [ADR 1](../adr/1-keep-safety-critical-blueprints-self-contained.md) requires a blueprint prompt to carry its safety rules inline, to grant extra tools only on purpose, and to run debug renders in disposable copies. It applies to the blueprint plan.

In `mori://shinzui/seihou-modules`, four records apply. They are plain Markdown files with no Mori artifact handle yet, so each is named by project URI and project-relative path, and the artifact-level URI is pending. `docs/adr/3-separate-managed-scaffold-nix-wiring-from-user-extensions.md` gives the Bun base module `nix-bun-flake` an option, `bun.starter-files=false`, that lets a dependent module own the root package files, and reserves `flake.module.nix` for the user. `docs/adr/4-preserve-authored-content-during-fumadocs-adoption.md` and `docs/adr/5-share-one-checked-runtime-scope-and-verify-managed-adoption.md` set the rule that adopting a module into an existing project must preserve authored content and be verified. `docs/adr/11-relaunch-legacy-fumadocs-sites-with-a-blueprint-and-shared-module-options.md` is the precedent for pairing a deterministic recipe with a blueprint for the agent-led part.

In `mori://shinzui/kasane`, nine records under `docs/adr/` are the direct source of the scaffolding design; they too have no artifact handle yet. `0001` adopts the stack and `@shadcn/lint`. `0002` authors tokens as DTCG JSON and builds them in the repository. `0003` shares one lint policy file. `0004` restricts toned components to two props, `tone` and `emphasis`. `0005` distributes components through a generated component registry. `0007` adds the radius family and the scrim role. `0008` republishes corrected stock components under their stock names. `0009` versions the tokens package by what it ships.

Four records in sibling applications confirm the stack: `mori://shinzui/keiro-ui/okf/adrs/concepts/ADR-6` and `mori://shinzui/keiro-ui/okf/adrs/concepts/ADR-8` (shadcn on the React Aria base), `mori://shinzui/kansoku-ui/okf/adrs/concepts/ADR-6`, `mori://shinzui/mori-ui/okf/adrs/concepts/ADR-3` and `mori://shinzui/en-ui/okf/adrs/concepts/ADR-1` (one component package on RAC per application).

Six friction entries in sibling applications name upstream defects and traps that the component workflow and the scaffolds must carry as known corrections: `mori://shinzui/hiroba/okf/friction-log/concepts/FRIC-4` (stock overlays need a scrim role), `mori://shinzui/hiroba/okf/friction-log/concepts/FRIC-5` (the sidebar's `data-active="false"`), `mori://shinzui/hanmoto-ui/okf/friction-log/concepts/FRIC-2` (the Switch label inside the track), `mori://shinzui/en-ui/okf/friction-log/concepts/FRIC-1` (the Checkbox label inside the box), `mori://shinzui/kansoku-ui/okf/friction-log/concepts/FRIC-3` (Tailwind does not scan a sibling package), and `mori://shinzui/mori-ui/okf/friction-log/concepts/FRIC-1` (RAC tables fail server rendering when composed like HTML tables). One more lives in Kasane at `docs/friction-log/1-nix-flake-check-cannot-run-oxlint-js-plugins-in-the-pre-commit-sandbox.md` (project `mori://shinzui/kasane`, artifact-level URI pending): the Nix pre-commit check cannot load an Oxlint JavaScript plugin, so that check is disabled and `just check` carries the lint.

The three reference skill collections are outside Mori and are cited by upstream address. They are read as reference and rewritten, never copied: `https://github.com/emilkowalski/skills` (MIT, read at commit `3ee2f06`), `https://github.com/jakubkrehel/skills` (MIT, read at commit `46f3c57`), and `https://github.com/pbakaus/impeccable` (Apache-2.0, read at commit `98b3a9d`; its two mobile references derive from `ehmo/platform-design-skills` under MIT). Local checkouts are under `/Users/shinzui/Keikaku/hub/agents/ui-skills/`, in the directories `emilkowalkski`, `jakubkrehel` and `impeccable`.


## Exec-Plan Registry

| # | Title | Path | Hard Deps | Soft Deps | Status |
|---|-------|------|-----------|-----------|--------|
| 1 | Design skill foundation with the core craft and accessibility skills | docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md | None | None | Not Started |
| 2 | Motion design skill | docs/plans/4-add-the-motion-design-skill.md | EP-1 | None | Not Started |
| 3 | Design review and stress-testing skills | docs/plans/5-add-the-design-review-and-stress-testing-skills.md | EP-1 | EP-7 | Not Started |
| 4 | Design brief and exploration skills | docs/plans/6-add-the-design-brief-and-exploration-skills.md | EP-1 | EP-5 | Not Started |
| 5 | design-tokens module | mori://shinzui/seihou-modules/plans/16-add-a-design-tokens-module-with-an-engine-neutral-token-build-and-contrast-gate | None | EP-1 | Not Started |
| 6 | design-lint module | mori://shinzui/seihou-modules/plans/17-add-a-design-lint-module-that-enforces-design-tokens | EP-5 | None | Not Started |
| 7 | ui-package module | mori://shinzui/seihou-modules/plans/18-add-a-ui-package-module-for-react-aria-components-on-the-shadcn-aria-base | EP-5, EP-6 | None | Not Started |
| 8 | ui-registry and ui-consumer modules | mori://shinzui/seihou-modules/plans/19-add-registry-distribution-and-consumer-sync-modules-for-design-system-components | EP-7 | None | Not Started |
| 9 | Design-system workflow skill | docs/plans/7-add-the-design-system-workflow-skill-for-tokens-components-and-consumers.md | EP-1, EP-5, EP-6, EP-7, EP-8 | EP-3 | Not Started |
| 10 | Migrate Kasane onto the shared modules | mori://shinzui/kasane/plans/10-migrate-kasane-onto-the-shared-design-system-modules | EP-5, EP-6, EP-7, EP-8, EP-9 | EP-1, EP-3 | Not Started |
| 11 | ui-workspace and tanstack-start-app modules, design-system and web-app recipes | mori://shinzui/seihou-modules/plans/20-add-ui-workspace-and-tanstack-start-app-modules-with-design-system-and-web-app-recipes | EP-1, EP-2, EP-3, EP-4, EP-5, EP-6, EP-7, EP-8, EP-9 | EP-10 | Not Started |
| 12 | Content-site recipes | mori://shinzui/seihou-modules/plans/21-add-content-site-recipes-for-landing-pages-personal-sites-and-themed-docs-sites | EP-11 | None | Not Started |
| 13 | Blueprints that bootstrap and adopt a design system | mori://shinzui/seihou-modules/plans/22-add-blueprints-that-bootstrap-and-adopt-a-design-system | EP-11, EP-12 | EP-10 | Not Started |

Status values: Not Started, In Progress, Complete, Cancelled.
Hard Deps and Soft Deps reference other rows by their # prefix (e.g., EP-1, EP-3).
A whole-child hard dependency requires that child to be Complete. If only a milestone's
accepted output is needed, name it explicitly (e.g., EP-1 M1) and explain it below.

Rows 1 to 4 and 9 are files in this repository. Rows 5 to 8 and 11 to 13 are files under `docs/plans/` in `mori://shinzui/seihou-modules`, at `/Users/shinzui/Keikaku/bokuno/seihou-modules`. Row 10 is a file under `docs/plans/` in `mori://shinzui/kasane`, at `/Users/shinzui/Keikaku/bokuno/kasane`. The file name of each is the last segment of its URI with `.md` added. Each child records this MasterPlan in its `master_plan` frontmatter field, and commits made for a child in another repository carry the trailer `MasterPlan: mori://shinzui/agent-seihou/masterplans/1-build-a-shared-design-toolkit-of-agent-skills-design-system-modules-recipes-and-blueprints`.


## Dependency Graph

The plans form two chains that meet in the middle.

The skill chain starts at EP-1. EP-1 creates the conventions every design skill follows, the shared protocol files that the other skills link to, the lint that checks skill files, and the Seihou module `design-skills` that every other skill module depends on. EP-2, EP-3 and EP-4 each add a skill module that declares that dependency, links to those files, and registers itself with that lint, so each needs EP-1 complete. They are independent of one another and can proceed in any order or in parallel.

The scaffolding chain starts at EP-5 and is strictly ordered, because each layer reads the output of the one before. EP-6 points the linter at the stylesheet EP-5 generates. EP-7 imports that stylesheet and defines where components and their examples live. EP-8 packages what EP-7 defines and installs it somewhere else.

EP-1 and EP-5 have no dependencies and are in different repositories, so they are the two starting points and can run in parallel.

EP-9 joins the chains. The design-system skill tells an agent which commands to run and which files to edit to add a token or a component, and its acceptance exercises those steps in a generated project, so it needs EP-5 through EP-8 complete as well as EP-1.

EP-10 is the first integration gate. It adopts the four scaffolding modules and the skills into Kasane. It runs before the recipe plans on purpose: Kasane is the real system the modules were generalized from, and any mismatch it finds is cheaper to fix before three more plans build on the modules. EP-10 does not block EP-11, EP-12 or EP-13; it is a soft dependency for them. If EP-10 is paused at its publication step (see Integration Points, publication), continue with EP-11.

EP-11 composes everything into recipes, so it needs every module it composes: all five skill modules and all four scaffolding modules. EP-12 reuses the workspace and application modules EP-11 creates. EP-13 uses the recipes from EP-11 and EP-12 as blueprint base modules.

A single implementer should work in this order: EP-1 and EP-5; then EP-6, EP-7 and EP-8 interleaved with EP-2, EP-3 and EP-4; then EP-9; then EP-10; then EP-11, EP-12 and EP-13. Switching between the two repositories is expected and needs no confirmation.


## Integration Points

Each integration point names one owning plan. The owner defines the artifact; the other plans consume it as written here and raise a discrepancy in this MasterPlan's Surprises & Discoveries instead of diverging.

### Skill family and shared protocol files

EP-1 owns this; EP-2, EP-3, EP-4 and EP-9 conform.

The skill names are fixed and are not configurable, so that skills can name one another. EP-1 creates the module `design-skills` with three skills: `design`, the entry skill that reads project context, applies the pre-edit rules and routes to the others; `design-craft`, the knowledge of typography, color use, layout, surfaces, icons and interface writing; and `design-a11y`, accessibility beyond what RAC guarantees. EP-2 creates the module `design-motion` with the skill `design-motion`. EP-3 creates the module `design-review` with the skills `design-review` and `design-stress`. EP-4 creates the module `design-direction` with the skills `design-brief` and `design-explore`. EP-9 creates the module `design-system-skills` with the skill `design-system`. The routing table in the `design` skill lists all nine names from the start and says "if installed" for the ones outside `design-skills`, so later plans do not edit it.

Shared protocol files exist once, in the `design` skill directory, and are generated to `agents/skills/design/` in a project. They are `CONTEXT.md` (the project context files and their precedence), `FLOOR.md` (what to verify and what to refuse before any interface edit), `STACK.md` (how this stack is used and what RAC already guarantees), `MODERN-CSS.md` (which CSS features to use and under what condition), and `REPORT.md` (the one severity scale, the finding format and the verdict words). Every other design skill links to them by the relative path `../design/<FILE>.md`. That works because skill directories are siblings both under `agents/skills/` and under the harness directories that symlink to them, and because every other design skill module declares a Seihou dependency on `design-skills`. This is the one permitted link that leaves a skill directory.

The severity scale in `REPORT.md` has three levels, high, medium and low, a fixed list of fifteen escalation triggers that are always high, and two verdict words, Block and Approve. Block means the scope reviewed has at least one high finding; when the scope is a change, a high finding the change neither introduced nor made worse is listed as already present and does not block. `REPORT.md` also defines the finding table (Severity, Area, Location, Before, After, Why), the report's parts, and the fix ladder that every proposed fix follows: delete the thing, use what the platform or RAC provides, reuse what the project has, correct the value, and only then add something. No skill defines its own scale or restates the ladder. EP-3's `design-review` skill owns the layout of a saved snapshot file and how findings are tracked between snapshots.

EP-1 also owns the authoring guide for design skills, `docs/guides/design-skill-authoring.md`, and the tests that enforce it: the lint `tests/support/design-skill-lint.ts`, run by `tests/design-skill-lint.test.ts`, and the generation test `tests/design-skills.test.ts`. Both read the list of modules in `tests/support/design-skills.ts`. Later skill plans add their module to that list instead of writing their own tests. The lint requires every file in a skill directory to be reachable by links from its `SKILL.md`, and it accepts support files that are not Markdown, such as the scripts EP-3 ships.

Each rule has one owning skill. Reduced motion is the case that touches three plans: the requirement belongs to `design-a11y` (EP-1), the stylesheet mechanism to the managed `base.css` (EP-7), and the technique for writing motion that degrades well to `design-motion` (EP-2). Skill text is never templated with project values: a skill discovers the project's prefix, paths and commands from the files described below. That keeps managed skill files identical across projects, so `seihou update` merges cleanly.

### Project design context files

EP-1 defines the formats in `CONTEXT.md`; EP-4's `design-brief` skill writes the files; every skill reads them; EP-5 generates the token reference.

`PRODUCT.md` at the repository root holds product truth: users, purpose, positioning, constraints, accessibility commitments and the platform. It holds no visual decisions. `DESIGN.md` at the repository root holds durable visual decisions in prose, named rules, and a section titled "Where it lives" that points to the token sources, the generated token reference, the component package and the lint policy. A rule names the token for anything a token carries and gives an exact number only for a decision no token carries; it never restates a token's value. In a project that consumes a design system, `DESIGN.md` is short: a section titled "Design system" names the system by the `origin.location` value of `vendor/<prefix>.source.json`, and the rest records only what the system leaves open. A surface brief at `docs/design/briefs/<slug>.md` records the kind of one screen or page and its direction. `CONTEXT.md` owns the brief's shape, which is nine sections (Surface, Kind, Audience and job, Constraints, Content and states, Direction, Out of scope, Open questions, Status) with a direction contract of six blocks (Thesis, First view, Structure, System, States, Avoid); EP-4's `design-brief` skill owns the procedure for writing one. A review snapshot at `docs/design/reviews/<date>-<slug>.md`, dated year, month and day, records a review's findings. On a visual question `DESIGN.md` wins, on a product or voice question `PRODUCT.md` wins, and on one surface's strategy its brief wins.

A surface has one of three kinds, and the kind selects which rules apply: operate, for a screen where someone completes a task; read, for a page someone reads; persuade, for a page that asks someone to decide. Recipes do not create these files with placeholder text. The `design` skill handles their absence: a narrow change proceeds without them, and a new surface is routed to `design-brief`. A scaffold may state an application's default kind before any brief exists, in a managed file `apps/<app>/SITE.md`; EP-12 writes it from the variable `site.surface`, `CONTEXT.md` names it as the fallback, and a brief overrides it.

The token build writes `packages/tokens/generated/TOKENS.md`, a generated inventory of every role with its value in each color scheme, every pairing with its measured contrast, and every non-color token. `DESIGN.md` links to it and never repeats its values.

### Token contract

EP-5 owns this; EP-6, EP-7, EP-8, EP-9, EP-10, EP-11 and EP-12 consume it.

Token sources are DTCG JSON files in `tokens/` at the repository root, and they are seeds. The toolchain that builds them is managed source under `packages/tokens/src/`, written in TypeScript and run with Bun. Generated output is committed under `packages/tokens/generated/`. The package is named `<scope>/tokens`, where the scope comes from the shared variable `design.scope`.

The build writes five files with fixed names. `tokens.css` is plain CSS custom properties with no Tailwind syntax, and it is the engine-neutral contract. `tailwind.css` is the Tailwind CSS version 4 adapter: it maps the custom properties into Tailwind's theme and defines the `dark` variant, and it requires `tokens.css` to be loaded. `tokens.ts` exports typed token names. `tokens.json` holds resolved values per color scheme in a platform-neutral shape, and it is the seam for a later native or Astryx adapter. `TOKENS.md` is the reference described above. Each output is written by one emitter behind a common interface, so that adding an adapter adds a file and changes no other. The package exports the stylesheets as `<scope>/tokens/tokens.css` and `<scope>/tokens/tailwind.css`, and `tokens.json` includes the declared pairings, which the documentation app in EP-8 reads.

One seed, `tokens/tokens.config.json`, configures the build: the source files, the form of the color scheme (`light-dark` or `blocks`), whether the root follows the operating system, aliases, and two optional outputs that are off by default. `outputs.docsCss` writes a stylesheet for a documentation site, and `outputs.combinedCss` writes a single combined stylesheet under a chosen file name, which is how Kasane keeps its existing `kasane.css`. A color may be authored as hex or OKLCH, must lie inside sRGB, and is emitted as hex, so the measured color and the rendered color are the same; wide-gamut output would be another emitter. Domain semantics, meaning the tones and emphases a product maps its concepts to, are an optional source and are part of the contract. The built output for the starter tokens ships as seeds, so a fresh project passes `tokens:build --check` before it has built anything.

Custom property names follow three rules. Palette steps are `--<prefix>-<ramp>-<step>`, where the prefix comes from the shared variable `design.prefix`, and they are never exposed to Tailwind's theme, so a component cannot reach past the roles. Color roles and the radius base use shadcn's variable names without a prefix, such as `--background`, `--primary`, `--muted-foreground`, `--ring` and `--radius`, because the linter, third-party component registries and the Fumadocs shadcn theme all expect those names. Every other token uses the prefix, as in `--<prefix>-duration-fast`, `--<prefix>-ease-out`, `--<prefix>-shadow-raised` and `--<prefix>-font-sans`, because unprefixed names in those families collide with theme namespaces that Tailwind and Astryx both claim.

Color scheme is expressed with the CSS `light-dark()` function, so each role is declared once:

```css
:root {
  color-scheme: light;
  --background: light-dark(var(--kasane-kinari-50), var(--kasane-sumi-900));
}
.light { color-scheme: light; }
.dark { color-scheme: dark; }
```

The root value of `color-scheme` is `light` by default and `light dark` when the project opts into following the operating system. The classes exist so that a class-based theme provider and Tailwind's `dark:` variant keep working. EP-5 must prove this form in a real Tailwind build, in class mode and in system mode, before it builds the remaining token families. If the proof fails, EP-5 falls back to two blocks, `:root` and `.dark`, which is the form Kasane ships today, and records the reason here.

The token families are color, radius, typography, motion, elevation and layer. The Tailwind adapter maps roles to `--color-<name>` and never maps a palette step. It clears only Tailwind's own color and radius scales, and adds the other families beside Tailwind's. Duration and layer tokens become the utilities `duration-<name>` and `z-<name>` through the theme keys `--transition-duration-<name>` and `--z-index-<name>`, which Tailwind 4.3.5 reads but does not document; EP-5 tests both and writes a static `@utility` rule if a release stops reading them.

The starter motion tokens and the `design-motion` skill agree by name and value, and a change is made in both EP-5's seeds and EP-2's skill: durations `fast` 120ms, `base` 200ms, `slow` 320ms and `slower` 500ms, and easings `out` `cubic-bezier(0.23, 1, 0.32, 1)`, `in-out` `cubic-bezier(0.77, 0, 0.175, 1)` and `sheet` `cubic-bezier(0.32, 0.72, 0, 1)`. EP-5 owns the token names; the skill reads a project's real tokens from `TOKENS.md` and offers the starter set only when a project has none.

The contrast gate uses the WCAG ratios 4.5 to 1 for text and 3 to 1 for interface parts, composites translucent values before measuring, fails when a role has no pairing, and refuses to write output on failure. The standard scripts are `tokens:build`, `tokens:report`, which prints and writes nothing, and `tokens:release`.

### Lint policy contract

EP-6 owns this; EP-7, EP-8, EP-9, EP-10 and EP-11 consume it.

The project's policy is `design-system.lint.json` at the repository root. It is a seed, because it carries the project's own component contracts, and it extends a managed base policy that EP-6 ships. A component contract is an edit to that seed made by the component workflow in the `design-system` skill (EP-9), and each contract comes with a fixture that proves it. No scaffolding module writes contracts. The variable `design-lint.policy-owner`, true by default, says whether the project writes its own policy; `ui-consumer` binds it to false, because a consumer receives the design system's policy through the registry item `lint-policy`. That item is published flattened, with the base merged in and no `extends`, by a managed script that EP-6 ships and EP-8's registry build runs. A consumer therefore enforces exactly the policy the design system released, whatever version of the base it has, and Hiroba, which does not have the module yet, keeps working. `design-lint` has no Seihou dependency on `design-tokens`, so a consumer can have the lint without a token toolchain. The root `.oxlintrc.json` loads `@shadcn/lint` as an Oxlint JavaScript plugin, extends the project policy, and carries the `settings.shadcn` block itself, because Oxlint does not inherit settings through `extends`. The design lint runs inside the ordinary `bun run lint`; there is no separate command to forget.

The linter reads JSX and class helpers only. EP-6 therefore also ships managed boundary tests that scan stylesheets and class strings for what the linter cannot see: color literals outside the token package, palette custom properties outside the token package, and a short denylist of classes. Those tests live under `test/design-lint/` and run inside the ordinary `bun run test`. EP-6 must check early that the linter accepts the two RAC class patterns, a function-valued `className` and `composeRenderProps`, and that it reads role names from the generated `tailwind.css`.

Per Kasane's friction entry cited above, the Nix pre-commit flake check cannot load the plugin. Generated projects disable that one check and rely on `just check`.

### Component package contract

EP-7 owns this; EP-3, EP-8, EP-9, EP-10, EP-11 and EP-12 consume it.

The component package is `packages/ui`, named `<scope>/ui`. Components are one file each under `packages/ui/src/components/` with kebab-case names, built on RAC with `class-variance-authority` variants and the `cn` class helper. `packages/ui/components.json` selects the `aria-nova` style. `packages/ui/src/styles/globals.css` is a seed that imports, in a fixed order, Tailwind, the animation utilities, `shadcn/tailwind.css` (which defines the `data-open:` and `data-closed:` variants the stock `aria-nova` components use), the token package's `tokens.css` and `tailwind.css`, and a managed `base.css` that EP-7 ships. The token package it imports is `<scope>/tokens` unless the optional variable `design.tokens-package` names another, which is how a consumer's `packages/ui` imports the design system's tokens under its own scope. `base.css` holds the element defaults that the craft rules require of every project, such as text wrapping, the focus ring, reduced-motion handling and the mobile-web baseline. Only `packages/ui` imports `react-aria-components`; application code imports the package's components, and a lint rule enforces that boundary.

The module ships no component source apart from the theme provider and the class helper. The theme provider is a seed that exports `ThemeProvider` and `useTheme`, keeps the choice in a cookie so a server can render the right scheme, and defaults to light; an application passes it the cookie name and the initial theme and writes no second provider. Components enter a design system through the workflow in the `design-system` skill and enter an application through the component registry. This is what stops the copies from drifting again.

Each component has an examples file at `packages/ui/src/examples/<component>.examples.tsx` that exports its states by name. The examples are the single source for the documentation app in EP-8, the development preview route in EP-11, the stress fixtures written by the `design-stress` skill in EP-3, and the component definition of done in EP-9. EP-7 defines the shape of that file and ships one example of it. A seed `packages/ui/src/examples/pending.json` lists components that have no examples yet, and a managed test fails for any component missing from both, so coverage can only grow.

### Component distribution contract

EP-8 owns this; EP-9, EP-10, EP-11 and EP-13 consume it.

A design-system repository publishes two things: the tokens package as a tarball, and a component registry under the namespace `@<prefix>`. The registry source is `registry.json` at the repository root, generated by a managed script that rewrites imports to registry paths, and the built items are written under `apps/docs/public/r/`. Both are build output and are not committed. The item list is derived from the files of `packages/ui`, one item per component file with dependencies read from imports; a seed, `scripts/registry/registry.config.ts`, holds only what cannot be derived: exclusions, titles and descriptions, items made of several files, and items that are not component source, such as `lint-policy`. With the variable `registry.docs-app` set to false the module generates no documentation application, for a repository such as Kasane that already has one. The managed scripts live in `scripts/registry/`. `apps/docs` is a small Vite application that renders every component's examples and every pairing in both color schemes and serves the built registry. The scripts are `registry:build` and `registry:check`; the second installs every item into a scratch consumer and type-checks it.

The consumer side is the module `ui-consumer`. It records the origin and version of the design system in `vendor/<prefix>.source.json` and provides the script `design-system:sync`, which installs the tokens tarball and the registry items from a recorded origin. Its managed scripts live in `scripts/design-system/`. In the record a person edits `origin` and `items`, and the script writes `synced`; `origin.location` is the design system's `mori://` URI or a path, and `synced.commit` is the commit last synchronized. The module takes `design.prefix` as the design system's prefix, `design.tokens-package` as the design system's token package, and `design.system` as the origin, and it depends on `design-lint` and `ui-package`. EP-8 must prototype two origins before building the rest, a local path to a built registry and a GitHub address pinned to a tag, and record which one is the default. The expected default is the local path, which is what Kasane and Hiroba use today; the GitHub kind stays defined in the record's schema and is refused by the script until it is proven, which needs a pushed repository. A hosted registry URL is out of scope.

### Repository layout, root files and script names

EP-11 owns this; EP-5, EP-6, EP-7 and EP-8 conform to it from the start.

Every project uses one layout, whatever its size: `tokens/` for token sources, `packages/tokens`, `packages/ui`, and one or more applications under `apps/`, with `apps/web` for the product or site and `apps/docs` for a design system's documentation. A project that consumes a design system has no `tokens/` or `packages/tokens`. One layout means one set of paths in every skill, lint policy and recipe. The one exception is adoption into an existing application (EP-13): the modules add their standard directories beside the application without moving its code, and the real paths are recorded in the "Where it lives" section of `DESIGN.md`, which is where the skills look.

In seihou-modules the six design modules live under `modules/design/`, a new category: `design-tokens`, `design-lint`, `ui-package`, `ui-registry`, `ui-consumer` and `ui-workspace`, with `tanstack-start-app` beside them. Their tests are `scripts/test-*.py` and share `scripts/design_test_support.py` and the fixture root that EP-5 creates.

Root files that several modules would want to write, namely `package.json`, `.oxlintrc.json`, `.oxfmtrc.json`, `tsconfig.json`, `tsconfig.base.json`, `bunfig.toml`, `justfile` and the Vitest configuration, are seeded by exactly one module, `ui-workspace`, which EP-11 creates. It takes one variable, `workspace.role`, with the values `system`, `app` and `consumer`, which selects the wiring it seeds. It depends on `nix-bun-flake` with `bun.starter-files=false`, following the seihou-modules record on scaffold wiring cited above, and it ships a managed `nix/ui-workspace.nix` that turns off the pre-commit flake check. The toolchain modules from EP-5 through EP-8 write only inside their own directories and never touch a shared root file. A root file with a single owner stays with its module, as `design-system.lint.json` stays with `design-lint`. `.gitignore` is extended only by appending a missing line. Each one ships a managed `WIRING.md` beside its files that lists the root scripts, dependencies and configuration it needs; `ui-workspace` seeds exactly that wiring, and an adoption into an existing repository follows the same list by hand. Until EP-11 exists, the tests of EP-5 through EP-8 build a small fixture root that follows their own `WIRING.md`.

EP-11 also owns the application module `tanstack-start-app` and the recipes `design-system`, `web-app` and `web-app-consumer`. EP-12 extends the same module for static sites, behind the variable `app.rendering`, and adds the recipes `landing-page` and `personal-site`. Recipes install the skill modules a project of that shape needs and no more: `design-system` and the two site recipes install all five, `web-app` leaves out `design-motion`, and `web-app-consumer` installs `design-skills`, `design-review` and `design-system-skills`. A project adds a missing skill module later with one `seihou run`.

The script names are the contract between modules, skills and recipes, and they are Kasane's: `typecheck`, `lint`, `format`, `format:check`, `test`, `check`, `tokens:build`, `tokens:report`, `tokens:release`, `registry:build`, `registry:check` and, in a consumer, `design-system:sync`. `just check` runs the whole gate.

### Shared variables and pinned versions

EP-5 defines the variable names; EP-11 owns the version agreement test.

Two Seihou variables are shared by every scaffolding module so that a recipe binds them once: `design.scope`, the npm scope including the at sign, and `design.prefix`, the lowercase word used as the custom property prefix and the component registry namespace. `project.name` and `project.description` are exported by `nix-bun-flake` as today. In a consumer, `design.scope` is the application's own scope and `design.prefix` is the prefix of the design system it consumes.

The other variables each have one owner: `design.tokens-package` (EP-7, optional, required by `ui-consumer`), `design.system`, `registry.homepage` and `registry.docs-app` (EP-8), `design-lint.policy-owner` (EP-6), `workspace.role`, `app.rendering` and `app.port` (EP-11), and `site.surface` and `site.url` (EP-12). `site.surface` is a module variable holding a surface kind. It is distinct from `site.kind`, a variable of EP-13's `design-content-site` blueprint that chooses between a landing page and a personal site.

Each module pins exact versions in its own files. EP-11 adds a repository test in seihou-modules that fails when two design modules pin different versions of the same package. The versions known to work together on 2026-12-30 are React 19.3.1, `react-aria-components` 1.23.0, `tailwindcss` 4.3.5, `shadcn` 4.24.1, `@shadcn/lint` 0.2.5, `class-variance-authority` 0.7.1, `cn` 0.5.2, `tw-animate-css` 1.5.0, TypeScript 7.0.2 and Bun 1.4.4, with Oxlint 1.80 or newer. Every plan verifies a version against the npm registry before pinning it, because the local corpus can lag.

### Cross-registry composition and publication

EP-11 owns this; EP-10, EP-12 and EP-13 consume it.

Recipes in seihou-modules name skill modules from this repository with `source = Some "https://github.com/shinzui/agent-seihou.git"`, as the existing `fumadocs-site` recipe does. Tests do not need the network for this: they build disposable local Git registries from the two working trees, as `scripts/test-fumadocs-project.py` in seihou-modules does. EP-11's first milestone proves one recipe that composes a module from each registry that way.

Real use is different. A project's Seihou manifest records where each module came from, and `seihou update` fetches from there. Before EP-10 applies the modules to the real Kasane checkout, and before anyone uses a recipe outside a test, the commits in this repository and in seihou-modules must be pushed to GitHub. Pushing is outside these repositories and is the user's action. This is the one marked point in the initiative where the user must act. The implementer finishes everything that can be done first, including a full rehearsal of the Kasane migration in a scratch clone against local registries, and then asks.

### Catalog files

Every plan that adds a module, recipe or blueprint also edits the catalog files of its repository: `seihou-registry.dhall`, `README.md`, `mori.dhall` and the generated `okf-docs/` bundle. No plan owns these; each adds only its own entries and regenerates the bundle.

When this MasterPlan was written, the working tree of this repository held uncommitted edits by the user in exactly those files, belonging to an unrelated release of the `exec-plan` and `master-plan` modules, plus an untracked `tests/discipline.test.ts`. An implementer checks `git status` before the first commit of a plan. If those edits are still uncommitted, the implementer stages only the hunks that belong to the plan and leaves the rest alone.

### Decisions that should become ADRs

In seihou-modules: the engine-neutral token contract and its naming rules; the rule that one module seeds root files while toolchain modules own only their directories; and the component distribution contract. In this repository: the rule that design skills share protocol files through the `design` skill and are never templated with project values. In Kasane: the record of adopting the shared modules, which supersedes parts of its records `0002`, `0003` and `0005`. Each owning plan writes its record when the decision is accepted in practice.


## Progress

No child plan has started. All thirteen child plans are drafted and registered, and their shared names, paths and ownership were reconciled against this document on 2026-12-30.

Three gates belong to the initiative and to no single child.

- [ ] Kasane proof: Kasane's `just check`, `registry:build` and `registry:check` pass on the shared modules, and the generated stylesheet is equivalent to the one before migration. EP-10 carries the evidence.
- [ ] Fresh bootstrap proof: from an empty directory, a design system is created, a token and a component are added with the `design-system` skill, the registry is built, and a consumer application created from a recipe installs it and passes `just check`. EP-13 carries the evidence.
- [ ] Update proof: a project generated from a recipe, with one local edit to a seed and one to a managed file, receives a newer module release through `seihou update` with both edits intact. EP-11 carries the evidence.

One user action is pending and is described under Integration Points, publication: pushing both Seihou registries to GitHub.


## Surprises & Discoveries

(None yet.)


## Decision Log

- Decision: Child plans live in the repository where their commits land, and this MasterPlan registers the ones outside this repository by `mori://` URI.
  Rationale: Commit trailers name a repository-local plan path, and an existing MasterPlan in `mori://shinzui/baikai` already coordinates children in other repositories this way. Both sibling repositories have the same `init-plan.ts`, which records the parent in frontmatter.
  Date: 2026-12-30

- Decision: Generalize from Kasane and migrate Kasane as the proof, before the recipe plans.
  Rationale: The user chose migration as the real-world acceptance test on 2026-12-30. Making Kasane's layout and script names the module defaults turns that migration into an adoption in place, and running it before EP-11 finds mismatches while they are cheap.
  Date: 2026-12-30

- Decision: Treat mobile as a seam. The token build emits `tokens.json`, the skills carry mobile-web rules, and nothing native is scaffolded.
  Rationale: The user chose this on 2026-12-30. No native application exists in the workspace, RAC does not run on React Native, and the only native component path found, Astryx's React Native package, is a canary release.
  Date: 2026-12-30

- Decision: No Intention ID is linked to this initiative.
  Rationale: The user chose to skip it on 2026-12-30.
  Date: 2026-12-30

- Decision: Deliver the token toolchain, the lint base and the registry scripts as Seihou-managed source files, not as published npm packages.
  Rationale: Seihou already distributes and three-way merges managed files, and no package publishing exists for this workspace. The cost is that a project carries the toolchain source; the benefit is that an improvement reaches every project with `seihou update`.
  Date: 2026-12-30

- Decision: The token contract is engine-neutral CSS plus adapters, with shadcn's names for color roles, a private prefix for everything else, and `light-dark()` for color scheme.
  Rationale: The user wants modern CSS and a design that is not welded to Tailwind, with Astryx as a later option. Astryx and Tailwind both claim the unprefixed theme namespaces, and Astryx and the user's static personal-site prototype both already use `light-dark()`. shadcn's color names are kept because three tools read them.
  Date: 2026-12-30

- Decision: Every project uses the same workspace layout, and one module seeds the root files.
  Rationale: Inconsistent layout is the recorded pain. One layout gives every skill and policy one set of paths. Seihou merges structured files only between steps that all use the structured strategy, and the Bun base module writes its root files with the copy strategy, so several modules cannot safely share a root file.
  Date: 2026-12-30

- Decision: Scaffolding modules ship no component source. Components come from the component workflow or the component registry.
  Rationale: 241 copied component files with 144 distinct contents came from copying source at scaffold time. A workflow with a definition of done and a registry with one origin remove the cause.
  Date: 2026-12-30

- Decision: Design skills use fixed names, share protocol files through the `design` skill, and are not templated with project values.
  Rationale: Fixed names let skills route to one another. One copy of each protocol file avoids the duplicated files that one reference collection needs a linter to keep in step. Untemplated skill text stays identical across projects, so updates merge cleanly.
  Date: 2026-12-30

- Decision: The reference collections are rewritten for this stack, not copied, and each skill module ships an attribution file naming them and their licenses.
  Rationale: Their rules assume other component libraries and a JavaScript animation library, and much of their motion and accessibility guidance is already provided by RAC or by modern CSS. Rewriting also keeps the licensing simple.
  Date: 2026-12-30

- Decision: Landing pages and personal sites use the same TanStack Start stack with static prerendering, not a separate static-site framework.
  Rationale: Every application and every documentation site in the workspace already runs on TanStack Start, so one stack keeps skills, lint and components identical. The user may revisit this for the personal site, whose current prototype is plain HTML and CSS; `tokens.css` works there unchanged.
  Date: 2026-12-30

- Decision: Deterministic enforcement is `@shadcn/lint` plus boundary tests. A CSS linter, a Baseline checker, agent hooks, an advisory Seihou judgement, visual regression tests and an upgrade blueprint for the pinned stack are left out.
  Rationale: Each is useful and none is needed for the outcomes above. The modern-CSS policy is carried by `MODERN-CSS.md` in the `design` skill. Any of them can be added later as its own plan.
  Date: 2026-12-30

- Decision: After the child plans were drafted, the points where two of them met without a stated owner were settled in Integration Points, and the child plans were edited to match.
  Rationale: Thirteen plans were drafted in parallel from this document, and the drafters reported the gaps. The settled points are: `REPORT.md` owns the fix ladder and the verdict rule, and `design-review` owns the snapshot file; `CONTEXT.md` owns the shape of a brief; the starter motion tokens and the motion skill share one set of names and values; the fields of the consumer's origin record are the ones EP-8 defines; a publishing repository is recognized by `apps/docs`, because `registry.json` is not committed; a consumer does not own its lint policy, which it receives flattened; and the root-file rule applies to shared root files only.
  Date: 2026-12-30

- Decision: Recipes install only the skill modules a project of that shape needs.
  Rationale: The request asked for the minimum in each project on a shared base. A consumer's direction and motion are decided in the design system it consumes, so `web-app-consumer` gets three skill modules. `web-app` leaves out `design-motion`, and the site recipes include it, because a page that persuades or is read at leisure is where motion carries meaning. Adding a module later is one command, so the cost of guessing low is small.
  Date: 2026-12-30


## Outcomes & Retrospective

(To be filled during and after implementation.)
