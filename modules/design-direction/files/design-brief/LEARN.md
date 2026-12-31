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

1. **A shared skill already states it.** Write nothing. Name the file that states it. When it was broken anyway, say so as an upstream proposal, in the form below, to make it harder to miss.
2. **True of any project on this stack.** It follows from the platform, from accessibility or from how the stack works, or the user said that it goes for every project. A choice of look or emphasis, such as which variant a button uses, is this project's taste until the user says otherwise: go on to the next step. A rule that is true everywhere is not a project rule. Print an upstream proposal addressed to `mori://shinzui/agent-seihou`, with the shared skill it belongs in, the rule, the reason and the evidence. Write it into this project only if the user wants it there in the meantime.
3. **The linter can express it**: a component that must not be restyled, a class that must not appear. Propose an edit to `design-system.lint.json`. In a consumer whose policy comes from the design system, propose it to the system instead.
4. **The linter cannot express it.** It becomes a named rule in `DESIGN.md`, followed by an HTML comment with the user's words and the date:

   ```markdown
   **Quiet cancel.** A cancel action uses the quiet button variant, so that it never reads as the recommended path.
   <!-- "Cancel is always the quiet variant" (user, 2026-01-31) -->
   ```

A rule kept only in your own memory reaches no one else who works on the project. It does not replace any of these places.

An existing rule that covers the case is corrected or widened. Do not add a second one beside it.

## 4. Propose, and stop

List the candidates, each with its reason and its place, and end the reply there. "Remember this" starts this mode; it does not approve the wording or the place, even when you discussed a rule earlier in the session. Write nothing until the user has seen the list and says which to write. Then write only those.

When `DESIGN.md` does not exist, the first rule may create it. It then holds an overview of one sentence, the rule, and Where it lives with the paths you found. Suggest document mode for the rest.

## Prune on request

Remove a rule that a lint contract now enforces, or that a shared skill now states. Show the list first, with what replaces each one.

## Before you finish

| Search for | Then check |
| --- | --- |
| `<!--` | Every new rule is followed by the user's words and the date, or by the words that no reason was given. |
| `git diff DESIGN.md` | Only the rules the user chose were added. |
| `mori://shinzui/agent-seihou` | The proposal is in the reply, and not in the project. |
