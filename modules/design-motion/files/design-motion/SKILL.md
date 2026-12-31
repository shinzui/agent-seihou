---
name: design-motion
description: "Decide whether an interface change should animate, then build or review the motion with CSS transitions, React Aria Components state attributes and motion tokens. Use for transitions, enter and exit animation, hover and press feedback, staggered entrances, gestures, and motion that feels slow, janky or excessive."
argument-hint: "<what to animate, fix or review>"
user-invocable: true
---

# Design motion

This skill decides whether a change should animate, and then builds, fixes or removes the motion. Use it for anything that transitions, enters, leaves, follows a pointer, or feels slow or excessive.

Read [FLOOR.md](../design/FLOOR.md) and the project context first if that has not happened in this session. State the surface's kind, operate, read or persuade, before deciding anything.

## What counts as a finding

These are exact, and missing one is a finding:

- A transition names its properties.
- Nothing starts from a scale of zero.
- Interface state never uses `ease-in`.
- Durations and curves come from tokens.
- Movement has the reduced-motion handling that `RULES.md` requires.
- Something that can be interrupted uses a transition.

These are starting points, and a consistent project convention wins: the duration step for an element, entrance scale, travel distance, stagger step.

"The motion here is already right" is a valid result. Suggest at most four pieces of new motion in one review.

## The gate: does it animate at all?

Both tests must pass before you build anything. Say which tier and which job you found.

**Frequency.** How often does one person see it?

| Seen | Examples | Motion |
| --- | --- | --- |
| A hundred times a day, or started from the keyboard | Command palette, shortcuts, typing, arrow keys in a list, the content of a tab | None |
| Tens of times a day | Row hover, a menu that is opened constantly | Color or opacity on the fast step; the menu opens at once and may fade as it closes |
| Occasionally | Dialog, sheet, popover with content | Standard motion |
| Rarely or once | Onboarding, first content in an empty state, the end of a long task, the first viewport of a persuade surface | A longer authored moment is allowed |

**Purpose.** The motion does one of five jobs: acknowledge an input, show where something came from or went, make a change of state noticeable, soften a jump in layout, or explain how something works. Explaining is for persuade surfaces and onboarding. Delight is allowed only in the rare tier. If you cannot name a job, build nothing, and say why.

Two more rules:

- Content that someone is reading or acting on does not move for style. Numbers, charts and tables animate only to show a real change in value.
- The kind of surface sets the budget. Operate: feedback, state and continuity, nothing on load, nothing above the slow step. Read: almost nothing beyond disclosures and overlays. Persuade: one authored entrance in the first viewport, and restrained reveals below it.

When a request asks for motion that fails the gate, decline that part, give the reason in one sentence, and offer what helps instead.

## Which file to read

- Read [VALUES.md](VALUES.md) before choosing any duration, curve, scale or distance.
- Read [RULES.md](RULES.md) before writing or changing motion code, and when the choice of tool or reduced motion is in question.
- Read [ENTER-EXIT.md](ENTER-EXIT.md) before writing or changing any enter, exit, open or close motion.
- Read [CHOREOGRAPHY.md](CHOREOGRAPHY.md) when more than one element animates in the same moment, or for a view change, a shared element or a scroll effect.
- Read [GESTURES.md](GESTURES.md) for anything dragged, swiped or snapped, and for sheets.
- Read [PERFORMANCE.md](PERFORMANCE.md) when motion stutters, or before shipping motion on a long list.
- Read [REVIEW.md](REVIEW.md) when asked to review, audit, improve or remove motion.

## Before you finish

These checks apply to every change of motion. Each file above carries the checks of its own topic.

| Search for | Then check |
| --- | --- |
| `animate-`, `transition` | It has a job from the gate, and its frequency tier allows motion. |
| `onKeyDown` | Nothing animates on an action started from the keyboard. |
| `animate-bounce`, `animate-ping`, `animate-pulse`, `infinite` | No loop on an element that is always visible, and no overshoot on an operate or read surface. |
| `duration-slower` | It is an authored entrance on a persuade surface. |

## Reporting

Report as [REPORT.md](../design/REPORT.md) defines, with its scale, its table and its verdict words, and with the area `motion`.

The sources behind this skill are listed in [ATTRIBUTION.md](ATTRIBUTION.md).
