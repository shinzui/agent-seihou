# Smoothness

The budget is 8 milliseconds per frame, because many screens run at 120 hertz. The reference device is a mid-range phone, never the development machine.

## What each property costs

- **Compositor only**: `transform`, `translate`, `scale`, `rotate`, `opacity`.
- **Repaint**: `box-shadow`, `border-radius`, `color`, `background-color`, `filter`.
- **Layout and repaint**: `width`, `height`, `padding`, `margin`, `top`, `left`, border width.

Swap an expensive property for a cheap one:

- A size change becomes a scale, when the content allows it.
- A position change becomes a translate.
- An animated shadow becomes an opacity change on a pseudo-element that holds the larger shadow.
- A `display` swap becomes an opacity change followed by RAC's unmount.

A color change on a small element is fine. A shadow or a filter on a large one is not.

## Where the code runs

- A CSS transition, a CSS animation and a Web Animations API call can run off the main thread. A loop driven by `requestAnimationFrame` cannot.
- Motion that plays during page load or hydration must therefore be CSS.
- In React, nothing calls `setState` on every frame. Write the style through a ref.
- A custom property changed on a parent on every frame restyles all of its descendants. Write a per-frame value to the element that uses it.
- An animated blur stays at or below 4 pixels. Anything above 8 is a finding, unless it was measured on the reference device.
- Rows in a virtualized list get no entrance animation. They mount while the person scrolls.

## Find the cause of a stutter

Ask in this order, and stop at the first yes:

1. Does an animated property need layout or repaint?
2. Is the main thread busy at that moment?
3. Does something re-render on each frame?
4. Does the cost grow with the amount of content?
5. Does an inherited custom property change on each frame?
6. Is a blur involved?
7. Only then consider `will-change`, on one element, and remove it if the measurement does not improve.

## Measure

Record with the processor throttled four times. Replay at a tenth of the speed to see what really happens:

```javascript
document.getAnimations().forEach((animation) => {
  animation.playbackRate = 0.1
})
```

Say in the report whether a result was read from code or observed on a device.

## Before you finish

| Search for | Then check |
| --- | --- |
| `will-change` | A dropped frame was measured, and it is on a single element. |
| `requestAnimationFrame` | Nothing inside the callback calls `setState`. |
| `blur(`, `blur-` | At most 4 pixels when it is animated. |
| `transition-shadow`, `box-shadow` | On a large surface, the pseudo-element swap replaces it. |
| `setProperty(` | A per-frame value is written to the element that uses it, not to a parent. |
