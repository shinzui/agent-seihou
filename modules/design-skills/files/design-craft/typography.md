# Typography

Type roles come from the project's tokens. The starter scale below applies only where a project has none. Never invent a size between two steps.

## Exact values

- **Line height is unitless.** A length does not scale with the font size.
- **Weight.** Text below 18 pixels is weight 400 or heavier. Weights from 100 to 300 appear only at 28 pixels and above.
- **Measure.** Prose has 60 to 75 characters per line. Start at a maximum width of 60ch for a proportional face and 68ch for a monospace face, then count a real line, because `ch` is the width of a zero. Tables and code are exempt.
- **Size, all in rem.** Body text is at least 16 pixels. Text in inputs, menus and dense tables is at least 14. Captions are at least 13. Nothing is below 12.
- **Inputs on touch.** A text input is 16 pixels or larger on a touch device. A smaller one makes iOS zoom the page.
- **Numerals.** Numbers that change or align use tabular numerals: timers, counters, prices, table columns. Declare `font-variant-numeric` after any `font` shorthand, which resets it (`tabular-nums`).
- **Faces.** Every weight and style in use is loaded. The browser never synthesizes a bold or an italic.

A project set entirely in a monospace face has made a decision. It is not a finding, and neither is 14 pixel text in a dense table.

## Starting points

Line height is about 1.1 for display text, 1.2 to 1.3 for headings and 1.5 to 1.6 for body. Anything that wraps to three lines gets at least 1.4.

| Role | Size | Line height | Weight |
| --- | --- | --- | --- |
| Display | 2.25rem | 1.1 | 600 |
| Title | 1.5rem | 1.2 | 600 |
| Heading | 1.125rem | 1.3 | 600 |
| Body | 1rem | 1.5 | 400 |
| Caption | 0.8125rem | 1.4 | 400 |

- When you add a step, use a ratio of 1.125 to 1.2 to its neighbor.
- Keep the scale fixed on operate and read surfaces. A fluid size with `clamp()` is for display text on a persuade surface.
- Emphasize with one weight step, not with a size change.
- Set tracking in em: -0.01 to -0.02 on headings of 24 pixels and above, 0.05 on small uppercase labels, zero on body. Never go tighter than -0.04.

## Wrapping

- Balance headings and use the pretty setting on paragraphs. The managed `base.css` already does both; add nothing where it is present.
- Break long words with `overflow-wrap: break-word`. For an unbreakable identifier inside a flex or grid item, use `overflow-wrap: anywhere`, which lets the item shrink. Never use `word-break: break-all`.
- Keep labels, badges and buttons on one line.
- Align text to the start. Never justify it.

## Details

- Use one to three families, self-hosted as WOFF2, and adjust the fallback's metrics so that the swap does not move the layout.
- Trim the text box of a button's or badge's label so that it centers optically, where the browser supports `text-box`.
- Offset underlines from the baseline and keep the font's own thickness.
- Write real quotation marks, an en dash in a range, and the single ellipsis character.
- Keep natural case in the source and use `text-transform` for display.
- Use all capitals only on short labels.
- Set `lang` on the document, and wrap user-supplied text in `bdi`.
- Separate paragraphs with space or with a first-line indent, never both.
- Put more space above a heading than below it.

## Before you finish

| Search for | Then check |
| --- | --- |
| `leading-none` | The text never wraps. A paragraph or a two-line heading needs more. |
| `font-light`, `font-thin` | The text is 28 pixels or larger. |
| `text-xs`, `text-[` | The size is a step of the scale and not below 12 pixels. |
| `text-sm` | It is not body prose, and not an input on touch. |
| `text-justify` | It is removed. |
| `break-all` | `overflow-wrap: anywhere` replaces it, on the item that must shrink. |
| `max-w-prose`, `max-w-none` | A counted line of prose has 60 to 75 characters. |
| `tracking-tighter` | The text is a large heading, and tracking is not below -0.04em. |
| `uppercase` | The text is a short label, and the source keeps natural case. |
| `toFixed(`, `Intl.NumberFormat` | A number that changes or aligns uses tabular numerals. |
| `...` | An ellipsis in interface text is the single character. |
