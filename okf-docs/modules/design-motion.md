---
type: SeihouModule
title: design-motion
description: 'Agent skill for interface motion on React Aria Components: decides whether
  a change should animate, and builds or reviews the motion with CSS, state attributes
  and motion tokens'
resource: seihou://agent-seihou/modules/design-motion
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

# design-motion

Agent skill for interface motion on React Aria Components: decides whether a change should animate, and builds or reviews the motion with CSS, state attributes and motion tokens

**Version:** 0.1.0

## When to use

Use this module to generate or manage the files listed under Generation steps.

## How to use

Run from the project directory. Supply the required Variables through Seihou configuration, its prompts or `--var KEY=VALUE`.

If the artifact is not installed, set `REGISTRY_GIT_URL` to the Git URL of its publishing registry and run:

```bash
seihou install "$REGISTRY_GIT_URL" --module design-motion
```

```bash
seihou run design-motion --dry-run
seihou run design-motion
```

Review the planned files and commands in the preview. Applying the plan writes the files, runs the declared commands and records the application in the project manifest.

## Declaration metadata

- description: `Agent skill for interface motion on React Aria Components: decides whether a change should animate, and builds or reviews the motion with CSS, state attributes and motion tokens.`

## Dependencies

- [design-skills](/modules/design-skills.md) (declaring registry)

## Variables

No variables declared.

## Exports

No exports declared.

## Generation steps

- `Copy` `design-motion/SKILL.md` → `agents/skills/design-motion/SKILL.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-motion/VALUES.md` → `agents/skills/design-motion/VALUES.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-motion/RULES.md` → `agents/skills/design-motion/RULES.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-motion/ENTER-EXIT.md` → `agents/skills/design-motion/ENTER-EXIT.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-motion/CHOREOGRAPHY.md` → `agents/skills/design-motion/CHOREOGRAPHY.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-motion/GESTURES.md` → `agents/skills/design-motion/GESTURES.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-motion/PERFORMANCE.md` → `agents/skills/design-motion/PERFORMANCE.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-motion/REVIEW.md` → `agents/skills/design-motion/REVIEW.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-motion/ATTRIBUTION.md` → `agents/skills/design-motion/ATTRIBUTION.md` — Managed: owned and reconciled by Seihou updates
- `Symlink` `agents/skills/design-motion` → `.claude/skills/design-motion` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design-motion` → `.codex/skills/design-motion` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design-motion` → `.agents/skills/design-motion` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
