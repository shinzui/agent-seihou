


## Intention Tracking

An Intention ID links an initiative, its plans, and their commits to the intention the work serves. Look for the ID before asking for it, because a plan that already carries one has answered the question:

- In **create** mode, no target plan exists yet, so ask the user once whether they want to associate this initiative with an intention. Use the `AskUserQuestion` tool when the harness provides it.
- In **implement** mode, read the target MasterPlan's YAML frontmatter before doing anything else. If it contains a non-empty `intention` field, that value is authoritative: use it as the active Intention ID for the session. Do not ask the user to confirm or replace it, and do not offer the Skip option.
- Every child ExecPlan implemented under that MasterPlan inherits the active Intention ID. If a child lacks the `intention` field, add the inherited ID to its YAML frontmatter. A child that already carries its own `intention` keeps it, and commits for that child use the child's ID. Do not ask again when selecting or switching child plans.
- Ask only when the target MasterPlan has no non-empty Intention ID. Ask before the work starts, not in the middle of it, and proceed without an intention when no one is there to answer.

When you ask, provide two options:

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

Existing plan frontmatter takes precedence over asking at the start of create or implement work. Ask at most once per session, and only after the checks above show that the active MasterPlan provides no Intention ID. Do not ask again on later operations or child ExecPlans in the same session. If the user skips or declines, proceed without the trailer.
{{#if Eq intentions.rei true}}

### Completing Intentions at Close-out

Rei, not the plan, is where the user sees what is finished. When the MasterPlan is complete, complete its intention in Rei, dated to the work. The plan's completion is the decision; do not ask before completing. Child ExecPlans that inherited the MasterPlan's intention leave it open at their own close-out, so this is the step that closes it.

Do this in the initiative's close-out in Mode: implement, after the commit that records the completed MasterPlan and before the report to the user: every child plan and integration gate is complete, Outcomes & Retrospective is written, the ADR distillation pass is done, and that commit has been made. Where a step below says to skip the rest, skip the rest of this section only and keep the result for your final report.

First run `command -v rei`. If it finds nothing, this machine does not have Rei: skip the rest of this section, note for the final report that the intention was not completed in Rei, and treat the MasterPlan as complete. Never install `rei` or ask the user to. Otherwise:

1. **Catch up child intentions first.** For each child ExecPlan whose frontmatter `intention` differs from the MasterPlan's, its own close-out should already have completed it. Check each with `rei intention show <ChildIntentionId> --json`; when one is still `active` or `future`, complete it at that child's completion date, `git log -1 --format=%aI -- <child-plan-path>`, following the steps below.

2. **Check the MasterPlan's intention.** Run `rei intention show <IntentionId> --json`. When `.intention.status` is `completed` or `abandoned`, note that and skip the rest of this section. When `.children` lists any child with status `active`, Rei refuses the completion: note those children by name and skip the rest of this section; do not complete, defer or abandon intentions that no child plan of this MasterPlan accounts for.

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

5. **Include the result for each intention in your final report**: completed at its date, skipped with the reason, or failed with Rei's error. When a call fails or a read-back does not match, the MasterPlan is still complete: do not undo or block the close-out, and put the exact `rei intention complete` commands for the user to run in that report.

This changes nothing in the repository, so it needs no commit.
{{/if}}
