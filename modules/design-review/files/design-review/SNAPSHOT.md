# The snapshot file

A snapshot is the one file a review may write in the project. Its path is `docs/design/reviews/<date>-<slug>.md`, as [CONTEXT.md](../design/CONTEXT.md) states: the date as year, month and day, and a slug that names the target. Use the same slug every time the same target is reviewed. When that file already exists today, add `-2`, then `-3`, after the slug.

## Layout

```markdown
---
date: 2026-01-31
mode: surface
target: apps/web/src/routes/settings.tsx
verdict: Block
---

# Review of the settings page

## Scope
## Coverage
## Findings
## Verification
## Earlier findings
## Verdict
```

- `mode` is change, surface or critique. A critique also has `total`, such as `total: 29/40`.
- The parts are those of the report. Add Already present after Findings in change mode, and leave out Earlier findings when there is no earlier snapshot.
- Give each finding an identifier that is unique in the file: `F1`, `F2` and so on, in a first column before Severity.

## Follow findings from one snapshot to the next

Open the newest snapshot with the same slug. Check each of its findings against the code as it is now, and start Earlier findings with one row for each:

| Earlier | Status now | Note |
| --- | --- | --- |
| F1 | fixed | |
| F2 | still present | F1 here |
| F3 | accepted | The table is read-only until the next release. Decided by the user on 2026-01-31 |

The status is one of five words: fixed, still present, changed, accepted, or not checked.

A finding the user decides to live with is recorded as accepted, with the reason and who decided. Carry it forward in every later snapshot, and do not raise it again. Only a person accepts a finding; never mark one accepted yourself.

Never edit an earlier snapshot. It is a record.
