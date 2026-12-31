---
type: SeihouModule
title: design-direction
description: 'Agent skills that establish design direction: product and design context
  files, surface briefs, and variant exploration'
resource: seihou://agent-seihou/modules/design-direction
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

# design-direction

Agent skills that establish design direction: product and design context files, surface briefs, and variant exploration

**Version:** 0.2.0

## When to use

Use this module to generate or manage the files listed under Generation steps.

## How to use

Run from the project directory. Supply the required Variables through Seihou configuration, its prompts or `--var KEY=VALUE`.

If the artifact is not installed, set `REGISTRY_GIT_URL` to the Git URL of its publishing registry and run:

```bash
seihou install "$REGISTRY_GIT_URL" --module design-direction
```

```bash
seihou run design-direction --dry-run
seihou run design-direction
```

Review the planned files and commands in the preview. Applying the plan writes the files, runs the declared commands and records the application in the project manifest.

## Declaration metadata

- description: `Agent skills that establish design direction: design-brief writes the product and design context files and surface briefs and records design corrections as rules; design-explore compares variants behind a development-only picker and researches interface problems with evidence.`

## Dependencies

- [design-skills](/modules/design-skills.md) (declaring registry)

## Variables

No variables declared.

## Exports

No exports declared.

## Generation steps

- `Copy` `design-brief/SKILL.md` → `agents/skills/design-brief/SKILL.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-brief/INIT.md` → `agents/skills/design-brief/INIT.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-brief/BRIEF.md` → `agents/skills/design-brief/BRIEF.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-brief/BUNDLE.md` → `agents/skills/design-brief/BUNDLE.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-brief/DOCUMENT.md` → `agents/skills/design-brief/DOCUMENT.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-brief/LEARN.md` → `agents/skills/design-brief/LEARN.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-brief/ATTRIBUTION.md` → `agents/skills/design-brief/ATTRIBUTION.md` — Managed: owned and reconciled by Seihou updates
- `Symlink` `agents/skills/design-brief` → `.claude/skills/design-brief` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design-brief` → `.codex/skills/design-brief` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design-brief` → `.agents/skills/design-brief` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Copy` `design-explore/SKILL.md` → `agents/skills/design-explore/SKILL.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-explore/VARIANTS.md` → `agents/skills/design-explore/VARIANTS.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-explore/PICKER.md` → `agents/skills/design-explore/PICKER.md` — Managed: owned and reconciled by Seihou updates
- `Copy` `design-explore/RESEARCH.md` → `agents/skills/design-explore/RESEARCH.md` — Managed: owned and reconciled by Seihou updates
- `Symlink` `agents/skills/design-explore` → `.claude/skills/design-explore` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design-explore` → `.codex/skills/design-explore` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
- `Symlink` `agents/skills/design-explore` → `.agents/skills/design-explore` — Checkout: portable symlink restored by `seihou sync` in fresh clones and worktrees
