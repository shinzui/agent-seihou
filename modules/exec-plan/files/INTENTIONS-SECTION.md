

## Intention Tracking

Before asking any intention-related question, perform this mandatory preflight:

- In **create** mode, no target plan exists yet, so use the `AskUserQuestion` tool to ask the user if they want to associate this work with an intention.
- In **implement** mode, read the target ExecPlan's YAML frontmatter before doing anything else. If it contains a non-empty `intention` field, that value is authoritative: use it as the active Intention ID for the session. **Do not call `AskUserQuestion`, do not ask the user to confirm or replace it, and do not offer the Skip option.**
- If the ExecPlan has no non-empty `intention` field but has a `master_plan` field, read the referenced MasterPlan's YAML frontmatter. If the MasterPlan contains a non-empty `intention` field, inherit it, add it to the ExecPlan frontmatter, and **do not prompt**.
- Ask only when neither the ExecPlan nor its referenced MasterPlan provides a non-empty Intention ID.

When prompting, provide two options:

- **Yes** — "I have an Intention ID to associate with this work"
- **Skip** — "Proceed without linking an intention"

If the user selects "Yes", they will provide the Intention ID via the "Other" free-text input or as a follow-up.

If the user provides an Intention ID, store it for the duration of the session and:

1. **Pass it to the init script.** When creating a new ExecPlan, pass `--intention <IntentionId>` to `init-plan.ts`. The script writes it into the plan's YAML frontmatter (`intention: <IntentionId>`); do not add a body line for it. When implementing an existing plan whose frontmatter does not yet have an `intention` field, add it directly to the frontmatter block (do not introduce a body line).

2. **Include an `Intention:` git trailer on every commit:**

    ```text
    Intention: <IntentionId>
    ```

When both an ExecPlan and an Intention are active, commits must include both trailers:

```text
Implement health-check endpoint

Add GET /health route that returns 200 OK with uptime info.

ExecPlan: docs/plans/3-add-health-check.md
Intention: INTENT-42
```

Existing plan frontmatter takes precedence over the general instruction to ask at the start of create or implement work. Ask at most once per session and only after the mandatory preflight proves that no active plan provides an Intention ID. Do not ask again on subsequent commits within the same session. If the user skips or declines, proceed without the trailer.
{{#if Eq intentions.rei true}}

### Completing the Intention at Close-out

Rei, not the plan, is where the user sees what is finished. When a session completes an ExecPlan, complete its intention in Rei as part of the close-out, dated to the work rather than to the moment Rei hears about it. The plan's completion is the decision; do not ask before completing.

Close out after step 10 of Mode: implement, or whenever a session marks a plan complete: every Progress milestone is checked, Outcomes & Retrospective is written, the ADR distillation pass is done, and the commit that records the completed plan has been made.

First run `command -v rei`. If it finds nothing, this machine does not have Rei: skip the rest of this section, note in the summary that the intention was not completed in Rei, and treat the ExecPlan as complete. Never install `rei` or ask the user to. Otherwise:

1. **Read the Intention ID** from the plan's frontmatter `intention` field. With no ID, there is nothing to complete.

2. **Leave a shared intention open.** Skip completion, and say why in the summary, when either holds:
    - The plan has a `master_plan` and its intention equals the MasterPlan's `intention` (the inherited case). The MasterPlan's close-out completes it.
    - Another ExecPlan carries the same intention and still has an unchecked Progress item:

        ```bash
        grep -lE "^intention: \"?<IntentionId>\"?$" docs/plans/*.md | xargs grep -l '^- \[ \]'
        ```

3. **Check the intention's state.** Run `rei intention show <IntentionId> --json`. When `.intention.status` is `completed` or `abandoned`, report that and stop. When `.children` lists any child with status `active`, Rei refuses the completion: name those children in the summary and stop; do not complete, defer or abandon them.

4. **Date the completion** to the author date of the commit that records the completed plan, verbatim with its offset:

    ```bash
    AT=$(git log -1 --format=%aI -- <plan-path>)
    rei intention complete <IntentionId> --at "$AT" --json
    ```

    Do not pass `--actor`. Do not use the current time or a date-only form.

5. **Read the completion back.** The exit status is not the success signal:

    ```bash
    rei intention show <IntentionId> --json | jq -r '"\(.intention.status) \(.intention.completedAt)"'
    ```

    It passes when the status is `completed` and `completedAt` is the same instant as `$AT` in UTC, to the second (Rei drops fractional seconds).

6. **Report the result** in the session summary: completed at `$AT`, skipped with the reason, or failed with Rei's error. When the call fails, the plan is still complete: do not undo or block the close-out, and give the user the exact `rei intention complete` command to run.

This changes nothing in the repository, so it needs no commit.
{{/if}}
