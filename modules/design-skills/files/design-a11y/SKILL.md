---
name: design-a11y
description: "Accessibility requirements that React Aria Components does not already guarantee: contrast, visible focus, target size, forms, announcements, zoom and reduced motion, tied to WCAG 2.2 level AA. Use when building or checking anything a person interacts with."
argument-hint: "<what to build or check>"
user-invocable: true
---

# Design accessibility

This skill holds what remains the author's responsibility on a stack where React Aria Components, RAC below, supplies behavior. Use it when you build or check anything a person interacts with.

Read [FLOOR.md](../design/FLOOR.md) before the first edit of a session if you have not already. Read [STACK.md](../design/STACK.md) for the list of what RAC guarantees, and defer to RAC for all of it.

## What counts as a finding

A finding does at least one of three things:

- It cites a WCAG 2.2 success criterion at level A or AA by number.
- It names a task that a person using assistive technology cannot complete.
- It matches an escalation trigger in `REPORT.md`.

Level AAA and the larger target size are recommendations and never high. Before proposing more ARIA, consider removing hand-written ARIA: a role or attribute that RAC already sets is noise at best. Never report a component-package control for lacking a `role`, a `tabIndex` or a key handler. When nothing fails, report nothing.

## Contrast and color

These thresholds are exact, and they belong to this skill.

- Text meets 4.5:1 against the background it sits on (1.4.3). Placeholder text counts as text.
- Large text meets 3:1. Large means 24 pixels and above, or 18.67 pixels and above in bold.
- The parts of a control that are needed to identify it, graphics needed to understand content, and the focus indicator against the colors beside it meet 3:1 (1.4.11).
- Disabled controls and pure decoration are exempt.
- Meaning is never carried by color alone (1.4.1). Add a word, an icon with a name, or a shape.
- Forced-colors mode replaces author colors, so a boundary must not depend on a background or a shadow.
- A preference for higher contrast widens the gap between text and background.

Measure the pair as rendered, in both color schemes, with translucent layers composited. When a declared pair fails, the token is wrong, and `design-system` changes it.

## Which file to read

- Read [focus-and-keyboard.md](focus-and-keyboard.md) when something takes focus, handles a key, opens, closes or changes the route.
- Read [forms.md](forms.md) when there is an input, a validation message or a submit button.
- Read [pointer-and-targets.md](pointer-and-targets.md) when something is clicked, tapped, dragged or hovered.
- Read [announcements-and-time.md](announcements-and-time.md) when content changes without a page load, expires or moves, and for page structure, headings, images and names.
- Read [zoom-and-motion.md](zoom-and-motion.md) when you set a size, a viewport tag or a media query, or when anything moves.

For a review of a whole file or surface, read all five.

## Before you finish

| Search for | Then check |
| --- | --- |
| `<div onClick`, `<span onClick` | A component-package button or link replaces it (2.1.1). |
| `outline-none`, `outline: none` | A visible focus style replaces the outline (2.4.7). |
| `role=`, `aria-` | RAC does not already set it, and the element needs it. |
| `size="icon"` | The control has an accessible name (4.1.2). |
| `placeholder=` | The field also has a visible label (3.3.2). |
| `bg-success`, `bg-warning`, `bg-destructive` | A word or a named icon says the same thing (1.4.1). |

## Reporting

Report as [REPORT.md](../design/REPORT.md) defines, with the criterion number under Why, and mark the areas this skill does not cover as not reviewed.
