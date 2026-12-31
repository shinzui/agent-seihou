# Values: tokens, curves and the element table

## Find the project's motion tokens

1. Open the token reference. It is `packages/tokens/generated/TOKENS.md` in the standard layout, and otherwise the path that `DESIGN.md` gives under Where it lives.
2. Search it for the words `duration` and `ease`. Do not assume its layout.
3. If the file is missing, search the project's stylesheets for custom properties that contain `duration` or `ease`.
4. If the project has none, use the starter values below in one place only, say in the report that motion tokens are missing, and name `design-system`, if installed, as the way to add them.

Never invent a token name in component code. When a project's tokens use other names, map them by value.

## The starter set

`<prefix>` stands for the project's prefix.

```css
:root {
  --<prefix>-duration-fast: 120ms;
  --<prefix>-duration-base: 200ms;
  --<prefix>-duration-slow: 320ms;
  --<prefix>-duration-slower: 500ms;
  --<prefix>-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --<prefix>-ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --<prefix>-ease-sheet: cubic-bezier(0.32, 0.72, 0, 1);
}
```

Tailwind engine: a project that loads the token package's adapter has `duration-<name>` for each duration token and `ease-<name>` for each easing token. The starter set gives `duration-fast`, `duration-base`, `duration-slow`, `duration-slower`, `ease-out`, `ease-in-out` and `ease-sheet`. With the adapter, `ease-out` and `ease-in-out` are the project's curves; `ease-in` and `ease-linear` are still Tailwind's. A bare number such as `duration-100` and an arbitrary value such as `duration-[450ms]` are off-token. Without the adapter, write the custom properties in plain CSS.

## Pick a curve

- `ease-out` is for anything entering, leaving or answering an input. It starts at full speed, so the response is visible at once.
- `ease-in-out` is for something that moves or changes shape while it stays on screen.
- `ease-sheet` is for the long travel of a sheet, a drawer or a sidebar.
- `linear` is for constant motion only: a spinner, a progress bar, a scroll-driven timeline.
- `ease-in` is never used for interface state, because it delays the visible start.
- A curve that overshoots is never used on an operate or read surface. When the brief for a persuade surface calls for a spring, generate the curve with a tool as a `linear()` function and add it as a token. Never type one by hand.

## The element table

| Change | Enter | Exit | Curve | Movement |
| --- | --- | --- | --- | --- |
| Press feedback | fast | fast | ease-out | scale 0.97 |
| Hover or selection color | fast | fast | ease-out | none |
| Content swapped in place (text, icon) | fast | fast | ease-out | opacity, 4px, blur up to 4px |
| Tooltip | fast | fast | ease-out | opacity, scale 0.95 |
| Menu, select, combobox list | fast | fast | ease-out | opacity, scale 0.95, 8px from the trigger side |
| Popover with content | base | fast | ease-out | opacity, scale 0.95, 8px from the trigger side |
| Dialog and its backdrop | base | fast | ease-out | opacity, scale 0.97; backdrop opacity only |
| Disclosure or accordion height | base | base | ease-out | height from the RAC variable |
| Tab or segment indicator | base | none | ease-in-out | position, through `SelectionIndicator` |
| Sheet, drawer, collapsing sidebar | slow | base | ease-sheet | its own full size along its axis |
| View or route change | slow | none | ease-out | opacity, 8px |
| Authored entrance (persuade only) | slower | none | ease-out | opacity, 12px |

Something that leaves the screen uses the step below the one it entered on, and never goes below fast. A change of size or position that stays on screen uses the same step both ways.

When you answer how long something should take, name the token, the curve and the exit step, not only a number.

A toast drawn by Sonner, the library the stock components wrap, keeps the library's own motion. Do not restyle it.

## Before you finish

| Search for | Then check |
| --- | --- |
| `duration-[`, `ease-[` | A token utility replaces the arbitrary value. |
| `cubic-bezier(` | It is in the token source, and nowhere else. |
| `ms;`, `ms"` | A duration literal outside the token package becomes a token. |
| `duration-1`, `duration-2`, `duration-3`, `duration-5` | A bare number becomes the token utility. |
| `ease-in `, `ease-in"` | `ease-out` replaces it on interface state. |
| `ease-linear` | The motion is constant. |
| `scale-9` | The scale matches the element table. |
