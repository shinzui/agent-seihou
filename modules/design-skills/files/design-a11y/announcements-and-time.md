# Announcements, time and structure

## Telling a person that something changed

Take the first step that fits:

1. Move focus. That is itself an announcement, and it fits a new page, a dialog or a step.
2. Link text that belongs to one control with `aria-describedby`. RAC's field parts already do this.
3. Put a non-urgent update in a region with `role="status"` (4.1.3), such as "12 results".
4. Put an urgent one in a region with `role="alert"`, such as a lost connection.

Render the live region empty first, and set its text afterwards. A region that arrives with its text is often not read. Announce the result of an action, not each step of its progress.

## Toasts

- Never move focus to a toast.
- A toast that carries an action or an error stays until it is dismissed.
- Any other toast stays at least five seconds, and pauses on hover and focus.
- Whatever a toast says is also visible somewhere else, unless missing it costs nothing.

## Time and movement

- A time limit can be turned off or extended, with a warning before it ends (2.2.1).
- Content that moves, blinks or updates for more than five seconds can be paused (2.2.2).
- Nothing flashes more than three times a second (2.3.1).

## Structure and names

- The page has a title that names the page before the product (2.4.2), and a language (3.1.1).
- Headings descend without skipping a level, and landmarks mark the regions (1.3.1). A heading is chosen for its level, never for its size.
- An image has a text alternative that serves its purpose, and an empty one when it is decorative (1.1.1).
- An icon-only control has a name (4.1.2). A decorative icon beside text is hidden.
- Where a control shows text, its accessible name contains that text (2.5.3).
- A link's purpose is clear from its text (2.4.4).

## Before you finish

| Search for | Then check |
| --- | --- |
| `aria-live`, `role="alert"` | The region exists before its text, and the urgency is right. |
| `toast(` | An error or an action stays until dismissed. |
| `setTimeout` | It does not take something away before a person can read it. |
| `alt=` | The text serves the image's purpose, or is empty for decoration. |
| `aria-label` | The name contains the visible text, and is not on an element without a role. |
| `<h1`, `<h2`, `<h3` | Levels descend without a gap. |
| `<title`, `head:` | The page has its own title. |
| `<Icon`, `Icon />` | It is decorative and hidden, or its control has a name. |
| `autoPlay`, `infinite` | The movement can be paused, or stops within five seconds. |
