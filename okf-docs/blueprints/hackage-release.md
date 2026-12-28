---
type: SeihouBlueprint
title: hackage-release
description: Agent-driven blueprint that generates a project-specific 'release' skill
  for publishing Haskell packages to Hackage (PVP versioning, changelog updates, dependency-ordered
  publishing, GitHub release, Mori release record), tailored to the repo's actual
  package layout and linked into both .claude/skills and .agents/skills
resource: seihou://agent-seihou/blueprints/hackage-release
tags:
- haskell
- hackage
- release
- skill
- claude
- agents
- mori
status: stable
generated:
  by: seihou-okf-extension/0.16.0.2
seihouMigrationEdges: []
version: 0.2.0
---

# hackage-release

Agent-driven blueprint that generates a project-specific 'release' skill for publishing Haskell packages to Hackage (PVP versioning, changelog updates, dependency-ordered publishing, GitHub release, Mori release record), tailored to the repo's actual package layout and linked into both .claude/skills and .agents/skills

**Version:** 0.2.0

## When to use

Use this blueprint when you want an agent to carry out the task under Agent prompt.

## How to use

Run from the target project directory with an authenticated Seihou agent provider. Supply the declared variables and prompt answers. Review Base modules, Reference files and Tools before starting.

If the artifact is not installed, set `REGISTRY_GIT_URL` to the Git URL of its publishing registry and run:

```bash
seihou install "$REGISTRY_GIT_URL" --module hackage-release
```

```bash
seihou agent run hackage-release
```

Seihou applies the declared base modules, prepares the reference files and starts an agent session with the rendered task and tool permissions.

## Declaration metadata

- description: `Generate a project-specific 'release' skill that publishes Haskell packages to Hackage following PVP. An agent inspects the repo (cabal files, package layout, inter-package dependency order, publishable vs internal packages, changelog and git-tag conventions, nix/cabal check gates, GitHub release usage) and writes a tailored skill rather than a static one. The skill is written to agents/skills/<name> and wired into both .claude/skills and .agents/skills via the link-skill module (run by the agent); agent-gitignore is applied as a baseline. For projects registered with Mori, the skill also records each release there with its notes, using the script from Mori's adopt-releases blueprint.`

## Base modules

- [agent-gitignore](/modules/agent-gitignore.md) (declaring registry)

## Agent prompt

````text
# Generate a project-specific Hackage release skill

You are generating a **`release` skill** tailored to *this* Haskell
repository — a Claude/agent skill that walks an operator through cutting a
release and publishing to [Hackage](https://hackage.haskell.org/) following
the Haskell **PVP** (`A.B.C.D`). When the project is registered with Mori, the
skill also records each release there.

This is a blueprint, not a static module. Your job is to **inspect the actual
repository**, resolve how *this* project releases, and write a skill whose
concrete details (package names, directories, dependency order, version
strategy, check gates) match reality — not the example you were given.

## What the baseline already did

Before you were launched, seihou applied this blueprint's base module:

- `agent-gitignore` — ensured `.claude/`, `.agents/`, and `CLAUDE.local.md`
  are in `.gitignore`.

The **source of truth** for the skill is `agents/skills/{{skill.name}}/SKILL.md`
(committed), and it gets wired into both harnesses by symlinking it into
`.claude/skills/` and `.agents/skills/`. The baseline does *not* create those
symlinks (baseline applies file steps only, not module commands), so creating
them is your job — see step 4 below. Use the `link-skill` module for it,
exactly like every other skill in this project.

## Reference material

The blueprint's `files/` directory is mounted read-only and listed under
"## Reference Files" in your context. It contains
`release-skill-reference.md`: a complete, working multi-package release skill
from another project. **Use it as a structural template** — the frontmatter
shape, the versioning-strategy section, the ordered step list (determine
changes → compute PVP bump → update versions/bounds/changelogs → verify
builds → commit/tag/push → publish in dependency order → GitHub release →
Mori record), and the "Important" guardrails are all worth keeping. But every
project-specific fact in it (the `shibuya-*` package names, their directories,
their dependency order, which packages are excluded) is an example — **replace
all of it** with what you discover here.

## How to proceed

### 1. Discover how this repository is built and released

Inspect the repo before writing anything. Determine:

- **Build tooling** — `cabal` vs `stack`; is there a `cabal.project`? Is this
  a Nix project (`flake.nix`, `treefmt`, `pre-commit-hooks`)? What is the
  format command (`nix fmt`, `treefmt`, `fourmolu`/`ormolu`, …) and the check
  gate (`nix flake check`, `cabal build all`, the test suites)?
- **Packages** — find every `*.cabal` file. Record each package's name,
  directory, and current version. Note whether there is a test suite,
  benchmark, or example component.
- **Single- vs multi-package** — is this one package or several? If several,
  do they share one version or version independently? (Check whether their
  cabal versions currently match.)
- **Dependency order** — for multi-package repos, read each cabal's
  `build-depends` to find inter-package dependencies and derive the
  **topological publish order** (dependencies first). Note the internal
  version bounds that must be bumped together (e.g. `pkg-b` depending on
  `pkg-a ^>=A.B.C.D`).
- **Publishable set** — which packages go to Hackage vs which are internal
  (examples, benchmarks, test-only, or split out to another repo). Infer a
  default, but confirm with the user.
- **Changelog conventions** — is there a root `CHANGELOG.md` and/or
  per-package ones? Is there an "Unreleased" section convention? What date
  format is used?
- **Tag conventions** — inspect existing tags (`git tag --list`). What is the
  tag format (`v<version>`? per-package tags?) and is it annotated?
- **GitHub releases** — is `gh` available and are releases published there?
  Look at existing GitHub releases for the format.
- **Commit conventions** — check for Conventional Commits usage and any
  `CLAUDE.md` / contributing docs that pin the release commit message style.
- **Mori** — is there a `mori.dhall`, and does
  `mori registry show NAMESPACE/NAME` find the project it names? Is there
  already a `scripts/record-release.sh`, or an automation that records releases
  when a tag is pushed (look in `automation/`)? If there is no `mori.dhall` or
  no `mori` command, leave Mori out of the skill and skip step 5.

### 2. Resolve the decisions with the user

**Always** confirm the **publishable package set** with the user via
`AskUserQuestion` before writing the skill — never assume it. Present every
package you found, your inferred publish/internal classification *and the
reason* for each (e.g. "internal: test-support library", "internal: example
app", "internal: split out to its own repo"), and the dependency-ordered
publish list you derived, then let the user correct it. Publishing to Hackage
is irreversible, so this split is the one decision that must be explicitly
ratified, even if you are confident.

Also use `AskUserQuestion` for any of these you cannot infer with confidence:

- **Shared vs independent versioning** for multi-package repos.
- **Tag format** and whether to create a **GitHub release**.
- Which **check gates** are mandatory before publishing.

If the project has a `mori.dhall` but no `scripts/record-release.sh`, ask
whether to record its releases in Mori, and whether to also **backfill** the
releases already tagged. Say that Mori keeps recorded releases and notes
permanently. If the user declines, leave Mori out of the skill and skip step 5.

Beyond the publishable set, don't quiz the user on things the repo already
answers.

### 3. Write `agents/skills/{{skill.name}}/SKILL.md`

Create the directory and file. Model it on the reference, but specialized to
this repo. Include:

- **Frontmatter** — `name: {{skill.name}}`, a `description`, an
  `argument-hint: "[major|minor|patch]"`, `disable-model-invocation: true`,
  and an `allowed-tools` line covering what the skill needs (Read, Bash, Edit,
  Glob, Grep, Write, AskUserQuestion).
- **Versioning strategy** — PVP rules (`A.B` major / `C` minor / `D` patch),
  and whether packages share a version.
- **Packages** — the concrete publishable packages **in dependency order**,
  with their directories, plus an explicit list of what is *not* released and
  why.
- **Ordered steps** — adapt the reference's steps to this project's real
  commands: determine changes since last tag; compute the PVP bump (honoring
  a `major|minor|patch` argument when given); update cabal versions, internal
  dependency bounds, and changelogs; run this project's format + build + test
  + check gates; commit (using the project's commit convention), tag, and
  push; publish to Hackage in dependency order (`cabal sdist` +
  `cabal upload --publish`, then haddock docs upload); create the GitHub
  release if applicable.
- **Guardrails** — keep the "Important" section: confirm bump/changelogs
  before committing; always publish in dependency order; never skip the check
  gates; stop on any failure; never continue publishing dependents after an
  upstream upload fails.

If releases will be recorded in Mori, the skill's changelog step must also say
that the version's changelog section becomes the permanent Mori notes. It has to
be final before the tag is created and must hold no secret, private address or
customer detail. Keep one heading per version, and use a `Breaking Changes`
heading only when there are breaking changes, because that heading marks the
release as breaking in Mori.

For a **single-package** repo, drop the multi-package machinery (dependency
order, internal bounds) and keep the flow lean.

### 4. Wire the skill into both harnesses

Run the project's `link-skill` module to symlink the skill into both agent
harnesses:

```
seihou run link-skill --var skill.name={{skill.name}}
```

This creates `.claude/skills/{{skill.name}}` and `.agents/skills/{{skill.name}}`,
both pointing at `../../agents/skills/{{skill.name}}` (and ensures the
`.gitignore` entries). It is the same mechanism every other skill in this
project uses, so the new skill is discoverable by Claude Code and any harness
that reads `.agents/skills/`. The command is idempotent — safe to re-run.

### 5. Record releases in Mori

Skip this step if step 1 or 2 ruled Mori out.

**If `scripts/record-release.sh` is missing**, set it up with Mori's own
`adopt-releases` blueprint (`mori://shinzui/mori`). It owns that script, so never
write one yourself. Do this after step 3, because it looks for the project's
release procedure and that is now your skill.

1. Install the blueprint:
   `seihou install https://github.com/shinzui/mori.git --module adopt-releases`
2. Print its instructions, with the user's backfill answer (`true` or `false`).
   This starts no second agent and changes no files:
   `seihou agent --debug run adopt-releases --var releases.backfill=false`
3. Follow everything under "Your Task" in that output yourself, in this session.
   The output also says where its reference files are. Its own checks and
   stopping points apply, including approval of the plan before a backfill. If
   it stops without installing the script, take Mori out of the skill and report
   why.

**If the script is already there**, keep it and its settings. Check with
`./scripts/record-release.sh --plan`, which writes nothing, that it lists this
project's release tags and finds notes for them. An older script may not have
`--plan`. If so, offer to refresh it with the three steps above.

Then make sure the skill has exactly one Mori step, and that it is the last one:

- **Nothing records tags automatically:** the step runs
  `./scripts/record-release.sh TAG` once the tag is pushed, every Hackage upload
  has succeeded and the GitHub release exists.
- **An automation records pushed tags:** the step checks the result with
  `mori registry release show NAMESPACE/NAME VERSION`, and runs the script by
  hand only if the release is missing. Pushing the tag is what records the
  release here, so every check gate, including `cabal check`, must come before
  the tag in the skill.

Either way the step says that the release is already out if recording fails, and
that running the same command again is safe. Never repeat the tag or an upload
because of it. Use the project's real tag format, and for a multi-package repo
the one tag that stands for the whole release. Mori keeps one release history per
project, so if the packages are tagged separately with no shared tag, ask the
user before setting anything up.

### 6. Verify and hand off

- Confirm the symlinks resolve to your file:
  `ls -lL .claude/skills/{{skill.name}} .agents/skills/{{skill.name}}`.
- Show the user the generated `SKILL.md` for review and iterate on feedback.
- Say how releases reach Mori, or why they don't, and report anything
  `adopt-releases` left for the user to do.
- When they're happy, offer to commit with a Conventional Commits message
  (e.g. `feat(release): add project-specific Hackage release skill`). Ask
  before committing; don't push or run the release itself.
````

## Variables

- `skill.name` — text, required, default `release`, matching `[a-z][a-z0-9-]*`. Name of the generated skill directory under agents/skills/. Defaults to 'release' (the conventional name). Used to template the agent prompt and to drive the `seihou run link-skill --var skill.name=...` invocation that wires the skill into .claude/skills and .agents/skills.

## Reference files

- `release-skill-reference.md` - Reference example: a complete multi-package Hackage release skill (adapted from the shibuya project). Use it as a structural template — adapt every project-specific detail (package names, directories, dependency order, publishable set) to THIS repository. Do not copy it verbatim.

## Tools

No additional tools declared.

Blueprint runs also pre-approve Seihou setup tools.
