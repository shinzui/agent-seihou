# Pointer and targets

Defer to RAC's press handling for mouse, touch and keyboard activation, and to its drag and drop for the keyboard path.

## Target size

- Every pointer target is at least 24 by 24 CSS pixels, or has enough clear space around it to meet the spacing exception (2.5.8): a circle of 24 pixels in diameter centered on it touches no other target, and no such circle around another small one.
- A link inside a sentence is exempt.
- On touch, aim for 44 by 44. This is a recommendation, never a high finding.
- Enlarge a small visual with a pseudo-element on the control, not with padding that moves the layout.
- Enlarged areas never overlap.
- A decorative layer over a control does not take pointer events.

```css
.compact-control {
  position: relative;
}
.compact-control::after {
  content: "";
  position: absolute;
  inset: 50% auto auto 50%;
  min-inline-size: 100%;
  min-block-size: 100%;
  inline-size: 44px;
  block-size: 44px;
  translate: -50% -50%;
}
```

Use a smaller size where the neighbor is closer than 44 pixels, center to center.

## Gestures

- Anything done by dragging has an alternative with a single pointer (2.5.7), such as "Move up" in a menu. Give a custom slider or drag surface buttons.
- A gesture that depends on a path, such as a swipe or a pinch, has a simple alternative (2.5.1).
- An action fires on release, so that sliding off cancels it (2.5.2). Defer to RAC's `onPress`.

## Hover

- Content that appears on hover or focus can be dismissed without moving the pointer, can itself be hovered, and stays until dismissed (1.4.13). Defer to RAC's tooltip.
- Nothing is available on hover only. A row action that appears on hover is also visible on focus, and present on touch.
- A tooltip never holds the only copy of something a person needs, because touch does not open it.

## Before you finish

| Search for | Then check |
| --- | --- |
| `onClick` | It is on a button or a link, not on a `div`. |
| `h-4`, `size-4`, `size-5` | On a control, the target around it still has the minimum size. |
| `size="icon-xs"` | The target size or the spacing exception holds. |
| `group-hover:` | The content also appears on focus, and on touch. |
| `onMouseDown`, `onPointerDown` | The action does not fire before release. |
| `draggable`, `useDrag` | A single-pointer alternative exists. |
| `Tooltip` | The tooltip is not the only copy. |
| `after:absolute`, `before:absolute` | Enlarged areas do not overlap, and a decorative layer has `pointer-events-none`. |
