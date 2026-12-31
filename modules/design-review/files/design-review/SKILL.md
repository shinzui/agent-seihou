---
name: design-review
description: "Review an interface, or a change to one, for accessibility, conformance to the design system, craft and motion, and report findings with evidence and a Block or Approve verdict. Can also critique usability with scores and task personas. Use to check a diff, a branch, a pull request, a route or a component."
argument-hint: "[working | staged | branch | pr <number> | <ref or range> | <path or route> | critique <target>] [save]"
user-invocable: true
---

# Design review

This skill reads an interface or a change to one, and reports what is wrong with evidence. Use it before a commit, on a pull request, or on a route or component that should be judged as it stands.

## Evidence, not taste

A finding needs a file and a line, and a failure someone can observe. A different preference is not a finding. "Nothing to report" is a valid result for an area.

## What this changes

Nothing in the source. The skill never edits, stages, commits, stashes, checks out or resets anything. Its only permitted writes are a snapshot under `docs/design/reviews/` and, for a pull request, a fetched ref under `refs/remotes/pr/`.

| Mode | Selected by | Loads | May write |
| --- | --- | --- | --- |
| Change | `working`, `staged`, `branch`, `pr <number>`, a Git ref, a range, or no target | `SCOPE.md`, `SIGNALS.md` | Nothing, unless the user adds `save` |
| Surface | A path or a route | Neither | One snapshot |
| Critique | `critique` and a target | `CRITIQUE.md` | One snapshot |

## Procedure

1. **Resolve the scope.** Read [SCOPE.md](SCOPE.md) in change mode, before looking at any code. In surface mode, the scope is the target and the files it imports from the project.
2. **Read the context** in the order [CONTEXT.md](../design/CONTEXT.md) gives. Find the token package, the component package and the lint policy under Where it lives in `DESIGN.md`.
3. **Look for what was removed.** Read [SIGNALS.md](SIGNALS.md) in change mode, and run its search on the diff.
4. **Review the nine areas** in the order that [REPORT.md](../design/REPORT.md) fixes, so that polish never hides a foundational failure.
5. **Verify** what a command or a render can verify. Label the rest `Not verified`.
6. **Consolidate**: one root cause is one finding, however many places show it. List the other places under it.
7. **Report**, and save a snapshot when the mode calls for one. Read [SNAPSHOT.md](SNAPSHOT.md) before saving one, and whenever `docs/design/reviews/` holds an earlier snapshot of the same target.

| Area | Owner |
| --- | --- |
| Accessibility | `design-a11y` |
| Tokens, components | This skill. Read [CONFORMANCE.md](CONFORMANCE.md) when you reach these areas |
| Layout, writing, typography, color, surfaces (icons included) | `design-craft` |
| Motion | `design-motion` |

For an area another skill owns, load that skill's `SKILL.md` and use its principles and its closing checks. When it is not installed beside this one, mark the area `Not reviewed`. Do not reconstruct its rules from memory. Before reporting movement that ignores the reduced-motion preference, read the project's `base.css`, which already handles the stock utilities.

In critique mode, read [CRITIQUE.md](CRITIQUE.md) and follow it in place of steps 3 and 4.

## Findings and verdict

Severity, the finding table, the areas, the number of findings to show, the fix ladder and the verdict rule all come from `REPORT.md`. Every finding cites a path and a line. Every proposed fix works as written, because people paste it.

In change mode, a high finding that the change neither introduced nor made worse is listed as already present and does not block. In surface mode, every high finding blocks.

## The report

Write these parts in this order. The sixth is this skill's own; the others are defined in `REPORT.md`.

1. **Scope**: the resolved target, base and head, the files in scope, the files excluded, and how many consumers were not read.
2. **Coverage**: a table with nine rows in the fixed order. Each row gives the evidence inspected, and says reviewed or `Not reviewed`.
3. **Findings**, with a status on each one in change mode.
4. **Already present**, in change mode: show at most three, and count the rest.
5. **Verification**: each claim labelled seen in a render, proven by a command, read from code, or `Not verified`.
6. **Earlier findings**, when a snapshot of the same target exists: the status of each of its findings.
7. **Verdict**: Block or Approve.

## Before you finish

Search the draft of your report.

| Search for | Then check |
| --- | --- |
| `looks good`, `seems fine` | Evidence replaces the phrase, or the area is `Not reviewed`. |
| `.tsx`, `.css` | Every location also has a line number. |
| `Reviewed` | The row names what was inspected. |
| `should`, `consider` | The After cell holds something that works when pasted. |
| `Already present` | The base version or `git blame` proved it. |
| `Block`, `Approve` | It is one word, and it follows from the findings. |

The sources behind this skill are listed in [ATTRIBUTION.md](ATTRIBUTION.md).
