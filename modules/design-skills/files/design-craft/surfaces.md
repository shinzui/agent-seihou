# Surfaces and icons

This file covers corners, edges, elevation, images and icons.

## Corners

- Radii come from the radius tokens.
- A nested corner is concentric: the outer radius equals the inner radius plus the padding plus the border width. Past about 24 pixels of padding, treat the layers as separate surfaces and give each its own radius.

## Edges and elevation

- Shadow shows elevation, and a border shows structure. A surface declares its edge once, with a border or with a shadow, not with both at full strength.
- A shadow has an offset and a blur. A colored shadow with no offset is a glow.
- In the dark scheme, elevation is a lighter surface with a ring of one pixel.
- A surface edged only by shadow keeps a transparent border of one pixel, so that it still has an edge in forced-colors mode.
- An image gets an inset outline of one pixel at one tenth of the foreground color, never a tinted one.
- A scrollable overlay contains its overscroll.

## Optical alignment

- A button with an icon has 2 pixels less padding on the icon's side. The stock button already does this when the icon carries `data-icon`.
- Nudge an asymmetric glyph, such as a play triangle, toward its visual center.

## Icons

- Icons come from one library, the one in `components.json` or already imported.
- An icon beside text is 1em to 1.25em.
- Match the stroke to the text, measured in rendered pixels: 1.5 beside regular text, 2 beside medium or semibold, 2.5 beside bold. Hold it constant as the icon scales.
- An icon takes `currentColor`.
- A decorative icon is hidden from assistive technology.
- Outline is the default. Where the set has both, a filled form marks the active item.
- In a right-to-left layout, arrows and chevrons flip. Logos, checkmarks and media controls do not.

## Before you finish

| Search for | Then check |
| --- | --- |
| `rounded-[` | A radius token replaces the literal. |
| `rounded-` | Nested corners are concentric. |
| `shadow-[` | An elevation token replaces the literal. |
| `shadow-` | The surface has no full-strength border as well. |
| `border-l-`, `border-s-` | It is not a colored bar on a rounded box. |
| `backdrop-blur` | The brief asked for it, and a solid surface replaces it when transparency is reduced. |
| `strokeWidth` | The rendered stroke matches the weight of the text beside it. |
| `size={` | The icon is 1em to 1.25em beside text. |
| `<svg` | An inline glyph comes from the project's icon library instead. |
| `ChevronRight`, `ArrowRight` | It flips in a right-to-left layout. |
