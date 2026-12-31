# Forms

Build a field from the component package's field components, which wrap RAC's `Label`, `Text` with `slot="description"`, and `FieldError`. Defer to RAC for the wiring between them; do not write `htmlFor`, `aria-describedby` or `aria-invalid` for such a field.

## Labels and hints

- Every input has a visible label (3.3.2). A placeholder is not one: it disappears as soon as a person types.
- Mark a required field in text, not by color. When most fields are required, mark the optional ones instead.
- State a format or a limit before the person types, in the description.
- A disabled control cannot show a tooltip, so write the reason it is disabled nearby.

## Helping entry

- A field about the person carries an `autocomplete` token, such as `email` or `street-address` (1.3.5).
- Set `type`, `inputMode` and `enterKeyHint` for the on-screen keyboard.
- Never block paste. Password managers depend on it (3.3.8).
- Do not ask again for information already entered in the same process (3.3.7).

## Validation and errors

- Keep RAC's default timing: an error appears after a value is committed and on submit, not on every keystroke.
- Do not validate by disabling the submit button. The person cannot find out what is missing.
- An error is text beside its field (3.3.1), and it suggests the fix when one is known (3.3.3).
- Style it on `data-invalid`, with more than a color.
- Pass server errors through the form's `validationErrors`, keyed by field name.
- On a failed submit, focus moves to the first invalid field. Defer to RAC's native validation for that.

## Submitting

- A pending submit keeps its label and its focus, and uses `isPending`.
- A submission with a legal or financial effect can be reviewed, corrected or reversed (3.3.4).
- Keep what the person typed when a submission fails.

## Before you finish

| Search for | Then check |
| --- | --- |
| `placeholder=` | A visible label exists as well. |
| `<input` | A field component from the package replaces it. |
| `autoComplete` | The token is right, and `off` has a reason. |
| `onPaste` | It does not prevent the paste. |
| `isDisabled={!`, `disabled={!` | It is not a submit button waiting for valid input. |
| `isDisabled={isPending`, `disabled={is` | `isPending` replaces it. |
| `aria-invalid`, `aria-describedby` | RAC does not already set it on this field. |
| `*</` | The word "required" is available, not only an asterisk. |
| `type="number"` | The value is a quantity, not a code or a card number. |
