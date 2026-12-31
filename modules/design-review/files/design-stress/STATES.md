# The state matrix

List only the states the code can reach. A state that no prop, attribute or branch leads to is not missing; it does not exist.

## Four groups

1. **Interaction.** React Aria Components exposes these as data attributes: `data-hovered`, `data-pressed`, `data-focus-visible`, `data-disabled`, `data-selected`, `data-invalid`, `data-pending`, `data-open`. Look for the attributes that the component's classes style, and for the props that set them.
2. **Data.** Loading, empty, one item, many items, partial, and error.
3. **Account or permission.** Read-only, no access, trial ended, not the owner.
4. **Variants behind a flag.** One example for each value the flag can take.

Then look for pairs that meet in real use, such as selected and disabled, invalid and focused, or pending inside a destructive dialog. Do not multiply every state by every other.

## Writing them down

- Each state becomes one named example.
- A loading state holds still, so that it can be looked at. Pass a pending flag or a promise that never settles; do not use a timer.
- An overlay is open in its example.
- Fixtures enter at the data boundary: props for a component, the loader or the query for a route. Do not edit the component to reach a state. If a state cannot be reached from outside, report that.
- Hover, press and focus cannot be held by props. Reach them in the browser, or list them as skipped.

Report a state that the code can reach and the design ignores: an array with no empty branch, a request with no error branch, an action with no pending state.
