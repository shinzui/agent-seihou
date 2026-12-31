# Rules: tools, properties and reduced motion

## The tool ladder

Stop at the first rung that works. For the status and the fallback of every feature from the third rung down, read [MODERN-CSS.md](../design/MODERN-CSS.md).

1. **No animation.**
2. **A CSS transition on a state attribute**: `data-hovered`, `data-pressed`, `data-selected`, `data-entering`, `data-exiting` and their relatives on a React Aria Components (RAC) element, or a native pseudo-class on a plain one.
3. **`@starting-style` with `transition-behavior: allow-discrete`**, for a plain element that the application mounts or whose `display` it toggles. RAC overlays do not need it.
4. **A CSS keyframe animation**, for a sequence that runs once or a real progress loop. The keyframe utilities in the stock components belong here.
5. **Size animation**, with the pixel variables RAC supplies for disclosure and tab panels, or a grid row for a plain element.
6. **A view transition**, or RAC's `SelectionIndicator` and `SharedElementTransition`, for something that moves between two places or two views.
7. **A scroll-driven animation**, for an effect that should follow scroll position.
8. **The Web Animations API**, `element.animate()`, for a value known only at run time, such as the end of a gesture.
9. **A JavaScript animation library**, only when no rung above can express the motion. In practice that is a spring that must carry the velocity of a release, or orchestrated layout animation. It needs a sentence in `DESIGN.md` or the brief that says which rung failed and why.

## Properties

- Animate `opacity`, `scale`, `translate` and `rotate`, and name them in `transition-property` (`transition-opacity`, `transition-transform`, `transition-colors`, or an explicit list). Never write `transition-all`, or a `transition` shorthand that names no property.
- Three exceptions are allowed: the height of a disclosure or tab panel driven by RAC's variable, a `clip-path` reveal, and a `filter: blur()` of at most 4 pixels that hides a crossfade.
- An entrance starts between 0.95 and 0.97 of full scale together with zero opacity. It never starts below 0.9, and never from zero.
- An anchored overlay sets `transform-origin: var(--trigger-anchor-point)`, so that it grows from its trigger. A dialog stays centered.
- Movement by an element's own size is a percentage translate.
- Hover never moves the element under the pointer. Move a child, or change a color or a shadow.
- Add `will-change` only after you have measured a dropped frame, on the one element that needs it.

## Reduced motion

The requirement belongs to `design-a11y`. The mechanism belongs to the component package. This is how to write motion that meets it.

Open the `base.css` that the project's global stylesheet imports before you write or report anything about reduced motion. When it carries the managed reduced-motion block, a CSS transition or a `tw-animate-css` utility needs no gate of its own, and the stock components pass as they are.

A gate is required in three cases:

- a keyframe animation written by hand;
- motion driven by script: the Web Animations API, a gesture, an animation library;
- any movement in a project whose stylesheet lacks that block.

The gate puts movement, scale, blur and parallax where they apply only when the person has not asked for less motion (`motion-safe:`):

```css
@media (prefers-reduced-motion: no-preference) {
  /* scale, translate, blur and parallax go here */
}
```

- Script reads the same preference with `matchMedia`. A library's own reduced-motion setting must be on, because no stylesheet reaches it.
- Opacity and color changes stay outside the gate and keep their duration. Progress indicators keep running.
- Forcing every duration to near zero is not the mechanism. Report it when you find it.

## Never ship

| Never | Instead |
| --- | --- |
| A transition on all properties, or with none named | Name the properties |
| An entrance from a scale of zero | 0.95 to 0.97 with zero opacity |
| `ease-in` or `linear` on interface state | The ease-out token |
| A bare duration or `cubic-bezier` in a component | A token |
| A keyframe on something that can be toggled again before it ends and exits more slowly than the fast step | A transition |
| Animation on a keyboard action, or on something used a hundred times a day | None |
| Waiting for an animation to end before changing state or accepting input | Change state on the event; motion follows |
| A transition on `width`, `height`, `top`, `left`, `margin` or `padding` | Transform and opacity, or RAC's size variables |
| Hand-written keyframes or script that moves with no gate, or any ungated movement where the stylesheet lacks the managed block | Gate the movement |
| A rule that forces every duration to near zero | The managed block, or a gate on each rule |
| Hover motion on a plain element with no pointer gate | `@media (hover: hover) and (pointer: fine)`. Tailwind's `hover:` already checks the first half, and `data-hovered` never fires on touch |
| An exit animation on a child of the overlay only | Put it on the element that receives `data-exiting` |
| Hand-written logic that makes neighboring tooltips instant | RAC's warm-up already does it |
| Overshoot on an operate or read surface, `animate-bounce` included | None |
| A loop on an element that is always visible | Run once, or stay still |
| An overlay that still catches clicks while it exits | `pointer-events: none` under `data-exiting` |
| A stagger on an operate list, on more than five steps, or the same fade-up on every section | The budgets in [CHOREOGRAPHY.md](CHOREOGRAPHY.md) |
| A spinner for work that usually ends within 300 milliseconds | Nothing until 300 milliseconds have passed |
| An animation library installed for a fade | CSS |

## Before you finish

| Search for | Then check |
| --- | --- |
| `transition-all`, `transition:` | A list of properties is named. |
| `scale-0`, `scale(0)` | The entrance starts from 0.95 to 0.97. |
| `transition-[height`, `transition-[width`, `transition: height` | A transform or a RAC size variable drives it. |
| `prefers-reduced-motion` | You read `base.css` and know whether transitions need a gate at all. |
| `@keyframes`, `.animate(` | It has a gate of its own. |
| `from "motion`, `from "framer-motion` | A recorded sentence says which rung failed. |
