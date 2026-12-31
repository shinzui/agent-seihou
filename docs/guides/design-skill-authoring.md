# Authoring design skills

This guide is for contributors to the design skill modules: `design-skills`, `design-motion`, `design-review`, `design-direction` and `design-system-skills`. It states the conventions that every design skill follows. The lint in `tests/support/design-skill-lint.ts` enforces most of them, and `tests/design-skills.test.ts` proves that a module generates what its sources hold.

## Files

A module's sources are `modules/<module>/files/<skill>/<FILE>`, one directory per skill. Each file is copied to `agents/skills/<skill>/<FILE>` in a project. Use the `copy` strategy for every file, never `template`: skill text carries no project values, so that it is identical in every project and `seihou update` merges cleanly. A skill discovers the project's prefix, paths and commands from the project's own files, as `CONTEXT.md` describes.

Five protocol files exist once, in `modules/design-skills/files/design/`: `CONTEXT.md`, `FLOOR.md`, `STACK.md`, `MODERN-CSS.md` and `REPORT.md`. Every other design skill links to them as `../design/<FILE>.md`. That is the one link that may leave a skill's directory. It works because skill directories are siblings in a generated project. Here, the lint checks such a link against `modules/design-skills/files/design/`, whichever module the linking skill is in.

Each module ships one `ATTRIBUTION.md`, in its first skill directory. It names the reference collections, their licenses and the commits read. Every file in a skill directory must be reachable by links: from `SKILL.md`, or from a file that `SKILL.md` links.

## Kinds of skill

- An **entry** skill routes. `design` is the only one. It names all nine skills from the start, so no later change edits its routing table.
- A **domain** skill holds knowledge, and the agent invokes it when a request matches. They are `design-craft`, `design-a11y` and `design-motion`.
- A **procedure** skill carries out a named piece of work. They are `design-review`, `design-stress`, `design-brief`, `design-explore` and `design-system`. Mark one `disable-model-invocation: true` when it writes throwaway code, runs for a long time or commits, because only a person knows that those are wanted.

## Who owns a rule

Each rule has one owning skill. Other skills name the owner in backticks instead of restating the rule.

| Skill | Owns |
| --- | --- |
| `design` | Project context, the pre-edit checks, the stack description, the modern-CSS policy, the report format |
| `design-craft` | Typography, color use, layout, surfaces, icons, interface text |
| `design-a11y` | Every accessibility threshold and criterion, including contrast, target size, and the requirement that motion respects the user's preference |
| `design-motion` | Whether to animate, durations, easing, enter and exit, choreography, gestures, and the technique for motion that degrades well under reduced motion |
| `design-review` | The review procedure |
| `design-stress` | Hostile content, states, viewports and layout shift |
| `design-brief` | Writing the context files, and the documents of a `designs` bundle |
| `design-explore` | Variants and research |
| `design-system` | Creating and changing tokens and components, the component definition of done, known upstream defects |

A number that belongs to one skill may also appear in `FLOOR.md`, because a check that runs before every edit is useless without it, and nowhere else. The table `ownedValues` in `tests/support/design-skills.ts` lists such values, and the lint reports a copy that drifts.

Reduced motion has three owners. The requirement is `design-a11y`'s and the technique is `design-motion`'s. The stylesheet mechanism belongs to neither: it is the managed `base.css`, which under that preference limits which properties may transition and removes the travel, zoom, spin and blur of the enter and exit utilities from `tw-animate-css`. Skills therefore ask for a gate of their own only on hand-written keyframes, on motion driven by script, and in a project whose stylesheet lacks that block. A review reads `base.css` before it reports movement that ignores the preference.

## The shape of a skill

`SKILL.md` opens with two sentences that say what the skill does and when to use it, never why the topic matters. Then:

- A domain skill has a section headed `What counts as a finding`. It says which values are exact and which are starting points, that a consistent project convention wins over a starting point, and when to report nothing.
- A procedure skill has a section headed `What this changes`. It says whether the skill only reads, writes files, or commits.
- The rules come next, under headings that state their point.
- A sentence that begins "Read" introduces each reference file and gives the condition for loading it. Neither file restates the other.
- In a domain skill, `SKILL.md` and every Markdown reference file has a section headed `Before you finish`. It holds a two-column table with the header `Search for` and `Then check`. The left cell is a code span to search the changed code for, never the principle again.
- The entry skill and every domain skill have a section headed `Reporting`: one sentence that links to `REPORT.md`.
- A skill that edits interface code tells the agent to read `FLOOR.md` before the first edit of a session if it has not already, because a skill can be invoked without passing through `design`.
- The last line links to the attribution file where the skill directory has one.

These headings are fixed words so that the lint can find them. `ATTRIBUTION.md` is not a reference file, and none of these rules apply to it.

The frontmatter keys are `name`, `description`, `argument-hint`, `user-invocable` and `disable-model-invocation`, each on one line. The description has 60 to 400 characters and says both what the skill does and when to use it.

## Writing rules

- Write in your own words, in plain imperative sentences, with exact values and units.
- Name the context and the escape condition of a rule before its value.
- State a rule in CSS terms first. Give the Tailwind utility in parentheses, or in a paragraph that begins "Tailwind engine:".
- Write something that React Aria Components guarantees as "defer to RAC" with the component's name. Never re-teach it.
- When a mistake is seen twice, add a row to a `Before you finish` table or a check to the lint, never another sentence of warning.
- Name no product of this workspace, no absolute path and no reference collection. A `mori://` URI may name a project, and `ATTRIBUTION.md` names the collections.
- Give every code fence a language.

## Budgets

An agent pays for every file it loads, so Markdown files have byte budgets.

| File | Bytes |
| --- | --- |
| The entry skill's `SKILL.md` | 7,000 |
| Any other `SKILL.md` | 6,000 |
| `FLOOR.md` | 5,000 |
| Any other protocol file, and any reference file | 9,000 |
| All Markdown in one skill directory | 48,000 |

`ATTRIBUTION.md`, and support files that are not Markdown, are outside the budgets and the section rules. The first is not loaded to do work, and the second is run, not read.

## Proving behavior with trials

The lint proves form. A trial proves that an agent behaves as the skill promises, and every skill plan uses the same mechanism.

A trial runs in a fresh project made with `git init` that holds only the generated skills and the trial's fixture. It never runs in a clone of this repository, which holds the plans, their expected answers and other skills. The session is a non-interactive run of the agent's command-line program, started in that directory, with the edits and commands the trial expects permitted by name and nothing more. Restore the project between trials.

Where the harness cannot start such a run, use a subagent. Its prompt names the generated `SKILL.md` to open first and otherwise holds only the request, because a subagent does not discover another directory's skills.

The fixture of `design-skills` is `tests/fixtures/design-skills/`. Its `EXPECTED.md` lists what was planted, and the trial project never receives that file. When a trial fails twice after a change of wording, look at the structure instead: the rule may live in a file the session had no reason to load.

## Adding a skill module

1. Declare the dependency on `design-skills` in `module.dhall`.
2. Append one entry to `designSkillModules` in `tests/support/design-skills.ts`: the module, the modules it requires (`agent-gitignore` and `design-skills`), the attribution path, and each skill's name and kind. Append the values the skill owns to `ownedValues` when it has any. Change nothing else in that file.
3. Register a skill that is still a placeholder with `draft: true`, which limits the lint to structure and frontmatter. Remove the flag before the work is complete.
4. Write the attribution file.
5. Write no generation test: `tests/design-skills.test.ts` covers every registered module. Where content must be asserted that the lint cannot know, add `tests/<module>.content.test.ts`, which reads the module's source files and needs no Seihou binary.
6. Add the module to `seihou-registry.dhall`, to `seihouCatalog.artifacts` and `templates` in `mori.dhall`, and to the Modules table in `README.md`. Write the module's `README.md`, then regenerate `okf-docs/`.

Run the checks from the repository root:

```bash
seihou validate-module modules/<module> --lint
bun test tests/design-skill-lint.test.ts
SEIHOU_TEST_BIN="$(command -v seihou)" bun test tests/design-skills.test.ts
```

## Versions

A change of wording is a patch release. A new rule or a new file is a minor release. Renaming a skill or removing a file is a major release, because other skills and projects refer to both by name.
