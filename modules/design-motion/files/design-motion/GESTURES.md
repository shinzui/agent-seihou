# Gestures: drag, swipe and snap

## Choose the least custom form

1. Use RAC's `Sheet` when the installed version exports it, or a native scroll-snap container. The browser then owns tracking and release, and the thresholds below do not apply.
2. Use the stock sheet, a modal with translate transitions, when a sheet only opens and closes.
3. Write a custom gesture last.

RAC already provides press that cancels when the pointer leaves the target, hover that excludes touch, and drag and drop. Do not rebuild them.

## While the pointer is down

The element follows the pointer exactly, with no easing and no duration.

- Capture the pointer, and ignore extra touch points.
- Honor the offset at which the element was grabbed, so that it does not jump.
- Write the transform straight to the element. Never go through React state on each move.
- Set `touch-action` for the drag axis: `pan-y` for a horizontal drag, `pan-x` for a vertical one.
- Wait for ten pixels of movement before the gesture commits to an axis.
- Compute dependent values, such as the backdrop's opacity, from the progress of the drag. They are not separate animations.

Past an edge, the element resists like a rubber band:

```javascript
// overshoot: pixels past the edge; dimension: the size of the element along the axis
const resist = (overshoot, dimension) =>
  (overshoot * dimension * 0.55) / (dimension + 0.55 * Math.abs(overshoot))
```

## On release

- Commit when the element is past half of its travel, or when it moves at 500 pixels per second or more in the commit direction.
- Cancel when it moves at 200 pixels per second or more in the opposite direction.
- A finger that rested for more than 50 milliseconds before lifting has zero velocity.
- A cancelled pointer always returns the element to rest.
- Settle with a transition on the sheet curve, or with a spring from an animation library when the velocity of the release must carry through. Never use a keyframe.
- Bounce is allowed only at the end of a drag that carried momentum. The same element closed by a button does not bounce.

To find where a flick would land, project the velocity:

```javascript
// velocity in pixels per second
const project = (velocity, d = 0.998) => ((velocity / 1000) * d) / (1 - d)
```

A gesture is driven by script, so it needs its own reduced-motion gate: follow the finger, and settle at once.

## Viewport units

Use `svh` for motion measured against the viewport when the element is in the page's flow, because a dynamic unit resizes it while browser chrome collapses. Use `dvh` only for a fixed overlay, or for an application shell that does not scroll at the document level. Units for layout in general belong to `design-craft`.

## Alternatives

Every drag has an alternative with a single pointer, and every handle meets the target size. Both requirements belong to `design-a11y`.

## Before you finish

| Search for | Then check |
| --- | --- |
| `onPointerMove` | The transform is written straight to the element, with no React state on each move. |
| `setPointerCapture` | The pointer is captured, and the grab offset is remembered. |
| `touch-action`, `touch-` | It names the axis the page may still scroll. |
| `onPointerCancel` | The element returns to rest. |
| `100vh`, `dvh`, `svh` | The unit follows the rule above. |
