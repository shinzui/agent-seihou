---
type: SeihouModule
title: design-review
description: Agent skills that review interface work with evidence and stress-test
  components and routes
resource: seihou://agent-seihou/modules/design-review
tags:
- claude
- agents
- skill
- design
status: stable
generated:
  by: seihou-okf-extension/0.16.0.2
seihouMigrationEdges: []
version: 0.1.0
---

# design-review

Agent skills that review interface work with evidence and stress-test components and routes

**Version:** 0.1.0

## When to use

Use this module to generate or manage the files listed under Generation steps.

## How to use

Run from the project directory. Supply the required Variables through Seihou configuration, its prompts or `--var KEY=VALUE`.

If the artifact is not installed, set `REGISTRY_GIT_URL` to the Git URL of its publishing registry and run:

```bash
seihou install "$REGISTRY_GIT_URL" --module design-review
```

```bash
seihou run design-review --dry-run
seihou run design-review
```

Review the planned files and commands in the preview. Applying the plan writes the files, runs the declared commands and records the application in the project manifest.

## Declaration metadata

- description: `Agent skills that review interface work with evidence and stress-test components and routes: a read-only review with a Block or Approve verdict, and a stress skill that leaves examples and a regression test.`

## Dependencies

- [agent-gitignore](/modules/agent-gitignore.md) (declaring registry)
- [design-skills](/modules/design-skills.md) (declaring registry)

## Variables

No variables declared.

## Exports

No exports declared.

## Generation steps

- `Copy` `design-review/SKILL.md` → `agents/skills/design-review/SKILL.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-review/SCOPE.md` → `agents/skills/design-review/SCOPE.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-review/SIGNALS.md` → `agents/skills/design-review/SIGNALS.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-review/CONFORMANCE.md` → `agents/skills/design-review/CONFORMANCE.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-review/CRITIQUE.md` → `agents/skills/design-review/CRITIQUE.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-review/SNAPSHOT.md` → `agents/skills/design-review/SNAPSHOT.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-review/ATTRIBUTION.md` → `agents/skills/design-review/ATTRIBUTION.md` — Managed: owned and reconciled by Seihou updates
- `Symlink` `agents/skills/design-review` → `.claude/skills/design-review` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design-review` → `.codex/skills/design-review` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design-review` → `.agents/skills/design-review` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Copy` `design-stress/SKILL.md` → `agents/skills/design-stress/SKILL.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-stress/SCENARIOS.md` → `agents/skills/design-stress/SCENARIOS.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-stress/STATES.md` → `agents/skills/design-stress/STATES.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-stress/VIEWPORT.md` → `agents/skills/design-stress/VIEWPORT.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-stress/SHIFT.md` → `agents/skills/design-stress/SHIFT.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-stress/stress.ts` → `agents/skills/design-stress/stress.ts` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-stress/measure.js` → `agents/skills/design-stress/measure.js` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-stress/stress.spec.ts.template` → `agents/skills/design-stress/stress.spec.ts.template` — Managed: owned and reconciled by Seihou updates
- `Symlink` `agents/skills/design-stress` → `.claude/skills/design-stress` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design-stress` → `.codex/skills/design-stress` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design-stress` → `.agents/skills/design-stress` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
