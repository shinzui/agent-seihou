# Enter, exit and interruption

## How RAC drives it

- `data-entering` marks the starting state. With a transition it lasts one frame, so the transition itself is declared on the default state.
- `data-exiting` marks the ending state. RAC keeps the element mounted until the animations running on that same element have finished. It does not look at descendants.
- Reopening during the exit returns the element to open.
- `Popover`, `Tooltip`, `Modal`, `ModalOverlay` and `TabPanel` set both attributes. `Popover` and `Tooltip` also set `data-placement`.

## An anchored overlay

```css
.popover {
  transform-origin: var(--trigger-anchor-point);
  transition-property: opacity, scale, translate;
  transition-duration: var(--<prefix>-duration-base);
  transition-timing-function: var(--<prefix>-ease-out);

  &[data-entering],
  &[data-exiting] {
    opacity: 0;
  }

  &[data-exiting] {
    transition-duration: var(--<prefix>-duration-fast);
    pointer-events: none;
  }

  @media (prefers-reduced-motion: no-preference) {
    &[data-entering],
    &[data-exiting] {
      scale: 0.95;
    }

    &[data-placement="bottom"]:is([data-entering], [data-exiting]) {
      translate: 0 -8px;
    }
  }
}
```

Add the other three placements in the same way: the overlay always moves away from its trigger as it enters.

The media query is the gate for a project whose stylesheet lacks the managed reduced-motion block. Where `base.css` carries that block, move the two rules up beside the opacity rule and drop the query.

Tailwind engine: `origin-(--trigger-anchor-point) transition-[opacity,scale,translate] duration-base ease-out data-entering:scale-95 data-entering:opacity-0 data-exiting:pointer-events-none data-exiting:scale-95 data-exiting:opacity-0 data-exiting:duration-fast`.

## Case by case

- **Stock keyframes.** The stock components animate menus, selects, tooltips, popovers and dialogs with `animate-in` utilities. That is accepted while the exit lasts no longer than the fast step, because the snap of an interrupted keyframe cannot be seen there. To conform one, replace the bare `duration-100` with `duration-fast`. For different durations each way, put the duration behind `data-entering:` and `data-exiting:`.
- **Anything slower, or reversible mid-flight.** Write it as a transition.
- **Dialog.** Two elements animate for the same time: the backdrop by opacity, and the dialog by opacity and a scale from 0.97. RAC waits for both before it unmounts them.
- **Tooltip.** Use the fast step both ways, and rely on RAC's warm-up for neighbors. Set the first delay to 400 milliseconds, once, in the design system's tooltip wrapper. RAC's default is 1500, and the stock wrapper sets 0, which flashes on a dense toolbar.
- **Disclosure panel.** Transition `height` to `var(--disclosure-panel-height)` with `overflow: clip`. Do not add a `display` rule: RAC sets `hidden="until-found"` itself after the closing animation.
- **Tab indicator.** Put a `SelectionIndicator` inside each tab, with a transition on the base step and the ease-in-out curve. The tab's content swaps at once.
- **Tab panel size.** `TabPanels`, the container, sets `--tab-panel-width` and `--tab-panel-height`, and only when its own transition names a size property.
- **A plain element the application mounts.** Use `@starting-style` with `transition-behavior: allow-discrete`, and no animation as the fallback. Its status is in [MODERN-CSS.md](../design/MODERN-CSS.md).
- **A JavaScript library on an RAC overlay.** The overlay's `isExiting` prop keeps it mounted until the library is done.

## Interruption

Three rules: motion starts from where the element is now, nobody waits for motion to finish, and state changes on the click, not when the animation ends.

Check by hand or in a browser test:

1. Reverse at about a third, and at about two thirds, of the way.
2. Toggle five times in a second.
3. Select a third tab before the second settles.
4. Press Escape halfway, and confirm that focus returns to the trigger.
5. Click where a closing overlay still is.
6. Grab a sheet while it moves.

Fixes, in the order to try them: replace keyframes with a transition; delete guards that block input during animation; disable pointer events as soon as closing starts; cancel timers that belong to a superseded state; never commit an action from a `transitionend` event.

## Changing the theme

The theme provider in the component package suppresses transitions for the frame in which it changes the color scheme, so that a theme switch never animates every element at once. Rely on it. Do not add a second mechanism, or a transition on the root element. To confirm it, read the file that exports `ThemeProvider`, under the Components path of Where it lives.

## Before you finish

| Search for | Then check |
| --- | --- |
| `data-entering` | A matching `data-exiting` exists, and the reverse. |
| `data-exiting` | It sets `pointer-events: none`, and the exit is declared on the element that receives the attribute. |
| `duration-100` | The stock bare duration becomes `duration-fast`. |
| `onTransitionEnd`, `onAnimationEnd`, `isAnimating` | No state waits on motion. |
| `setTimeout` | It does not stand in for the end of an animation. |
| `@starting-style` | The element is a plain one, and the fallback is stated. |
