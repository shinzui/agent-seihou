# How to report

Every design skill reports in this format. There is one severity scale, one finding table, one fix ladder and two verdict words.

## Severity

- **High**: the defect blocks a task, excludes a person, misleads, risks data, or fails the project gate.
- **Medium**: it harms comprehension, consistency or efficiency, and there is a workaround.
- **Low**: isolated polish.

## Always high

These fifteen are high wherever they are found:

1. An interactive element has no accessible name.
2. A focusable element has no visible focus indicator.
3. Something can be done with a pointer and not with a keyboard.
4. Body text, a control's label or a control's boundary misses its contrast threshold.
5. Meaning is carried by color alone.
6. Content is clipped or needs horizontal scrolling at 320 CSS pixels wide or at 200% zoom.
7. Movement plays regardless of the reduced-motion preference.
8. A destructive action has no confirmation, no undo and no distinct treatment.
9. A value is truncated with no way to read it in full.
10. Content is hidden with no sign that it exists.
11. An error offers no way to recover.
12. A status color is used against its meaning.
13. State is conveyed by motion alone.
14. A pointer target is smaller than the minimum size.
15. The change fails `just check`, which includes any token or component-contract violation the lint rejects.

## The fix ladder

A proposed fix takes the earliest step that works:

1. Delete the thing.
2. Use what the platform or React Aria Components already provides.
3. Reuse what the project has.
4. Correct the value.
5. Only then, add something.

## A finding

A finding is one row per root cause. Ten places with one cause are one row that lists the places.

| Severity | Area | Location | Before | After | Why |
| --- | --- | --- | --- | --- | --- |
| High | accessibility | `src/toolbar.tsx:42` | `<Button size="icon"><TrashIcon /></Button>` | `<Button size="icon" aria-label="Delete report"><TrashIcon /></Button>` | The button has no accessible name (WCAG 4.1.2). |

- **Area** is one of nine values. Work through them in this order, so that polish does not hide a foundational failure: accessibility, tokens, components, layout, writing, typography, color, surfaces, motion. Do not add an area. A breach of the token or component contract is reported under tokens or components.
- **Location** is a path and a line.
- **After** must work as written, because people paste it. It uses tokens and components the project really has.
- **Why** names the consequence for a person or the rule that is broken.

Show every high finding, and at most fifteen medium and low findings, most severe first. Say how many you left out.

## A report

A report has these parts, in this order:

1. **Scope**: what was reviewed, as paths, a diff or a surface.
2. **Coverage**: the nine areas, each marked reviewed or not reviewed. A skill that covers only some areas marks the others not reviewed.
3. **Findings**: the table, or the sentence "No findings."
4. **Already present**, when the scope is a change: the findings that the change neither introduced nor made worse.
5. **Verification**: how each claim was verified, with one of four labels: seen in a render, proven by a command, read from code, or not verified.
6. **Verdict**: one word, Block or Approve.

Block means the scope reviewed has at least one high finding. Approve means it has none, and an approval with nothing to change is a valid result. When the scope is a change, a high finding that is already present is listed in part 4 and does not block.

A saved snapshot holds the same parts. The `design-review` skill owns the layout of the snapshot file, how findings are tracked from one snapshot to the next, and how many already-present findings a review shows.

## When there is little to say

Do not pad. A finding needs a failure that someone can be shown. A preference, or a number that differs from a starting point without harm, is not a finding. When a consistent project convention differs from a skill's starting point, the convention wins.
