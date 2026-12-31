# ADR 2: Share design skill protocol files through the `design` skill

Status: Accepted

Date: 2026-12-30

## Context

Five modules in this registry provide nine agent skills for interface design. A project installs only the modules it needs. The skills must agree on one description of the stack, one policy for modern CSS, one set of project context files and one report format, or their findings and edits contradict one another. They must also name one another, so that a question reaches the skill that owns it.

Copying the shared text into each skill lets the copies drift; one of the reference collections studied for this work needs a linter to keep its copies in step. Templating skill text with a project's prefix, paths or commands makes the managed files different in every project, so each `seihou update` becomes a merge. The `template` strategy also fails on a double brace it cannot resolve, and these skills must write `style={{` as something to search for.

## Decision

Design skills have nine fixed names, which are not configurable: `design`, `design-craft`, `design-a11y`, `design-motion`, `design-review`, `design-stress`, `design-brief`, `design-explore` and `design-system`. The entry skill names all nine from its first release and says which are optional.

The shared protocol files are `CONTEXT.md`, `FLOOR.md`, `STACK.md`, `MODERN-CSS.md` and `REPORT.md`. They exist once, in the directory of the `design` skill. Every other design skill links to them as `../design/<FILE>.md`, and that is the only link that may leave a skill's directory. Every design skill module therefore declares a Seihou dependency on `design-skills`.

Skill files use the `copy` strategy and carry no project values. A skill discovers a project's prefix, paths and commands from the files that `CONTEXT.md` describes.

Each rule, and each threshold, has one owning skill. `FLOOR.md` is the only other file that may repeat a threshold.

## Consequences

Managed skill files are identical in every project, so an update merges cleanly. A change to the report format or the stack description is made once and reaches every skill.

A project cannot rename a design skill, and it cannot install a design skill module without `design-skills`. Renaming a skill or a protocol file breaks the whole family, so it is a major release.

The protocol files describe contracts that modules in `mori://shinzui/seihou-modules` implement. When one of those contracts changes, `design-skills` needs a release as well.

The conventions are enforced by `tests/support/design-skill-lint.ts` and described for contributors in [the authoring guide](../guides/design-skill-authoring.md).

## Evidence

The relative link was proven from a second module by the mutation tests in `tests/design-skill-lint.test.ts`, and in generated projects by `tests/design-skills.test.ts`. Six trials with fresh agent sessions, recorded in [`docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md`](../plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md), showed sessions following the shared files from each of the three skills.
