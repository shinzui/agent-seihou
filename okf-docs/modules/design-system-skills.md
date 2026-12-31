---
type: SeihouModule
title: design-system-skills
description: 'Agent skill for changing and consuming a design system: tokens, components,
  releases and consumer sync'
resource: seihou://agent-seihou/modules/design-system-skills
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

# design-system-skills

Agent skill for changing and consuming a design system: tokens, components, releases and consumer sync

**Version:** 0.1.0

## When to use

Use this module to generate or manage the files listed under Generation steps.

## How to use

Run from the project directory. Supply the required Variables through Seihou configuration, its prompts or `--var KEY=VALUE`.

If the artifact is not installed, set `REGISTRY_GIT_URL` to the Git URL of its publishing registry and run:

```bash
seihou install "$REGISTRY_GIT_URL" --module design-system-skills
```

```bash
seihou run design-system-skills --dry-run
seihou run design-system-skills
```

Review the planned files and commands in the preview. Applying the plan writes the files, runs the declared commands and records the application in the project manifest.

## Declaration metadata

- description: `Agent skill for changing and consuming a design system built on design tokens, React Aria Components and the shadcn React Aria base: add or change tokens, add components with the known upstream corrections, release, and sync a consuming application.`

## Dependencies

- [agent-gitignore](/modules/agent-gitignore.md) (declaring registry)
- [design-skills](/modules/design-skills.md) (declaring registry)

## Variables

No variables declared.

## Exports

No exports declared.

## Generation steps

- `Copy` `design-system/SKILL.md` → `agents/skills/design-system/SKILL.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-system/CONTRACT.md` → `agents/skills/design-system/CONTRACT.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-system/MODE-TOKENS.md` → `agents/skills/design-system/MODE-TOKENS.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-system/MODE-COMPONENT.md` → `agents/skills/design-system/MODE-COMPONENT.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-system/MODE-RELEASE.md` → `agents/skills/design-system/MODE-RELEASE.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-system/MODE-CONSUME.md` → `agents/skills/design-system/MODE-CONSUME.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-system/CORRECTIONS.md` → `agents/skills/design-system/CORRECTIONS.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-system/ATTRIBUTION.md` → `agents/skills/design-system/ATTRIBUTION.md` — Managed: owned and reconciled by Seihou updates
- `Symlink` `agents/skills/design-system` → `.claude/skills/design-system` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design-system` → `.codex/skills/design-system` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design-system` → `.agents/skills/design-system` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
