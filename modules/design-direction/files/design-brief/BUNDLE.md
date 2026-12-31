# Brief: a surface in a `designs` bundle

Use this file in place of step 4 of [BRIEF.md](BRIEF.md) when the project has a `designs` bundle. [CONTEXT.md](../design/CONTEXT.md) says how to recognise one and what each document holds. The bundle's directory is `docs/designs/` below; use the project's own.

The profile owns the fields. Read the project's `profile.dhall`, and the page of each type you write, under `docs/profiles/designs/types/` in the directory that `mori path mori://shinzui/okf-profiles` prints. Without those, copy the shape of an existing document of the same type. Never write from memory.

## 1. See what the surface has

List `docs/designs/<surface>/` and read every document in it, whatever the request named.

| The surface has | Write |
| --- | --- |
| Nothing | `brief.md`, then `breadboard.md`, then `design.md` |
| A brief | `breadboard.md`, then `design.md` |
| A brief and a breadboard | `design.md` |
| All three | Nothing new; revise the one whose question changed |

Write them in that order, because each one links to the one before it. Never rewrite an earlier document to suit a later one. When the direction needs a change there, propose it in the reply.

A document at `validated`, `chosen` or `designed` has been approved. Show a change to it, and wait for the user's word.

## 2. Find the jobs before you write a brief

A brief links at least one canonical job, and `okf` does not check that the job exists. Look for a jobs bundle, normally `docs/jobs/`, and open the job that each link names. When the jobs live in another project, find them with `mori`.

When no job fits, do not write the brief, and never invent a link. Give the job you would add, in one sentence, and ask the user where it belongs. That is the whole result.

## 3. Write each document as a draft

**`brief.md`** says why, and for whom. It names no layout, section or control.

- `viewers`, `jobs`, `subjectStates` and `scenarios` carry what the short brief calls audience, job, content and states. A scenario's fixture says who is looking, what data exists and where they came from, never what the page shows.
- Answer every viewer axis that `profile.dhall` lists, including those that do not apply.
- The body holds the problem, who it is for, the non-goals and the constraints.

**`breadboard.md`** says what must be possible, still with no layout: the places, what a viewer can read or do in each, how they are connected, and what each viewer gets. The body states what must be understood before what.

**`design.md`** says how it looks. Its status is `exploring`.

- `states` lists each affordance of the breadboard with the states to design.
- The body has one section headed `Direction`. It opens with the kind of surface, then holds the direction contract, as `CONTEXT.md` defines it and step 5 of `BRIEF.md` explains.
- Where the brief or the breadboard already settles a point, cite its `D-N` and do not argue it again.

In all three:

- `generated.by` is the program and the exact model you run as, such as `<program>/<model>`, and `generated.at` is the time now in UTC.
- The next number comes from `okf`:

  ```bash
  okf id next docs/designs DES --profile docs/designs/profile.dhall
  ```

  The prefixes are `BRIEF`, `BB` and `DES`. `D-N` and `Q-N` continue across the surface's documents, so search all of them for the highest.
- A question nobody could answer goes in `openQuestions`, with an owner.
- A decision you made yourself is marked as proposed in its `by`.

## 4. Record it and check it

```bash
okf log add docs/designs --kind Addition -m "<what was added, by handle>"
okf index docs/designs --write
okf validate docs/designs --profile docs/designs/profile.dhall --profile-enforce --log-enforce
```

When `okf` is not installed, leave the index and the log alone and say that nothing was validated.

Then read what `okf` cannot check: every viewer, state, axis, job, place and affordance that a document names is declared where it should be, and there is a scenario for each viewer in each state.

A project may also validate with `--strict`, which fails until each document has an entry under `reviews`. Say so in the reply. Never write a review of your own work, and never add `verified`.

## 5. When the user confirms

- A brief or a breadboard goes to `validated` when its approver signs off. That needs the approval recorded under `reviews` and mirrored in `verified`, with the approver's identity as the user gives it.
- A direction that the user chose is recorded in the `decisions` of `design.md`, with the date and who decided. The status goes to `chosen` once `designArtifacts` can name something that shows it, such as a screenshot or a design file. Until then it stays `exploring`.

## Before you finish

| Search for | Then check |
| --- | --- |
| `git status --short` | Only this surface's documents, the indexes and the log changed, and `docs/design/briefs/` was not created. |
| `jobRef` | You opened the job that each link names. |
| `verified`, `reviews` | You added neither without an approval from the user. |
| `card`, `sidebar`, `column`, `tab` in `brief.md` and `breadboard.md` | No layout crept in. |
| `clean`, `modern`, `delightful` | A decision replaces the mood. |
