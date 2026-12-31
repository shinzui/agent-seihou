---
name: design
description: "Entry point for user-interface work on React Aria Components, the shadcn React Aria base and design tokens: building, changing or polishing a screen, page or component. Reads the project's design context, applies the pre-edit checks and routes to the specialised design skills. Use before editing JSX, CSS, tokens or component styles."
argument-hint: "<what you are building or changing>"
user-invocable: true
---

# Design

This skill loads a project's design context, applies the checks that hold for every interface edit, and sends each question to the skill that owns it. Use it at the start of any work on a screen, a page, a component or a style.

## Start here

1. Read `PRODUCT.md` and `DESIGN.md` at the repository root if they exist, and the brief for the surface if there is one, in `docs/design/briefs/` or in a `designs` bundle. [CONTEXT.md](CONTEXT.md) says what each file holds, which one wins, and what to do when one is missing. When a file is missing, say so once in the reply.
2. When there is no `DESIGN.md` but there is a `vendor/<prefix>.source.json`, the project consumes a design system. Read that system's own `DESIGN.md` through the file's `origin.location` value.
3. Decide the surface's kind: operate, where someone completes a task; read, where someone reads; or persuade, where a page asks someone to decide.
4. Read [FLOOR.md](FLOOR.md) immediately before any edit to JSX, a stylesheet or a token, however small the refinement, and say in the reply that you read it. Skip it for work that only plans.
5. Read [STACK.md](STACK.md) the first time in a session that component code is touched.
6. Read [MODERN-CSS.md](MODERN-CSS.md) when choosing a CSS feature or writing a stylesheet, and name the tier of a feature you choose.

## Route the question

| The question | Skill | Seihou module |
| --- | --- | --- |
| How something looks or reads: type, color use, layout, surfaces, icons, wording | `design-craft` | `design-skills` |
| Anything a person interacts with, in addition to the skill above | `design-a11y` | `design-skills` |
| Whether and how something moves | `design-motion`, if installed | `design-motion` |
| Judging a change or a whole surface | `design-review`, if installed | `design-review` |
| Breaking a component with hostile content, states and widths | `design-stress`, if installed | `design-review` |
| A new surface, or a project with no context files | `design-brief`, if installed | `design-direction` |
| Several directions to choose from, or how others solved a problem | `design-explore`, if installed | `design-direction` |
| A missing token, a new component, or a change to either | `design-system`, if installed | `design-system-skills` |

This skill, `design`, is the entry point and is never the answer to a question in the table.

A skill is installed when `agents/skills/<name>/SKILL.md` exists. Open that file and follow it. When it does not exist, say in one line which skill is missing and that `seihou run <module>` adds it, then continue with the rules you have.

A screen or page that does not exist yet is a new surface, even when the request sounds like a small one. When it has no brief and `design-brief` is not installed, stop before proposing a layout. Say that the skill is missing, and ask at most three questions: the surface's kind, who it is for, and the one job it must do. Record the answers in your reply and build from them.

## Rules that hold everywhere

- **Every design value comes from a token.** When none fits, say so and route to `design-system`. Do not type a value in its place.
- **Reuse a component before writing one.** Look in the component package first, at its variants as well as its names.
- **Leave behavior to the component library.** Roles, keyboard handling and focus are its job; `STACK.md` lists what it guarantees.
- **Take the earliest fix that works.** The fix ladder is in [REPORT.md](REPORT.md).
- **The request sets the scope.** A refinement preserves the design it finds, and a redesign replaces it. Do not turn one into the other. Mention what else you noticed and leave it alone.
- **Work is finished only when every state exists.** Those are default, hover, focus, pressed, disabled, loading, empty and error.
- **Say how you know.** For each claim, say whether you saw it in a render, proved it with a command, read it from code, or did not verify it.

## Reporting

Report defects as [REPORT.md](REPORT.md) defines: one severity scale, one table, one verdict.

The sources that informed these skills are listed in [ATTRIBUTION.md](ATTRIBUTION.md).
