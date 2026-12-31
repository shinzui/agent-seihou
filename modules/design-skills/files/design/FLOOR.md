# The floor

Read this immediately before an interface edit. The first list is what must be true afterwards. The second is what to refuse.

## True after the edit

- Every color, radius, shadow, font, duration and easing comes from a token: no color literal, no arbitrary value except a layout size, no inline style for a static value.
- Components come from the component package, and application code does not import `react-aria-components`.
- Every interactive element has its default, hover, focus, pressed and disabled states.
- Every region that depends on data has its loading, empty and error states.
- Text meets 4.5:1 against the background it actually sits on, large text and the boundaries of controls meet 3:1, and both color schemes were checked.
- Every focusable element shows a visible focus indicator.
- Every pointer target is at least 24 by 24 CSS pixels.
- Every control has an accessible name.
- The layout holds at 320 CSS pixels wide and at 200% zoom with no horizontal scrolling, and text can grow without being clipped.
- Body text is at least 16 pixels, and so is a text input on a touch device.
- Movement has a purpose, respects the reduced-motion preference, and never uses `transition: all`.
- A control's label names its action, and an error says what happened and how to recover.
- Nothing conveys meaning by color alone.

## Refuse, unless the brief or `DESIGN.md` asks for it by name

- A grid of identical cards that each hold an icon, a heading and a line of text.
- A card inside a card.
- Gradient-filled text.
- Blur or glass used as decoration.
- A glow: a colored shadow with no offset.
- A colored bar down one side of a rounded box.
- A small label above every heading, and numbered section labels.
- Emoji or Unicode symbols used as icons.
- A modal for something that fits in the page.
- A confirmation dialog where undo is possible.
- A spinner in the middle of content where a stable layout or a skeleton fits.
- Bouncing or elastic easing.
- An entrance animation on every element, or a reveal on every scrolled section.
- A placeholder used as a label.
- A submit button disabled as a way to validate.
- An affordance that appears only on hover.
- Invented content: filler text, made-up metrics, charts that stand for nothing.
- A new typeface or a new color that nobody asked for.

These lists hold mechanics, not direction. Passing them does not make a design good; the direction comes from the brief and `DESIGN.md`.
