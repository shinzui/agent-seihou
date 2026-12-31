# master-plan

> Claude skill for creating and managing master plans (MasterPlans) — coordination
> documents that decompose large initiatives into multiple ExecPlans with dependencies
> and integration points.

**Version:** `0.18.0`

## Overview

Installs a master-plan skill into `agents/skills/{{mp.skill.name}}/` and composes the exec-plan dependency. Each source-generating
module declares its own relative discovery links under `.claude/skills/`,
`.codex/skills/` and `.agents/skills/`, using the same resolved source-name variable.
The default composition exposes both planning skills at all six destinations.
Intention tracking remains optional and preserves the existing planning workflow.

Since `0.9.0` MasterPlans and their child ExecPlans track provenance — which model
authored the document, which models revised it, and which models reviewed it — in YAML
frontmatter, and the skill gains a `review` mode that audits a decomposition and records
its verdict. Entries are written by the exec-plan dependency's `record-provenance.ts`.

Since `0.11.0`, the Exec-Plan Registry owns child-plan status and each child ExecPlan
owns its milestones. MasterPlan Progress summarizes the initiative and any independent
integration gates without copying child checklists. Decomposition follows actual
coordination boundaries instead of a target child-plan count.

Since `0.12.0`, hard dependencies may explicitly name an accepted child milestone.
A MasterPlan can schedule interleaved milestones when integration requires it, while
simple initiatives keep child-by-child execution. Whole-child dependencies and completion
criteria remain binding, and uncertain shared behavior is checked before expanding variants.

Since `0.14.0`, friction met while implementing a child plan is recorded as it occurs in the
repository's friction-log bundle through the exec-plan dependency's `record-friction.ts`,
naming the child plan, and triaged when the child completes. The MasterPlan's Surprises &
Discoveries records friction with the same surface recurring across children, by `FRIC-N`
handle, and its retrospective cites only recurring or initiative-level friction. The shared
contract is the dependency's `FRICTION.md`.

Since `0.17.0`, the skill is written for current long-horizon models. A request to
implement a MasterPlan covers the whole initiative, so the skill carries it through every
child ExecPlan in dependency order, every integration gate, and the close-out in one run.
Completing a child plan is a registry update, not a stopping point, and a blocked child
does not block other ready work. Splitting, merging, or reordering children proceeds
without a pause when every acceptance obligation survives. The skill pauses only when the
work needs the user: the reasons the exec-plan skill lists, a change to the initiative's
scope such as dropping a child's work, or no work that can proceed. `MASTERPLAN.md` now
requires a MasterPlan to be executable without supervision, with its cross-plan decisions
settled while planning.

Since `0.18.0`, a child that pauses because evidence contradicts a premise other children
also rest on blocks those children with it; only work that does not depend on the premise
continues. The exec-plan skill's response to a user who questions the cost or direction of
the work applies to the initiative as a whole.

With `discipline.enabled` (off by default), the skill gains a Risk and Budget section for
projects where a wrong design bet or a long experiment is expensive. A MasterPlan names
the assumption its decomposition most depends on, or says it has none. Otherwise proving
it is the first work of the initiative, as the smallest end-to-end slice with a discard
criterion, and every child that rests on the assumption takes a hard dependency on that
proof. When the proof meets its discard criterion the skill pauses with the evidence and a
proposed new decomposition instead of re-planning the children unasked. The exec-plan
dependency's section applies to every child plan, including the `discipline.budget`
(`2 hours` by default) on experiments a plan does not list.

With `intentions.rei` (off by default; `0.15.0` did this for every `intentions.enabled`
project), closing out a MasterPlan completes its intention
in Rei with `rei intention complete --at`, dated to the author date of the commit that
records the completed MasterPlan, after catching up any child plan's own intention that
was left open. Child plans that inherited the MasterPlan's intention leave it for this
step. Each completion is read back, and a failed or unavailable `rei` never blocks the
close-out.

## Checkout links and adoption

Discovery links are manifest-owned checkout declarations. Sources remain in
`agents/skills/` and are generated in the same application; links also work under
`--no-commands`. Real objects at destinations cause safe refusal. The complete
adoption workflow is verified with source revision
`c3cbd9bd202e87d6fd7fc0ede1d997d2c2140e0b` of `mori://shinzui/seihou`.
The supporting runtime changes are not yet available as a versioned Hackage release;
0.11.0.0 is proposed. The older 0.10.1.0 release does not include those changes.

A maintainer of an existing project uses the recorded root application:

```sh
seihou update master-plan
```

Review and accept the ordinary preview. Update fetches the recorded source and
dependencies, reuses saved inputs, prepares older schemas and previews eligible
tracked-link adoption. No prerequisite installation list or manual index edit is
needed. If exec-plan belongs to master-plan, update master-plan as the root.
Commit manifest, baselines, source assets and ignore rules. Teammates receive that
commit and run one command, without producer installation or configuration:

```sh
seihou sync
```

Sync restores only the recorded declarations and does not fetch or upgrade modules.
Repeating it repairs deleted or wrongly targeted links without changing shared state.

## Variables

| Name | Type | Default | Required | Validation | Description |
|------|------|---------|----------|------------|-------------|
| `mp.skill.name` | `text` | `master-plan` | yes | `[a-z][a-z0-9-]*` | Name of the master-plan skill directory |
| `exec-plan.skill.name` | `text` | `exec-plan` | yes | `[a-z][a-z0-9-]*` | Name of the exec-plan skill directory (for cross-references in templates) |
| `intentions.enabled` | `bool` | `false` | no | — | Enable intention tracking — reuses an existing plan Intention ID or prompts when missing, and adds an `Intention:` trailer to commits |
| `intentions.rei` | `bool` | `false` | no | — | Complete the plan's intention in Rei at close-out — needs `intentions.enabled` and the `rei` CLI; leave off when you do not use Rei |
| `discipline.enabled` | `bool` | `false` | no | — | Add the Risk and Budget section — a plan proves its riskiest assumption first, and an unplanned experiment above `discipline.budget` needs approval; for projects where a wrong design bet or a long experiment is expensive |
| `discipline.budget` | `text` | `2 hours` | no | `[1-9][0-9]* (minute\|minutes\|hour\|hours)` | Duration above which an experiment, benchmark, or investigation the plan does not list needs the user's approval; builds and checks that acceptance requires are exempt |

## Prompts

The following values are asked interactively (unless supplied via `--var`):

- **`intentions.enabled`** — Enable intention tracking for commits?
- **`intentions.rei`** — Complete intentions in Rei at plan close-out? (asked when `Eq intentions.enabled true`)
- **`discipline.enabled`** — Add risk and budget discipline? (for projects where a wrong design bet or a long experiment is expensive)
- **`discipline.budget`** — Longest unplanned experiment allowed without approval (asked when `Eq discipline.enabled true`)

## Dependencies

This module pulls in:

- **`agent-gitignore`** — ensures `.claude/`, `.codex/`, `.agents/`, and `CLAUDE.local.md` are
  ignored. Replaces the older transitive `claude-gitignore` dep with a single
  superset that covers all three discovery directories.
- **`exec-plan`**
  - Variable bindings:
    - `skill.name` = `exec-plan`

## Exports

Variables this module exposes to parent modules:

- `mp.skill.name`

## Generated Files

When run, this module writes:

- `agents/skills/{{mp.skill.name}}/SKILL.md` — strategy: `template`
  - The Risk and Budget section is included only when `discipline.enabled` is `true`
- `agents/skills/{{mp.skill.name}}/MASTERPLAN.md` — strategy: `template`
- `agents/skills/{{mp.skill.name}}/init-masterplan.ts` — strategy: `template`
- `agents/skills/{{mp.skill.name}}/SKILL.md` — strategy: `template`
  - Applied when: `Eq intentions.enabled true`
  - The Rei close-out part is included only when `intentions.rei` is `true`
  - Patch mode: `append-section`

`dest` may contain `{{var}}` placeholders; they are resolved at run time. The
`init-masterplan.ts` script is invoked by the skill at MasterPlan creation time
(via Bun) to deterministically pick the next sequential number, slugify the title,
and emit the plan file with YAML frontmatter and the canonical skeleton. Pass
`--model` (and optionally `--harness`) so the frontmatter records the authoring model.
Child ExecPlans are created via the exec-plan skill's own `init-plan.ts`.

This module installs no provenance script of its own: reviews and revisions of a
MasterPlan are recorded with `agents/skills/{{exec-plan.skill.name}}/record-provenance.ts`,
installed by the exec-plan dependency. Friction is likewise recorded with the dependency's
`record-friction.ts` and governed by its `FRICTION.md`.

Since `0.10.0`, the initializer also imports the dependency's `provenance-model.ts`.
Its import is templated using `exec-plan.skill.name`, including custom skill names.
All writers require verified identity, support explicit Codex and Claude Code
session files, and guard `unknown` behind an opt-in flag and a recorded reason.
Follow the dependency's shared `PROVENANCE.md` discovery procedure.

## Migrations

The shell link operations below belong to historical source moves. Current setup
uses its own checkout declarations; these migrations remain intact for
older consumers and do not substitute for applying the new declarations.

Author-declared migrations applied via `seihou migrate master-plan`:

- **`0.1.0` → `0.2.0`** — moves the skill from `claude/skills/` to `agents/skills/`,
  refreshes the `.claude/skills/master-plan` symlink to the new path, and creates a new
  `.agents/skills/master-plan` symlink. After migration the older `claude-skill-link`
  manifest entry is stale; re-running `seihou run master-plan` reconciles the dependency
  tree to the new `link-skill` dep.

  Operations:
  - `move-file claude/skills/master-plan/SKILL.md → agents/skills/master-plan/SKILL.md`
  - `move-file claude/skills/master-plan/MASTERPLAN.md → agents/skills/master-plan/MASTERPLAN.md`
  - `run rm -rf .claude/skills/master-plan claude/skills/master-plan`
  - `run mkdir -p .claude/skills .agents/skills`
  - `run ln -sfn ../../agents/skills/master-plan .claude/skills/master-plan`
  - `run ln -sfn ../../agents/skills/master-plan .agents/skills/master-plan`

No migration is declared for `0.8.0` → `0.9.0`. Plan provenance is additive and
optional: existing MasterPlans keep parsing unchanged with no `provenance` key. Re-run
`seihou run master-plan` to pick up the refreshed `SKILL.md` and `MASTERPLAN.md`, and
`record-provenance.ts` through the exec-plan dependency.

For `0.9.0` → `0.10.0`, re-run `master-plan` together with its `exec-plan` dependency
to install the helper and guide alongside the updated scripts. Existing plans need
no migration. New initializer invocations must supply identity; an unknown model
also requires `--allow-unknown --unknown-reason "<why discovery failed>"`.

No migration is declared for `0.14.0` → `0.15.0`. Intention completion applies to
MasterPlans closed after the update. Re-run `master-plan` together with its `exec-plan`
dependency to install the updated intention sections.

No migration is declared for `0.15.0` → `0.16.0`. `0.15.0` tied the Rei close-out to
`intentions.enabled`, which put `rei` commands in the skill for projects that do not use
Rei. It is now a separate opt-in, `intentions.rei`, and updating removes those
instructions unless it is set. To keep the close-out, re-run with
`seihou run master-plan --var intentions.enabled=true --var intentions.rei=true`.

No migration is declared for `0.16.0` → `0.17.0`. The change is to the skill's
instructions and the MasterPlan skeleton's guidance; existing MasterPlans, child plans,
and scripts keep working unchanged. Update `master-plan` together with its `exec-plan`
dependency, because the MasterPlan skill extends the exec-plan skill's rules for carrying
a plan through.

No migration is declared for `0.17.0` → `0.18.0`. The change is to the skill's
instructions; existing MasterPlans, child plans, and scripts keep working unchanged.
Updating leaves `discipline.enabled` off. To turn it on in a project, re-run with
`seihou run master-plan --var discipline.enabled=true`, adding
`--var "discipline.budget=30 minutes"` to change the budget; the value reaches the
exec-plan dependency in the same run.

## Removal

This module is **not removable** — `seihou remove master-plan` will refuse. File
additions made by this module will have to be reverted manually.

## Usage

Apply the module:

```bash
seihou run master-plan
```

With variable overrides:

```bash
seihou run master-plan --var mp.skill.name=my-master-plan
```

Preview without writing files:

```bash
seihou run master-plan --dry-run
```

Migrate an existing project from a previous version:

```bash
seihou migrate master-plan --dry-run   # preview the chain
seihou migrate master-plan             # apply
```

## See Also

- `module.dhall` — full module definition and authoritative source
- `files/` — template sources
- `exec-plan` — companion ExecPlan skill (transitive dependency)
- `link-skill` — standalone module for exposing other project skill sources
- `agent-gitignore` — gitignore rules for `.claude/` and `.agents/`
