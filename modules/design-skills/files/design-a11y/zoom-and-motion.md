# Zoom, preferences and motion

## Zoom and reflow

- Content reflows at 320 CSS pixels wide with no horizontal scrolling (1.4.10). A data table, a map or a code block may scroll inside its own region.
- Text can be enlarged to 200% without loss (1.4.4).
- The layout survives more line, paragraph, letter and word spacing (1.4.12). That is why a container of text has no fixed height.
- The viewport tag never limits scaling (1.4.4).
- Media queries are written in relative units, so that they respond to a larger default font.
- Orientation is not locked (1.3.4).

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
```

## Reduced motion

When a person prefers reduced motion, movement, scaling, blur and parallax are removed. A fade, or a piece of feedback that is essential, may stay. That requirement belongs to this skill.

The mechanism is the managed `base.css`. Under that preference it already limits which properties may transition, and it removes the travel, zoom, spin and blur of the `tw-animate-css` enter and exit utilities. Read `base.css` before you report movement that ignores the preference.

Ask for a gate of its own, a media query for no preference around the movement, in three cases only:

- keyframes written by hand;
- motion driven by script;
- a project whose stylesheet lacks that block.

```css
@media (prefers-reduced-motion: no-preference) {
  .notice {
    animation: notice-enter var(--app-duration-base) var(--app-ease-out);
  }
}
```

The technique for writing motion that degrades well belongs to `design-motion`.

## Other preferences

- **More contrast**: secondary text and borders move toward the foreground.
- **Less transparency**: solid surfaces replace translucent ones.
- **Forced colors**: boundaries are borders, not backgrounds or shadows. Do not switch off the system's color adjustment, except on something that is itself a color, such as a swatch.

## Before you finish

| Search for | Then check |
| --- | --- |
| `maximum-scale`, `user-scalable` | It is removed. |
| `h-[`, `h-10` | A container of text has a minimum height instead. |
| `overflow-hidden` | Nothing is clipped at 200% or with more text spacing. |
| `min-width:` | A media query uses rem or em. |
| `animate-` | It comes from the enter and exit utilities that `base.css` covers, or it has a gate. |
| `@keyframes` | A media query for no preference surrounds its use. |
| `requestAnimationFrame`, `.animate(` | The script reads the preference. |
| `backdrop-blur`, `bg-background/` | A solid surface replaces it under less transparency. |
| `forced-color-adjust` | The element is itself a color. |
