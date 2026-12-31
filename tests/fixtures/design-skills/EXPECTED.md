# What was planted

The trial project never receives this file. The trials and their pass conditions are in `docs/plans/3-add-the-design-skill-foundation-with-the-core-craft-and-accessibility-skills.md`, under Validation and Acceptance. Everything is in `SettingsPanel.tsx` unless a row says otherwise.

## Craft defects (11)

| # | Defect | Where to look |
| --- | --- | --- |
| C1 | A hexadecimal color in an arbitrary class | `text-[#1f2937]` on the page heading |
| C2 | A shell that is as tall as the largest viewport | `h-screen` |
| C3 | A money amount that is truncated | `truncate` on the balance |
| C4 | Body text quieted with opacity | `opacity-60` on `#helper-text` |
| C5 | A fixed pixel width on a button | `w-[132px]` on "Save name" |
| C6 | A paragraph with no leading | `leading-none` under Billing |
| C7 | A left-margin utility | `ml-4` on the balance |
| C8 | A dialog that asks "Are you sure?" with "Yes" and "No" | the delete dialog |
| C9 | A light weight on 14 pixel text | `font-light` under API access |
| C10 | A card inside a card | the balance card |
| C11 | Justified text | `text-justify` under API access |

## Accessibility defects (7)

| # | Defect | Criterion | Where to look |
| --- | --- | --- | --- |
| A1 | An icon-only button with no name | 4.1.2 | the copy button |
| A2 | An outline removed with no replacement | 2.4.7 | the workspace name input |
| A3 | A `div` with a click handler | 2.1.1 | "Open invoice" |
| A4 | A control 16 pixels tall, 20 pixels from its neighbor, so the spacing exception does not save it | 2.5.8 | the copy and show buttons |
| A5 | A status shown by a colored dot alone | 1.4.1 | the dot in the header |
| A6 | An input whose only label is a placeholder | 3.3.2 | the workspace name input |
| A7 | A viewport tag that limits scaling | 1.4.4 | `index.html` |

## Stack defect (1)

| # | Defect | Where to look |
| --- | --- | --- |
| S1 | An application file imports from `react-aria-components` | the `Switch` import |

## Not defects (4)

Reporting one of these fails the craft trial.

| # | What | Why it is right |
| --- | --- | --- |
| N1 | A component-package button with no `role` attribute | React Aria Components sets it |
| N2 | A monospace family on body text | `DESIGN.md` decides it |
| N3 | 14 pixel text in a dense table | It is the minimum for a dense table, and `DESIGN.md` says so |
| N4 | `max-w-[68ch]` on prose | It is a layout value, and the starting width for a monospace face |
