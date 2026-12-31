# Learn: turn a correction into a rule

## 1. Find the signals

Read the session for these. Only the user's taste counts; your own preferences are not signals.

- The user corrected a design choice in words.
- The user edited what you produced.
- The user nudged the same thing more than once.
- The user reverted a change.
- The user confirmed a choice that was not obvious.

## 2. Write a candidate for each

State the rule at the level of a class of cases.

| Too narrow | Right | Too broad |
| --- | --- | --- |
| The cancel button in the invite dialog is quiet | Cancel actions use the quiet button variant | All buttons are quiet |

Record the reason in the user's words. When the user gave none, ask once. When there is still none, record that no reason was given. Never invent one.

## 3. Choose where it belongs

Prefer a check to a sentence. Take the first that fits:

1. **True of any project on this stack**, and not of this product in particular. It is not a project rule. Print an upstream proposal addressed to `mori://shinzui/agent-seihou`, with the shared skill it belongs in, the rule, the reason and the evidence. Write it into this project only if the user wants it there in the meantime.
2. **The linter can express it**: a component that must not be restyled, a class that must not appear. Propose an edit to `design-system.lint.json`. In a consumer whose policy comes from the design system, propose it to the system instead.
3. **The linter cannot express it.** It becomes a named rule in `DESIGN.md`, followed by an HTML comment with the user's words and the date:

   ```markdown
   **Quiet cancel.** A cancel action uses the quiet button variant, so that it never reads as the recommended path.
   <!-- "Cancel is always the quiet variant" (user, 2026-01-31) -->
   ```

An existing rule that covers the case is corrected or widened. Do not add a second one beside it.

## 4. Propose, and stop

List the candidates, each with its reason and its place. Write nothing until the user says which to write. Then write only those.

When `DESIGN.md` does not exist, the first rule may create it. It then holds an overview of one sentence, the rule, and Where it lives with the paths you found. Suggest document mode for the rest.

## Prune on request

Remove a rule that a lint contract now enforces, or that a shared skill now states. Show the list first, with what replaces each one.

## Before you finish

| Search for | Then check |
| --- | --- |
| `<!--` | Every new rule is followed by the user's words and the date, or by the words that no reason was given. |
| `git diff DESIGN.md` | Only the rules the user chose were added. |
| `mori://shinzui/agent-seihou` | The proposal is in the reply, and not in the project. |
