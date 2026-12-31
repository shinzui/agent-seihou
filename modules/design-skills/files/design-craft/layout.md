# Layout and robustness

This file covers arrangement, and what keeps an arrangement whole when content, width or language changes.

## Grouping and hierarchy

- Separate groups with space first, a background second and a line last. Group by proximity before adding a container.
- Make the gap between groups at least twice the gap within one, and step spacing once per level of nesting.
- Use the spacing scale in steps of 4 pixels.
- Use `gap` between siblings, never a margin on one of them.
- With the view blurred, the primary element and the main groups are still identifiable.
- Give a view one primary action. More than three secondary actions go in a menu.
- Align to a few shared edges. End-align numbers in tables. Top-align a row once its text wraps.
- Do not put a card in a card. Use a heading, space or a separator inside the outer one.

Where a project has no density system, keep 12 pixels between bordered controls, 24 between the visible glyphs of borderless ones, and 24 or more between unrelated groups.

## Exact values for robustness

- A flex child that holds text has `min-width: 0` (`min-w-0`). A grid track that holds text is `minmax(0, 1fr)`.
- Icons and avatars do not shrink (`shrink-0`).
- A container of text has a minimum height, never a fixed one. A button never has a fixed width.
- Media has an aspect ratio or explicit dimensions.
- A full-height application shell uses `100dvh` (`h-dvh`). A first screen that must not jump as browser chrome collapses uses `100svh`. Never use `100vh` or `100vw`.
- The root reserves a stable scrollbar gutter.
- A page with a sticky header sets `scroll-padding` to the header's height.
- Safe-area insets are applied, with `viewport-fit=cover`.
- An inner scroller contains its overscroll.

`base.css` may already set the gutter and the insets; read it before adding them.

Reserve space for anything that arrives late: a line under each input for its error, a transparent border in every state where one state has a border, and one grid cell that holds every label a control can show.

A maximum width in `ch` on prose is a layout value and is allowed in brackets, as in `max-w-[60ch]`.

## Adapting

- Breakpoints come from the content, not from devices.
- A component adapts with container queries, and the page with media queries.
- Detect touch with `pointer` and `hover` queries, never with width.
- Check 320 and 390 pixels, one pixel either side of each breakpoint, and 1920.
- Assume text grows by 30 to 40 percent in translation.
- Use logical properties everywhere (`ms-`, `pe-`, `text-start`).
- Keep visual order equal to source order.

## Overflow

Decide for each field what happens when it does not fit:

- Wrap an identifier.
- Truncate secondary metadata at the end, and give a way to read it in full that a keyboard can reach.
- Truncate in the middle what differs at the end, such as a file name.
- Clamp a preview.
- Never truncate a number, an amount or a date.

A horizontal scroller lets the next item show 16 to 32 pixels. A disclosure names what it hides, as in "Show 4 more filters".

## Before you finish

| Search for | Then check |
| --- | --- |
| `h-screen`, `100vh` | `h-dvh` or `min-h-svh` replaces it. |
| `100vw`, `w-screen` | A block element fills its container without it. |
| `truncate`, `line-clamp-` | The value is not a number, an amount or a date, and it can be read in full. |
| `ml-`, `mr-`, `pl-`, `pr-` | The logical form replaces it, or `gap` on the parent does. |
| `left-`, `right-` | `start-` and `end-` replace it. |
| `w-[` | It is not on a button. |
| `h-[` | It is not on something that holds text. |
| `flex-1` | A child that holds text also has `min-w-0`. |
| `order-` | Visual order still equals source order. |
| `space-x-`, `space-y-` | `gap` on the parent replaces it. |
| `<img` | It has dimensions or an aspect ratio. |
| `<Card` | It is not inside another card. |
