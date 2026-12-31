# Reviewing existing motion

A review only reads, unless the person asked for fixes. Work through five passes in this order, because there is no point in fixing an animation that is about to be deleted.

## 1. Remove

Take the inventory: search for `transition`, `animate-`, `@keyframes`, `duration-`, `data-entering`, `startViewTransition`, `animation-timeline` and `.animate(`. Put each hit through the gate in `SKILL.md`. List what fails for deletion or reduction.

A reduction is a smaller version of the same motion. A hover lift becomes a color change on the fast step. A frequent slide becomes a fade. Anything above the slow step on an operate surface comes down to it.

Deleting motion has hazards. Check each one, so that the fix works as written:

- an element whose hidden start state was set by the animation;
- code that waits for an animation event;
- an exit that delayed an unmount;
- focus that was moved on a timer;
- a test that waits on an animation class.

## 2. Correct

Apply the never-ship table in [RULES.md](RULES.md) to what remains, and the element table in [VALUES.md](VALUES.md) to its steps and curves.

## 3. Interrupt

Run the interruption checks in [ENTER-EXIT.md](ENTER-EXIT.md), or read for their causes when you cannot run the interface. Then read the theme provider, the file that exports `ThemeProvider` under the Components path of Where it lives. A provider that changes the color scheme without suppressing transitions for that frame is a finding against the component package.

## 4. Reduce

Open the project's `base.css` first. Where it carries the managed reduced-motion block, a transition or a `tw-animate-css` utility with no gate of its own is not a finding.

Then report hand-written keyframes and script-driven motion that move with no gate. Where the stylesheet lacks the block, report any ungated movement, as one finding with one cause. Where you can run the interface, turn the preference on, and confirm that movement stops while changes of state stay visible.

## 5. Smooth

Apply [PERFORMANCE.md](PERFORMANCE.md) to anything that runs on a long list, on scroll, or during load.

Only now look for missing motion. Suggest at most four additions, each with its job from the gate.

## The report

Follow [REPORT.md](../design/REPORT.md): its parts in its order, its table, and the area `motion`.

- The After cell holds code that works when pasted, with the project's own tokens.
- Give each defect its own row when it has its own cause, even when several sit on one element.
- In the coverage part, name the motion you examined and deliberately left alone, and mark the other eight areas not reviewed.
- Severity follows `REPORT.md`, and where one of its escalation triggers matches, the trigger decides. Among the most serious are motion that makes a person wait before they can act, and movement that plays regardless of the reduced-motion preference. Among the least are an off-token duration, a weak curve, and a stock tooltip delay of zero on a dense toolbar.
- Say which claims you read from code and which you observed.
- End with the verdict word.

## Before you finish

The left cells are searched in the reviewed code. The right cells check your report.

| Search for | Then check |
| --- | --- |
| `transition`, `animate-`, `@keyframes` | Every hit is in the report, as a finding or as left alone. |
| `.animate(`, `from "motion` | Each has a result for reduced motion. |
| `prefers-reduced-motion` | The report says that `base.css` was read, or that there is none. |
| `ThemeProvider` | The report gives the result of the provider check. |
| `duration-`, `ease-` | Each off-token value has the area `motion` and the token that replaces it. |
