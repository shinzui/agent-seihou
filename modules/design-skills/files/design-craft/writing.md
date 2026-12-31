# Interface text

The voice is the product's own, from `PRODUCT.md`. The rules here hold in any voice.

## Words

- Before writing, list the noun this product uses for each thing and the verb for each action, and keep to them. A synonym is a finding only when one thing has two names.
- Address the person as "you". Avoid "we" in errors. Never mix "my" and "your".
- Use sentence case, with one policy per kind of element.
- Put the distinguishing word first, so that truncation spares it.
- Drop "successfully" and routine "please".

## Tone follows the stakes

Be warm for success, onboarding and empty states, neutral for routine actions, calm and plain for errors, and serious for data loss.

## Controls

- A button is a verb and its object: "Save changes", "Invite member".
- A link names its destination. "Click here" names nothing.
- An icon-only control is named for what it does, not what it shows: "Delete report", not "Trash".
- A toggle's label describes its on state.
- A placeholder is an example of a value, never a label.

## Errors

An error says what happened, why when that is known, and how to fix it. Put it beside the field, without blame, without "oops" and without an exclamation mark.

- Weak: "Invalid input."
- Better: "Enter a date after 1 March 2026."

## Destructive actions

Prefer undo when the action is reversible and frequent. Otherwise use a dialog:

- The title names the action and the object: "Delete the project Atlas?"
- The body says what is lost, with counts: "This removes 14 reports and cannot be undone."
- The buttons are verb and object: "Delete project" and "Keep project". Never "OK", "Yes", "No" or "Submit".
- Deleting an account or a workspace asks for its name to be typed.

## Empty states and progress

- An empty state says what the place is and how to fill it, and offers one action.
- Progress text resolves: "Saving changes…" becomes "Changes saved".

## Strings that translate

- A message with a variable is one complete translatable string with plural forms. Never join fragments in code.
- Format numbers, dates and lists with `Intl`.

## On a persuade surface

- A claim comes with its proof beside it.
- A heading says something specific. If a competitor could use it unchanged, rewrite it.
- Each section has one call to action.

## Before you finish

| Search for | Then check |
| --- | --- |
| `"OK"`, `"Yes"`, `"No"` | A verb and its object replace it. |
| `Submit` | The label names what is submitted. |
| `Are you sure` | The title names the action and the object. |
| `Click here`, `Learn more` | The link names its destination. |
| `successfully` | It is dropped. |
| `Oops`, `Something went wrong` | The message says what happened and how to recover. |
| `placeholder=` | It holds an example, and the field has a visible label. |
| `Lorem`, `Acme` | Real content replaces it. |
| `+ " "`, `? "s"` | One string with plural forms replaces the fragments. |
| `toLocaleString`, `.join(", ")` | `Intl` formats it with the page's locale. |
