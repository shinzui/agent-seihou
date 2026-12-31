# Hostile content

Every value is plausible for the product or backed by its schema. Random noise finds bugs nobody will meet, and it hides the ones they will.

## Axes

| Axis | Try |
| --- | --- |
| Text length | Empty, one character, typical, three times typical, and one unbroken token of 60 characters: an address, a link, an identifier |
| Script and direction | Right-to-left text, mixed direction, text without spaces, combining marks, emoji made of several code points |
| Translation | 40 percent longer, and one long compound word |
| Numbers | Zero, negative, one digit more than the design assumed, a large value with separators, a missing value |
| Quantity | None, one, a page plus one, a thousand |
| Time | Now, the distant past, the future, a moment that falls on another day in another time zone |
| Media | A missing image, an extreme aspect ratio, a slow one |
| Container | The narrowest supported, squeezed by a sibling, very wide |
| Environment | 200 percent zoom, the dark scheme, reduced motion, forced colors, a coarse pointer |

Name the environment settings you cannot switch on yourself, so that the user can.

Choose by cue: a `string` prop calls for text length and script, an array for quantity, an `Intl` call for numbers and time, an `img` for media, a `flex` row for the container.

## What failure looks like, and the repair

| Signature | Repair |
| --- | --- |
| A long token pushes a sibling out of the row | `min-w-0` on the text child, and `overflow-wrap: anywhere` |
| A grid column grows past its share | `minmax(0, 1fr)` for the track |
| An avatar or icon turns into an oval | `shrink-0` |
| Every word breaks in the middle | `overflow-wrap: anywhere` in place of `break-all` |
| Text runs out of its box when it wraps | A minimum height in place of a fixed one |
| A badge or button wraps onto two lines | Keep it on one line, and let the text beside it shrink |
| Numbers jump as they change | Tabular numerals |
| Punctuation moves to the wrong side of a name | `bdi` around the user's text |
| The empty list shows nothing | An empty state that offers one action |
| A thousand rows freeze the page | Pagination or a virtualized list |
| Icons and margins stay on the left in Arabic | Logical properties |

## Decide for each text field

- An identifier wraps.
- Secondary metadata may be cut at the end, only where the whole value can still be reached.
- Names that differ at their ends are cut in the middle.
- A preview is clamped to a number of lines.
- A number, an amount or a date is never cut.
