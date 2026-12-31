---
name: design-craft
description: "Rules with exact values for typography, color use, layout, surfaces, icons and interface text. Use when writing or adjusting how an interface looks or reads, and when judging whether a visual detail is a defect."
argument-hint: "<what to build, adjust or check>"
user-invocable: true
---

# Design craft

This skill holds the rules for how an interface looks and reads. Use it when you write or adjust type, color, spacing, surfaces, icons or wording, and when you judge whether a visual detail is a defect.

Read [FLOOR.md](../design/FLOOR.md) before the first edit of a session if you have not already.

## What counts as a finding

- A finding needs a failure someone can be shown, not a different number.
- A value a reference file marks as exact is a finding when it is missed.
- Every other value is a starting point for a project with no convention of its own. A consistent project convention wins over it.
- What the project's `DESIGN.md` decides is not a finding, even when a starting point here differs.
- Never propose a new typeface or palette unless asked.
- When nothing fails, report nothing.

## The surface's kind sets the stance

- **Operate**: choose the familiar form, keep the scale fixed and the color quiet, and spend attention on alignment and states.
- **Read**: set the measure, line height and heading rhythm first, and let nothing compete with the text.
- **Persuade**: commit to the direction in the brief, make one claim per screen, and give every claim its proof.

## Which file to read

- Read [typography.md](typography.md) when you set, change or check text: size, weight, measure, wrapping, numerals.
- Read [color.md](color.md) when you choose a color, a state layer or a chart series, or when a scheme looks wrong.
- Read [layout.md](layout.md) when you arrange, space or align things, or when content can overflow, wrap or arrive late.
- Read [surfaces.md](surfaces.md) when you touch corners, borders, shadows, images or icons.
- Read [writing.md](writing.md) when you write or check a label, a heading, an error, an empty state or a dialog.

For a review of a whole file or surface, read all five.

## Neighbors

Contrast, target size and every other accessibility threshold belong to `design-a11y`. Movement belongs to `design-motion`. Creating or changing a token or a component belongs to `design-system`.

## Before you finish

These searches apply whatever the task. Each reference file has its own.

| Search for | Then check |
| --- | --- |
| `#[0-9a-f]{3,8}` | No color literal is left. A role utility or variable replaces it. |
| `rgb(`, `hsl(`, `oklch(` | The same. A literal belongs in the token source only. |
| `-white`, `-black` | A role with a job, such as the surface's foreground role, replaces an absolute color. |
| `-[` | A bracketed value sizes layout and nothing else. |
| `style={{` | The value is computed at run time. A static one becomes a class. |
| `dark:` | The role is fixed in the token instead. |

## Reporting

Report as [REPORT.md](../design/REPORT.md) defines, and mark the areas this skill does not cover as not reviewed.
