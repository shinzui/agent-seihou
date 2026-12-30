

## Intention Tracking

An Intention ID links a plan and its commits to the intention the work serves. Look for the ID before asking for it, because a plan that already carries one has answered the question:

- In **create** mode, no target plan exists yet, so ask the user once whether they want to associate this work with an intention. Use the `AskUserQuestion` tool when the harness provides it.
- In **implement** mode, read the target ExecPlan's YAML frontmatter before doing anything else. If it contains a non-empty `intention` field, that value is authoritative: use it as the active Intention ID for the session. Do not ask the user to confirm or replace it, and do not offer the Skip option.
- If the ExecPlan has no non-empty `intention` field but has a `master_plan` field, read the referenced MasterPlan's YAML frontmatter. If the MasterPlan contains a non-empty `intention` field, inherit it and add it to the ExecPlan frontmatter, again without asking.
- Ask only when neither the ExecPlan nor its referenced MasterPlan provides a non-empty Intention ID. Ask before the work starts, not in the middle of it, and proceed without an intention when no one is there to answer.

When you ask, provide two options:

- **Yes** — "I have an Intention ID to associate with this work"
- **Skip** — "Proceed without linking an intention"

If the user selects "Yes", they will provide the Intention ID via the "Other" free-text input or as a follow-up.

If the user provides an Intention ID, store it for the duration of the session and:

1. **Pass it to the init script.** When creating a new ExecPlan, pass `--intention <IntentionId>` to `init-plan.ts`. The script writes it into the plan's YAML frontmatter (`intention: <IntentionId>`); do not add a body line for it. When implementing an existing plan whose frontmatter does not yet have an `intention` field, add it directly to the frontmatter block (do not introduce a body line).

2. **Include an `Intention:` git trailer on every commit:**

    ```text
    Intention: <IntentionId>
    ```

When both an ExecPlan and an Intention are active, commits include both trailers:

```text
Implement health-check endpoint

Add GET /health route that returns 200 OK with uptime info.

ExecPlan: docs/plans/3-add-health-check.md
Intention: INTENT-42
```

Existing plan frontmatter takes precedence over asking at the start of create or implement work. Ask at most once per session, and only after the checks above show that no active plan provides an Intention ID. Do not ask again on later commits or milestones in the same session. If the user skips or declines, proceed without the trailer.
{{#if Eq intentions.rei true}}

### Completing the Intention at Close-out

Rei, not the plan, is where the user sees what is finished. When a session completes an ExecPlan, complete its intention in Rei as part of the close-out, dated to the work rather than to the moment Rei hears about it. The plan's completion is the decision; do not ask before completing.

Do this in the close-out of Mode: implement, after the commit that records the completed plan and before the report to the user, or whenever a session marks a plan complete: every Progress milestone is checked, Outcomes & Retrospective is written, the ADR distillation pass is done, and that commit has been made.

No outcome of this section ends the session. Where a step below says to skip the rest, skip the rest of this section only, keep the result for your final report, and carry on with any remaining work, such as the next child plan of a MasterPlan.

First run `command -v rei`. If it finds nothing, this machine does not have Rei: skip the rest of this section, note for the final report that the intention was not completed in Rei, and treat the ExecPlan as complete. Never install `rei` or ask the user to. Otherwise:

1. **Read the Intention ID** from the plan's frontmatter `intention` field. With no ID, there is nothing to complete.

2. **Leave a shared intention open.** Skip the rest of this section, and say why in the final report, when either holds:
    - The plan has a `master_plan` and its intention equals the MasterPlan's `intention` (the inherited case). The MasterPlan's close-out completes it.
    - Another ExecPlan carries the same intention and still has an unchecked Progress item:

        ```bash
        grep -lE "^intention: \"?<IntentionId>\"?$" docs/plans/*.md | xargs grep -l '^- \[ \]'
        ```

3. **Check the intention's state.** Run `rei intention show <IntentionId> --json`. When `.intention.status` is `completed` or `abandoned`, note that and skip the rest of this section. When `.children` lists any child with status `active`, Rei refuses the completion: note those children by name and skip the rest of this section; do not complete, defer or abandon them.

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

6. **Include the result in your final report**: completed at `$AT`, skipped with the reason, or failed with Rei's error. When the call fails or the read-back does not match, the plan is still complete: do not undo or block the close-out, and put the exact `rei intention complete` command for the user to run in that report.

This changes nothing in the repository, so it needs no commit.
{{/if}}
