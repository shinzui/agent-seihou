# Choreography: several elements in one moment

## Roles and relationships

Give every element in the moment one role:

- **Lead**: moves first and furthest. There is one.
- **Support**: moves less and for a shorter time.
- **Decoration**: only fades.
- **Static**: most of the screen.

Then give each pair a relationship. **Together** is the default, because order without meaning is only delay. **Overlap** is a stagger. **Sequence** is for the rare case where overlap would look broken. **Carry** means that a parent moves and its children ride along with no motion of their own.

## Rules

- One entrance per container.
- No stagger on anything frequent or started from the keyboard, and none on an operate list.
- A stagger step is 40 milliseconds with at most 200 in total on operate and read surfaces, and 80 with at most 400 on persuade surfaces. Items after the fifth share the fifth's delay.
- Everything exits together, in a shorter and simpler way than it entered. Never stagger an exit in reverse.
- An element that leaves stops taking up space at once, so that its siblings close the gap while it fades.
- Parts of one component share a duration family. A sheet does not open on one step and resize on an unrelated one.
- Direction carries meaning. Moving forward brings content in from the inline-end side, and moving back reverses it. Use logical directions, so that it mirrors in a right-to-left layout.
- An element leaves in the direction it came from.
- An attention loop waits at least two and a half seconds, repeats no more often than every six, and stops after the first interaction.
- Under reduced motion the choreography collapses to a single fade. It does not merely run faster.

A stagger is a delay read from one custom property per item:

```css
.reveal > * {
  transition-delay: calc(min(var(--index), 4) * 40ms);
}
```

Set `--index` where the list is rendered, or use `sibling-index()` where [MODERN-CSS.md](../design/MODERN-CSS.md) allows it, with no stagger as the fallback. The delay literal is a token when the project has one.

## Three techniques

**A view transition** suits a route or view change and a shared element. Give the shared element one `view-transition-name`, unique on the page. Starting a new transition while another runs makes the first skip to its end, so never attach one to a rapid toggle.

**A reveal** on a persuade surface fires once. The content is visible by default. A small observer marks the elements that start below the fold as pending, and then as shown, and a CSS transition does the motion. A script that fails hides nothing.

```css
.section {
  transition-property: opacity, translate;
  transition-duration: var(--<prefix>-duration-slow);
  transition-timing-function: var(--<prefix>-ease-out);
}
.section[data-reveal="pending"] {
  opacity: 0;
}
@media (prefers-reduced-motion: no-preference) {
  .section[data-reveal="pending"] {
    translate: 0 12px;
  }
}
```

**A scroll-driven animation** is for an effect that should track scroll position, such as a reading progress bar. It reverses when the person scrolls back, so do not use it for a one-time reveal.

## The fiftieth time

Imagine the fiftieth use in one day. Cut whatever that person would want to skip.

## Before you finish

| Search for | Then check |
| --- | --- |
| `delay-`, `transition-delay`, `animation-delay` | The stagger is inside its budget, and not on an operate list. |
| `startViewTransition` | It is not attached to a rapid toggle. |
| `animation-timeline` | The effect should reverse with scroll. |
| `IntersectionObserver` | The content is visible by default, and the reveal fires once. |
| `sibling-index(` | The tier and the fallback come from `MODERN-CSS.md`. |
