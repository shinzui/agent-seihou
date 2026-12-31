# agent-seihou

A [Seihou](mori://shinzui/seihou) registry of modules, blueprints, and
agent-session prompts for scaffolding Claude skills and agent recipes.

`seihou-registry.dhall` is the authoritative index of everything published here.

## Modules

Modules are deterministic: a fixed set of variables produces the same generated files
every time. Run them with `seihou run`.

| Module | Version | Description |
|--------|---------|-------------|
| [`claude-gitignore`](modules/claude-gitignore) | `0.2.0` | Ensure `.claude/` and `CLAUDE.local.md` are in `.gitignore` |
| [`agent-gitignore`](modules/agent-gitignore) | `0.2.0` | Ensure `.claude/`, `.codex/`, `.agents/`, and `CLAUDE.local.md` are in `.gitignore` |
| [`claude-skill-link`](modules/claude-skill-link) | `0.2.0` | Declare a checkout link from `claude/skills/` into `.claude/skills/` |
| [`link-skill`](modules/link-skill) | `0.4.0` | Declare checkout links from `agents/skills/` into `.claude/skills/`, `.codex/skills/` and `.agents/skills/` |
| [`update-docs`](modules/update-docs) | `0.1.0` | Claude skill that keeps project documentation in sync with code changes |
| [`exec-plan`](modules/exec-plan) | `0.18.0` | Claude skill for creating and managing execution plans (ExecPlans) |
| [`master-plan`](modules/master-plan) | `0.18.0` | Claude skill for creating and managing master plans (MasterPlans) |
| [`technical-docs`](modules/technical-docs) | `0.1.0` | Agent skills for writing tutorials, how-to guides, reference, explanations, and code walkthroughs |
| [`design-skills`](modules/design-skills) | `0.1.0` | Agent skills for interface design on React Aria Components: an entry skill with shared protocol files, craft rules, and accessibility rules |
| [`design-motion`](modules/design-motion) | `0.1.0` | Agent skill for interface motion on React Aria Components: decides whether a change should animate, and builds or reviews the motion with CSS, state attributes and motion tokens |
| [`design-review`](modules/design-review) | `0.1.0` | Agent skills that review interface work with evidence and stress-test components and routes |
| [`design-direction`](modules/design-direction) | `0.1.0` | Agent skills that establish design direction: product and design context files, surface briefs, and variant exploration |
| [`design-system-skills`](modules/design-system-skills) | `0.1.0` | Agent skill for changing and consuming a design system: tokens, components, releases and consumer sync |

Each module directory contains its own `README.md` with full variable, prompt,
dependency, and generated-file reference. `module.dhall` is the authoritative source.

## Recipes

| Recipe | Version | Description |
|--------|---------|-------------|
| [`haskell-cli-app-with-agents`](recipes/haskell-cli-app-with-agents) | `0.1.0` | Extend the shared Haskell CLI repository recipe with agent ignore rules and a GitHub owner preset |

Install the derived root and run it from a fresh project directory. Seihou acquires
its inherited base and all member modules automatically:

```sh
seihou install https://github.com/shinzui/agent-seihou.git --module haskell-cli-app-with-agents
seihou run haskell-cli-app-with-agents
```

Recipe inheritance requires Seihou 0.14.0.0 or newer; update the runtime
before adopting this descriptor. Existing applications use
`seihou update haskell-cli-app-with-agents`, including fresh clones with empty
artifact caches. See the recipe README for source, interval and override rules.

## Skill links and fresh clones

Discovery links are recorded in the manifest for `.claude/skills/`,
`.codex/skills/`, and `.agents/skills/`. Source files stay in `agents/skills/`.
Use a current published Seihou release for adoption and fresh-clone setup.
No runtime source checkout is required.

First install and apply from the consuming project's root:

```sh
seihou install https://github.com/shinzui/agent-seihou.git --all
seihou run master-plan --var intentions.enabled=false
```

For an existing master-plan application, update its recorded root:

```sh
seihou update master-plan
```

Review and accept the ordinary preview. Update fetches the source and dependencies,
reuses saved variables, prepares older schemas, and previews eligible tracked-link
adoption. There is no prerequisite installation list, manual manifest edit or index
operation. For another applied root, use its recorded name instead. Updating only
the installed producer cache does not change the project's accepted declarations.

Commit the manifest, baselines, ignore rules and generated source files through
normal Git collaboration. A teammate receives that commit and runs:

```sh
seihou sync
```

Sync restores the recorded links without installed producers, changing tracked
content or rewriting the manifest. Run it again to repair deleted or retargeted
links. It preserves occupied real files and directories with a refusal.
`--no-commands` on run/update still records declarative links.

## Blueprints

Blueprints are agent-driven runnables: instead of producing deterministic output from a
fixed set of variables, they capture authoring intent in a prompt and let a coding agent
tailor the result to the target repository. Run them with `seihou agent run`, not
`seihou run`.

| Blueprint | Version | Description |
|-----------|---------|-------------|
| [`hackage-release`](blueprints/hackage-release) | `0.2.0` | Generate a project-specific `release` skill that publishes Haskell packages to Hackage (PVP versioning, changelogs, dependency-ordered publishing, GitHub releases, Mori release records), tailored to the repo's actual package layout and linked into both `.claude/skills` and `.agents/skills` |
| [`docs-sync`](blueprints/docs-sync) | `0.1.0` | Discover local docs, CLI help, embedded agent context, and confirmed sibling kit/docs repositories, then audit stale surfaces against code with a baseline-SHA ledger |
| [`migrate-keiro-stack`](blueprints/migrate-keiro-stack) | `0.2.0` | Migrate a Haskell/PostgreSQL project to the current runtime cohort, adopting shared haskell-nix when active, the fleet vertical structure, and Settei configuration before a guarded disposable or restored-clone persistent database cutover |
| [`adopt-seihou-catalog`](blueprints/adopt-seihou-catalog) | `0.1.0` | Adopt or refresh Mori's typed Seihou catalog, regenerate OKF docs, and verify the local registry |

Use `docs-sync` for adaptive, multi-surface audits. The deterministic `update-docs` module remains
available for projects that only need a preconfigured single-repository skill scaffold.

## Prompts

Prompts are reusable agent-session templates: they render a task prompt (tunable through
first-class guidance blocks and variables) and launch the configured provider. Run them
with `seihou prompt run`.

| Prompt | Version | Description |
|--------|---------|-------------|
| [`fix-prelude-import-conflicts`](prompts/fix-prelude-import-conflicts) | `0.1.0` | Fix custom-prelude import-conflict violations in a Haskell repo — hide clashing names from the prelude import (never the other import) and never qualify operators |

## Usage

Browse:

```sh
seihou browse https://github.com/shinzui/agent-seihou.git
```

Install:

```sh
# Every module, recipe, blueprint, and prompt in the registry
seihou install https://github.com/shinzui/agent-seihou.git --all

# A specific artifact (repeat --module for several)
seihou install https://github.com/shinzui/agent-seihou.git --module update-docs
```

Run a module (with overrides):

```sh
seihou run <module> --var key=value
```

Run a blueprint (launches an agent in the current project):

```sh
seihou agent run hackage-release
seihou agent run docs-sync
seihou agent run adopt-seihou-catalog
seihou agent run migrate-keiro-stack
seihou agent run migrate-keiro-stack --var database.policy=disposable
seihou agent run migrate-keiro-stack --var database.policy=preserve
```

Run a prompt (renders the session prompt and starts the provider):

```sh
seihou prompt run fix-prelude-import-conflicts

# Preview the rendered prompt without contacting a provider
seihou prompt run fix-prelude-import-conflicts --debug
```

See `seihou run --help`, `seihou agent run --help`, `seihou prompt run --help`, and the
target module, blueprint, or prompt README for available variables.

## Documentation

[`okf-docs/`](okf-docs/index.md) is an Open Knowledge Format documentation bundle
(`mori://shinzui/okf`) generated from `seihou-registry.dhall` — one concept document per
published artifact, each naming the `seihou://` resource it was derived from.

| Bundle section | Contents |
|----------------|----------|
| [`okf-docs/registry/`](okf-docs/registry/index.md) | The registry itself, linking every artifact it publishes |
| [`okf-docs/modules/`](okf-docs/modules/index.md) | One concept per module: variables, prompts, dependencies, generation steps, commands |
| [`okf-docs/blueprints/`](okf-docs/blueprints/index.md) | One concept per blueprint |
| [`okf-docs/prompts/`](okf-docs/prompts/index.md) | One concept per agent-session prompt |
| [`okf-docs/profile.dhall`](okf-docs/profile.dhall) | House profile the bundle is validated against |

The bundle is derived, not hand-written: regenerate it after changing the registry or any
artifact, rather than editing it in place. `seihou-okf-extension` ships with Seihou, so
either invocation works:

```sh
seihou-okf-extension docs --force
seihou extension run okf -- docs --dir . --out okf-docs --force
```

Regeneration is byte-stable (no timestamp is recorded unless `--generated-at` is passed),
so a clean `git status` after running it means the bundle is current.

## Repository Layout

```
agent-seihou/
├── seihou-registry.dhall   # module, recipe, blueprint, and prompt index
├── mori.dhall              # Mori project identity (mori://shinzui/agent-seihou)
├── modules/<name>/
│   ├── module.dhall        # module definition
│   ├── README.md           # per-module reference
│   └── files/              # template sources (omitted by link-only modules)
├── blueprints/<name>/
│   ├── blueprint.dhall     # blueprint definition
│   ├── prompt.md           # agent task prompt
│   ├── README.md           # per-blueprint reference
│   └── files/              # read-only reference material
├── prompts/<name>/
│   ├── prompt.dhall        # prompt definition, variables, and guidance blocks
│   ├── prompt.md           # prompt body
│   └── files/              # read-only reference material
├── okf-docs/               # generated OKF documentation bundle
├── docs/                   # ADRs and ExecPlans for this repository
└── tests/                  # Bun tests for scripts shipped inside modules
```

## Development

Run the suite with absolute paths to a supporting runtime and the released legacy
0.9.0.0 runtime. Acceptance tests use the real producers and isolated temporary Git
projects, including schema-6 upgrades, clean clones, and linked worktrees:

```sh
SEIHOU_TEST_BIN=/absolute/path/to/seihou-0.10.0.0 \
SEIHOU_LEGACY_TEST_BIN=/absolute/path/to/seihou-0.9.0.0 bun test
```

Design skill modules follow the conventions in
[`docs/guides/design-skill-authoring.md`](docs/guides/design-skill-authoring.md), which
`tests/design-skill-lint.test.ts` enforces.

Validate an artifact before publishing it, and keep the generated bundle in step:

```sh
seihou validate-module modules/<name>
seihou validate-blueprint blueprints/<name>
seihou validate-prompt prompts/<name>
seihou-okf-extension docs --force
```
