# Project design context

A project records its design decisions in a few files. This file defines what each one holds, which one wins, and what to do when one is missing. The `design-brief` skill writes them; every design skill reads them.

## Which file answers which question

| File | Holds | Wins on |
| --- | --- | --- |
| `PRODUCT.md` | Product truth, no visual decisions | A product or voice question |
| `DESIGN.md` | Durable visual decisions, in prose | A visual question |
| `docs/design/briefs/<slug>.md`, or the surface's directory in a `designs` bundle | The kind and direction of one surface | That surface's strategy |
| `docs/design/reviews/<date>-<slug>.md` | The findings of one review | Nothing; it is a record |

Read a file whole when it is short. Otherwise read its headings, then the section the task needs.

## `PRODUCT.md`

Its sections are Platform, Users, Purpose, Positioning, Operating context, Constraints, Voice, Accessibility commitments and Principles. Users, Purpose and Accessibility commitments are required. The others are left out when there is nothing true to say.

## `DESIGN.md`

Its sections are Overview, Color, Typography, Layout, Elevation and shape, Motion, Components, Rules, Do and don't, and Where it lives. Only the last is required.

A rule under Rules has a short name in bold. It names the token for anything a token carries, and it gives an exact number only for a decision that no token carries. An HTML comment after a rule records where the rule came from; ignore it when reading.

`DESIGN.md` never repeats a token's value. It links to the token reference, which is generated.

`Where it lives` is a list of up to seven fixed labels, each with a path in a code span:

```markdown
- Token sources: `tokens/`
- Token reference: `packages/tokens/generated/TOKENS.md`
- Token stylesheet: `packages/tokens/generated/tokens.css`
- Components: `packages/ui/src/components/`
- Component examples: `packages/ui/src/examples/`
- Global stylesheet: `packages/ui/src/styles/globals.css`
- Lint policy: `design-system.lint.json`
```

A line is written only for something the project has, so treat a missing line as a missing thing. No other label belongs there, and neither does a command: the commands are the fixed script names in [STACK.md](STACK.md).

## A project that consumes a design system

Its `DESIGN.md` is short. A section titled Design system names the system by the `origin.location` value of `vendor/<prefix>.source.json`, which is a `mori://` URI or a path. The rest records only what the system leaves open. The system's own `DESIGN.md` decides every visual question that the project's file leaves alone.

Its Where it lives list has no Token sources line. Its Token reference and Token stylesheet lines point into the `generated/` directory of the installed token package under `node_modules`.

To read the system's own file, use a path as it is, and resolve a URI to a directory with `mori path <uri>`.

## A surface brief

One file per screen or page, at `docs/design/briefs/<slug>.md`, with these nine sections in this order:

1. Surface: what it is and where it lives in the code.
2. Kind: operate, read or persuade.
3. Audience and job.
4. Constraints.
5. Content and states: the real content, and the states that must be designed.
6. Direction: the direction contract below.
7. Out of scope.
8. Open questions.
9. Status: proposed or confirmed, with the date.

The direction contract is about 150 words in six short blocks. Each block is a decision, never a mood.

- Thesis: the one idea the surface is built on.
- First view: what is seen first, and what it says.
- Structure: how the content is ordered and grouped.
- System: the tokens and components it uses, and anything it needs that does not exist.
- States: how loading, empty and error look.
- Avoid: what this surface must not do.

This file owns the shape of this brief. The `design-brief` skill owns the procedure for writing one.

## A `designs` bundle

Some projects keep design work in an Open Knowledge Format bundle. It is a directory, normally `docs/designs/`, whose `profile.dhall` names `coordination.designs` or `coordination.designsFor` of `mori://shinzui/okf-profiles`. In such a project the bundle takes the place of `docs/design/briefs/`. Never write both.

Each surface has a directory with up to three linked documents. An earlier one wins on its own question.

| Document | Settles | In the short brief |
| --- | --- | --- |
| `brief.md` | Why, for whom, in which states and scenarios | Surface, Audience and job, Constraints, Content and states, Out of scope |
| `breadboard.md` | What a person can read or do, where, and how the places connect | Nothing |
| `design.md` | How it looks | Kind and Direction, in its section Direction |

- `draft` and `exploring` mean proposed. `validated`, `chosen` and `designed` mean confirmed.
- An entry in `decisions` is settled, unless it says that it is only proposed. Do not reopen one. `openQuestions` are not settled.
- A surface with no `design.md` has no direction yet, however complete its brief is.
- The profile owns the fields of these documents, and this file does not repeat them.

## A review snapshot

A saved review lives at `docs/design/reviews/<date>-<slug>.md`, with the date as year, month and day. It holds a report in the format [REPORT.md](REPORT.md) defines.

## The three kinds of surface

- **Operate**: a screen where someone completes a task. Familiarity is the goal. Use standard controls, a fixed type scale, restrained color, and motion only for feedback and state.
- **Read**: a page someone reads. The measure, rhythm and hierarchy of the text come first.
- **Persuade**: a page that asks someone to decide. The brief may ask for expression that the other two refuse. The first screen makes one claim.

The kind comes from the surface's brief, or from the Direction in its `design.md`. Without either, use the default in the application's `apps/<app>/SITE.md`, a file that some scaffolds write, when it exists. Otherwise decide from what the person does on the surface, and say which kind you chose.

## When a file is missing

- **A narrow change** proceeds. Mention the absence once in the reply.
- **A new surface**, or one whose directory in a `designs` bundle has no `design.md`, goes to `design-brief` before anything is designed.
- **`DESIGN.md` is missing and `vendor/<prefix>.source.json` exists**: the project consumes a design system and nothing has written its own file yet. Read the system's own `DESIGN.md` as described above.
- **Where it lives is missing**: find `components.json` anywhere outside `node_modules` and read the stylesheet path and the aliases from it. Then look for `tokens/` and `design-system.lint.json` at the root.

Never create one of these files with placeholder text. A file that says nothing true is worse than an absent one, because the next reader trusts it.
