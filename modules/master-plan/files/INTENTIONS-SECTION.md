


## Intention Tracking

Before asking any intention-related question, perform this mandatory preflight:

- In **create** mode, no target plan exists yet, so use the `AskUserQuestion` tool to ask the user if they want to associate this initiative with an intention.
- In **implement** mode, read the target MasterPlan's YAML frontmatter before doing anything else. If it contains a non-empty `intention` field, that value is authoritative: use it as the active Intention ID for the session. **Do not call `AskUserQuestion`, do not ask the user to confirm or replace it, and do not offer the Skip option.**
- Every child ExecPlan implemented under that MasterPlan inherits the active Intention ID. If a child lacks the `intention` field, add the inherited ID to its YAML frontmatter; **do not prompt again when selecting or switching child plans.**
- Ask only when the target MasterPlan has no non-empty Intention ID.

When prompting, provide two options:

- **Yes** — "I have an Intention ID to associate with this initiative"
- **Skip** — "Proceed without linking an intention"

If the user provides an Intention ID, store it for the duration of the session and:

1. **Pass it to the init scripts.** When creating a new MasterPlan, pass `--intention <IntentionId>` to `init-masterplan.ts`; when creating each child ExecPlan in the same session, pass the same `--intention <IntentionId>` to `init-plan.ts`. Both scripts write it into the plan's YAML frontmatter (`intention: <IntentionId>`); do not add a body line for it. When working with an existing plan whose frontmatter does not yet have an `intention` field, add it directly to the frontmatter block.

2. **Include an `Intention:` git trailer on every commit** alongside the other trailers:

    ```text
    Implement consumer group rebalance handling

    Add consumer group module with cooperative rebalance protocol.

    MasterPlan: docs/masterplans/1-kafka-consumer-pipeline.md
    ExecPlan: docs/plans/3-add-consumer-group.md
    Intention: INTENT-42
    ```

Existing plan frontmatter takes precedence over the general instruction to ask at the start of create or implement work. Ask at most once per session and only after the mandatory preflight proves that the active MasterPlan provides no Intention ID. Do not ask again on subsequent operations or child ExecPlans within the same session. If the user skips or declines, proceed without the trailer.
{{#if Eq intentions.rei true}}

### Completing Intentions at Close-out

Rei, not the plan, is where the user sees what is finished. When the MasterPlan is complete, complete its intention in Rei, dated to the work. The plan's completion is the decision; do not ask before completing. Child ExecPlans that inherited the MasterPlan's intention leave it open at their own close-out, so this is the step that closes it.

Close out after step 7 of Mode: implement, once every child plan and integration gate is complete, Outcomes & Retrospective is written, the ADR distillation pass is done, and the commit that records the completed MasterPlan has been made.

First run `command -v rei`. If it finds nothing, this machine does not have Rei: skip the rest of this section, note in the summary that the intention was not completed in Rei, and treat the MasterPlan as complete. Never install `rei` or ask the user to. Otherwise:

1. **Catch up child intentions first.** For each child ExecPlan whose frontmatter `intention` differs from the MasterPlan's, its own close-out should already have completed it. Check each with `rei intention show <ChildIntentionId> --json`; when one is still `active` or `future`, complete it at that child's completion date, `git log -1 --format=%aI -- <child-plan-path>`, following the steps below.

2. **Check the MasterPlan's intention.** Run `rei intention show <IntentionId> --json`. When `.intention.status` is `completed` or `abandoned`, report that and stop. When `.children` lists any child with status `active`, Rei refuses the completion: name those children in the summary and stop; do not complete, defer or abandon intentions that no child plan of this MasterPlan accounts for.

3. **Date the completion** to the author date of the commit that records the completed MasterPlan, verbatim with its offset:

    ```bash
    AT=$(git log -1 --format=%aI -- <masterplan-path>)
    rei intention complete <IntentionId> --at "$AT" --json
    ```

    Do not pass `--actor`. Do not use the current time or a date-only form.

4. **Read each completion back.** The exit status is not the success signal:

    ```bash
    rei intention show <IntentionId> --json | jq -r '"\(.intention.status) \(.intention.completedAt)"'
    ```

    It passes when the status is `completed` and `completedAt` is the same instant as `$AT` in UTC, to the second (Rei drops fractional seconds).

5. **Report the result** for each intention in the session summary: completed at its date, skipped with the reason, or failed with Rei's error. When a call fails, the MasterPlan is still complete: do not undo or block the close-out, and give the user the exact `rei intention complete` commands to run.

This changes nothing in the repository, so it needs no commit.
{{/if}}
