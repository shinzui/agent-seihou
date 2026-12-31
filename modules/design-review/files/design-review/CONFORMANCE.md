# Tokens and components: the project's contract

These checks cover the areas tokens and components. Report each finding under one of those two names.

Find the contract through Where it lives in `DESIGN.md`: the token sources, the token reference, the components, their examples and the lint policy. In a project with no token package and no lint policy, the contract cannot be read. Review the two areas by a plain search for color literals, arbitrary values and inline styles. Say so in the coverage rows, and list every other check below as `Not verified`, with the reason.

A failure that the project gate would reject is high, by the last escalation trigger in [REPORT.md](../design/REPORT.md).

## Both areas

- `bun run lint` is clean on the files in scope. Report a rejection under the area its rule belongs to. When the command cannot run, the check is `Not verified`.
- Every new disable comment for a `shadcn/` rule has a written reason beside it.

## Tokens

- Application code has no color literal, no arbitrary value except for layout, and no inline style for a static value.
- Stylesheets outside the token package have no color literal. The scanning tests in `bun run test` cover this.
- No file outside the token package uses a palette custom property, named `--<prefix>-<ramp>-<step>`.
- A `dark:` utility or a value for one scheme in application code is a lead: the role should carry the scheme.
- A token change edited the sources, not the generated files, and the generated files are current.
- Every new role has a pairing, and the contrast gate passes.

Prove the last two with commands that write nothing:

```bash
bun run tokens:build --check
bun run tokens:report
```

The first compares the output with the sources. The second prints every pairing with its required and its measured ratio. Never run the plain build in a review, because it writes files.

A project that consumes a design system has no `tokens/` directory, and the checks of token sources do not apply there.

## Components

- No file outside `packages/ui` imports `react-aria-components`.
- A design-system component is not restyled at its use site beyond layout classes: margin, size and placement.
- Application code holds no forked copy of a design-system component.
- A new or changed component has an examples file that covers each variant and each state.
- No name was added to `packages/ui/src/examples/pending.json`. That list is for components older than the examples, and it only shrinks.
- In a project that consumes a design system, a component named in `packages/ui/src/examples/vendored.json` came from the system. It needs no examples file, and it was not edited here. The record under `vendor/` names its origin, which is where a change belongs.

Do not look for a registry item. Items are derived from the component files when the registry is built, and `registry.json` is not committed.
