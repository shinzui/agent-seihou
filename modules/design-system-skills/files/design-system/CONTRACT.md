# The system contract

Every mode relies on this page. When the project's files say otherwise, the project is right.

## Three layers of color

1. **Palette**: ramps of raw color, such as `neutral` and `accent`. No component ever names one.
2. **Roles**: named jobs, such as `background` and `primary`. A role points at one palette step in each color scheme and never holds a color of its own.
3. **Domain semantics**: product concepts, such as an urgent priority. Each names a tone, an emphasis and an icon, and adds no color.

A layer refers only to the one below it. A component uses roles, or takes a tone from a domain semantic.

## Names

| Token | Custom property | Example |
| --- | --- | --- |
| Palette step | `--<prefix>-<ramp>-<step>` | `--acme-accent-600` |
| Color role, and the radius base | shadcn's name, no prefix | `--primary`, `--radius` |
| Everything else | `--<prefix>-<family>-<name>` | `--acme-duration-fast` |

Palette steps have no utility. Every other token has one: `bg-primary`, `rounded-lg`, `text-label`, `duration-fast`, `ease-out`, `shadow-overlay`, `z-sticky`. A text role sets size, line height, weight and tracking, and not the family.

Each role is declared once, with `light-dark()`. The classes `light` and `dark` set the scheme on any element.

**Find the project's values.** The prefix is `prefix` in `tokens/tokens.config.json`, and in a consumer the name of the file `vendor/<prefix>.source.json`. The scope is the first part of the name in `packages/ui/package.json`. The token package is `package` in the same configuration, and `tokensPackage` in a consumer's record.

## The jobs a role may have

- **Surfaces**: `background`, `card`, `popover`, `sidebar`, `muted`, `secondary` and `accent`, with `surface` and `scrim` where the system declares them.
- **On a surface**: `foreground`, the `-foreground` partner of a surface, and `muted-foreground`.
- **Lines**: `border`, `input` and `ring`.
- **Action**: `primary` with `primary-foreground`, and `destructive`.
- **Data**: `chart-1` to `chart-5`, where the system has charts.
- **Tones**, such as `info`, `success`, `warning` and `danger`. Each has six forms: the tone and its `-foreground`, a solid fill and the text on it; `-subtle` and `-subtle-foreground`, a tinted fill and the text on it; `-text`, the tone as text on a neutral surface; and `-border`. A tone used as an action also has `-hover`.

`primary` is a fill. Text in that color is `primary-text`, and the same holds for every tone.

`tokens/tokens.config.json` also lists aliases, such as `card-foreground` for `foreground`. An alias has no value and no pairing of its own.

## How a role is named

1. For its job and never for its value: `warning`, not `amber`.
2. A fill and what sits on it are `<job>` and `<job>-foreground`.
3. One word means one thing, and the words are shadcn's: `foreground` and not `text` for what sits on a fill, `primary` for the main action, `accent` for a hovered or selected surface.
4. Not for a single component. Many component-level roles mean that the role layer lacks a job.

## File map

| Path | Kind |
| --- | --- |
| `tokens/*.json` | Project source |
| `packages/tokens/src/`, `packages/tokens/test/toolchain/` | Managed |
| `packages/tokens/generated/` | Generated and committed |
| `packages/tokens/package.json`, `release.json` | Project source; the version, and the record of the last release |
| `packages/ui/src/components/` | Project source, one kebab-case file per component |
| `packages/ui/src/components/index.ts` | Project source, one export line per component |
| `packages/ui/src/examples/` | Project source; `pending.json` lists components without examples, and a consumer's `vendored.json` is written by the synchronization |
| `packages/ui/src/styles/globals.css` | Project source; imports the tokens and declares none |
| `packages/ui/src/styles/base.css`, `packages/ui/test/` files that came with the package | Managed |
| `design-system.lint.json` | Project source in an author or standalone repository; replaced by every synchronization in a consumer |
| `test/design-lint/` | Managed, except `exceptions.json` and `fixtures/project/` |
| `test/registry/`, `test/design-system/` | Managed |
| `scripts/registry/` | Managed, except `registry.config.ts` |
| `registry.json`, `registry/`, `apps/docs/public/` output | Generated and not committed |
| `vendor/<prefix>.source.json` | In a consumer: a person edits `origin` and `items`, and the script writes `synced` |

`packages/ui/WIRING.md` and `test/design-lint/POLICY.md` explain the component package and the lint policy in full.

## Scripts

| Command | What it proves or does |
| --- | --- |
| `bun run tokens:build` | Runs the contrast gate, then writes `generated/`, or writes nothing and says why |
| `bun run tokens:build --check` | The committed output matches the sources; writes nothing |
| `bun run tokens:report` | Prints the required and the measured ratio of every pairing; writes nothing |
| `bun run tokens:release` | Records the version and a hash of what the token package ships |
| `bun run lint` | Classes come from roles and scales, and no caller restyles a component |
| `bun run test` | Stylesheets, examples, wiring and behavior |
| `bun run registry:build` | Author: derives the registry items, packs the tokens, writes the manifest |
| `bun run registry:check` | Author: every item installs into a scratch project and type-checks; needs the network |
| `bun run design-system:sync` | Consumer: installs the tokens, the lint policy and the listed components |

`just check` runs the type check, the lint, the format check and the tests. It does not run a script that needs the network.
