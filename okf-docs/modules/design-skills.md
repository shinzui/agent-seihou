---
type: SeihouModule
title: design-skills
description: 'Agent skills for interface design on React Aria Components: an entry
  skill with shared protocol files, craft rules, and accessibility rules'
resource: seihou://agent-seihou/modules/design-skills
tags:
- claude
- agents
- skill
- design
status: stable
generated:
  by: seihou-okf-extension/0.16.0.2
seihouMigrationEdges: []
version: 0.2.0
---

# design-skills

Agent skills for interface design on React Aria Components: an entry skill with shared protocol files, craft rules, and accessibility rules

**Version:** 0.2.0

## When to use

Use this module to generate or manage the files listed under Generation steps.

## How to use

Run from the project directory. Supply the required Variables through Seihou configuration, its prompts or `--var KEY=VALUE`.

If the artifact is not installed, set `REGISTRY_GIT_URL` to the Git URL of its publishing registry and run:

```bash
seihou install "$REGISTRY_GIT_URL" --module design-skills
```

```bash
seihou run design-skills --dry-run
seihou run design-skills
```

Review the planned files and commands in the preview. Applying the plan writes the files, runs the declared commands and records the application in the project manifest.

## Declaration metadata

- description: `Agent skills for interface design on React Aria Components: an entry skill with shared protocol files, craft rules, and accessibility rules.`

## Dependencies

- [agent-gitignore](/modules/agent-gitignore.md) (declaring registry)

## Variables

No variables declared.

## Exports

No exports declared.

## Generation steps

- `Copy` `design/SKILL.md` → `agents/skills/design/SKILL.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design/CONTEXT.md` → `agents/skills/design/CONTEXT.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design/FLOOR.md` → `agents/skills/design/FLOOR.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design/STACK.md` → `agents/skills/design/STACK.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design/MODERN-CSS.md` → `agents/skills/design/MODERN-CSS.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design/REPORT.md` → `agents/skills/design/REPORT.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design/ATTRIBUTION.md` → `agents/skills/design/ATTRIBUTION.md` — Managed: owned and reconciled by Seihou updates
- `Symlink` `agents/skills/design` → `.claude/skills/design` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design` → `.codex/skills/design` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design` → `.agents/skills/design` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Copy` `design-craft/SKILL.md` → `agents/skills/design-craft/SKILL.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-craft/typography.md` → `agents/skills/design-craft/typography.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-craft/color.md` → `agents/skills/design-craft/color.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-craft/layout.md` → `agents/skills/design-craft/layout.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-craft/surfaces.md` → `agents/skills/design-craft/surfaces.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-craft/writing.md` → `agents/skills/design-craft/writing.md` — Managed: owned and reconciled by Seihou updates
- `Symlink` `agents/skills/design-craft` → `.claude/skills/design-craft` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design-craft` → `.codex/skills/design-craft` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design-craft` → `.agents/skills/design-craft` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Copy` `design-a11y/SKILL.md` → `agents/skills/design-a11y/SKILL.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-a11y/focus-and-keyboard.md` → `agents/skills/design-a11y/focus-and-keyboard.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-a11y/forms.md` → `agents/skills/design-a11y/forms.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-a11y/pointer-and-targets.md` → `agents/skills/design-a11y/pointer-and-targets.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-a11y/announcements-and-time.md` → `agents/skills/design-a11y/announcements-and-time.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-a11y/zoom-and-motion.md` → `agents/skills/design-a11y/zoom-and-motion.md` — Managed: owned and reconciled by Seihou updates
- `Symlink` `agents/skills/design-a11y` → `.claude/skills/design-a11y` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design-a11y` → `.codex/skills/design-a11y` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design-a11y` → `.agents/skills/design-a11y` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
