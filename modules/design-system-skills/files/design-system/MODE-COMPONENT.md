# Component mode

Use this in a repository that has `tokens/`. The steps are in order, and the definition of done at the end is how you prove the result.

## 1. Decide whether it is needed, and what it is

A component joins the system when a surface needs it. When an existing component or variant covers the need, use that and stop.

- **Stock**: comes from the shadcn React Aria base and keeps shadcn's `variant` and `size` props.
- **Toned**: shows a status meaning. It takes only `tone` and `emphasis` for its color, and has no color prop and no style prop.
- **Composite**: built from other components of the system.

## 2. Fetch a stock component

Work in `packages/ui`, from a clean Git tree.

1. `bunx shadcn add <name> --dry-run` lists the files it would write. It may bring other components.
2. `bunx shadcn add <name>` writes them. Decline to overwrite a component the system already has: that would discard its corrections.
3. Restore `src/styles/globals.css` if the tool changed it.
4. If a new file imports `lucide-react` and `package.json` does not list it, run `bun add --exact lucide-react`.

The content comes from shadcn's live registry and not from the installed tool, so note the date.

**To refresh** an existing component, run `bunx shadcn add <name> --diff`, take what upstream improved, and keep the corrections that the file's header names.

**When the base has no such component**, build it on React Aria Components in the manner of its neighbors. Never bring in a second primitive library.

Every file the tool brought goes through the steps below, not only the one you asked for.

## 3. Correct the known defects

Read [CORRECTIONS.md](CORRECTIONS.md) after every fetch, and before writing a component by hand. Apply its general entries, then each entry that names the component.

## 4. Make it conform

- Colors are role utilities. A tinted fill under text needs a tint pairing.
- Class strings are complete literals inside `cva` or `cn`, never put together from parts. A function-valued `className` returns `cn(…)`, because the linter does not read a bare string there.
- The component accepts a string `className`, for layout only, and keeps upstream's `data-slot`.
- State is styled through the attributes React Aria sets. [STACK.md](../design/STACK.md) lists them, and what never to re-implement.
- Import another component as `<scope>/ui/components/<name>`. A relative import between source files makes the registry build fail.
- A color never carries a meaning alone: a toned component adds an icon or text, and a mark without visible text has a required label prop.
- Durations and easings are tokens.

A **toned component** takes its classes from one helper in `packages/ui/src/lib/`, a `cva` with a compound variant for each tone and emphasis: `solid` is `bg-<tone> text-<tone>-foreground`, `subtle` is `bg-<tone>-subtle text-<tone>-subtle-foreground`, and `text` is `text-<tone>-text`. The token package exports the types `Tone` and `Emphasis`. Write the helper with the first toned component, and reuse it afterwards.

## 5. Declare its pairings

List every foreground and fill the component paints in every state, including hover, selected and invalid. Add what is missing to `tokens/pairings.json` and build, as [MODE-TOKENS.md](MODE-TOKENS.md) describes. When one fails, give the component a role that passes. A new pairing changes what the token package ships, so its version rule applies.

## 6. Write its examples

`packages/ui/src/examples/<name>.examples.tsx`, one named export per state:

```tsx
import { Switch } from "@acme/ui/components/switch"
import { defineExamples, type Example } from "@acme/ui/lib/examples"

export default defineExamples({ component: "switch", title: "Switch", order: ["Default", "Selected"] })

export const Default: Example = {
  description: "Off, with a label.",
  render: () => <Switch>Email me about replies</Switch>,
}

export const StressLongLabel: Example = {
  description: "The longest plausible label, in a narrow column.",
  kind: "stress",
  render: () => (
    <div className="w-48">
      <Switch>Email me when anyone replies to a thread that I started or was mentioned in</Switch>
    </div>
  ),
}
```

Names are PascalCase: `Default`, one per variant and size, and `Disabled`, `Invalid`, `Pending`, `Selected` and `Open` where they apply. An icon-only form shows its accessible name. Every component has at least one state of hostile content, whose name begins with `Stress`. `design-stress` adds more.

`pending.json` may only shrink: remove the component from it, and never add a new one.

## 7. Write its behavior test

`packages/ui/test/<name>.test.tsx`: find the component by role and accessible name, exercise what the corrections changed, and for a toned component assert that every tone and emphasis is a declared pairing.

## 8. Record its lint contract

- A toned component gets a `no-restyle` contract in `design-system.lint.json`, whose message says that its color comes only from `tone` and `emphasis`, and a fixture under `test/design-lint/fixtures/project/` that proves it. `test/design-lint/POLICY.md` shows both.
- Correct a class that the policy rejects. Only a stock class that mixes two roles may be allowed instead, by its exact text, in an override for the component directory.
- That file is published, so it holds only what a consumer needs too. A rule for this repository alone goes in the root `.oxlintrc.json`.

## 9. Make it publishable

The registry build derives the item from the file, so write none. Add a title and a description under `describe` in `scripts/registry/registry.config.ts` only when the name made from the file name is not good enough. A stock component keeps its stock name.

## 10. Write its header

Directly below the imports, so that it travels with the file into every consumer. The tool that installs a component drops a comment above the first import.

```tsx
// Origin: shadcn aria-nova "switch", fetched 2026-01-31 with shadcn 4.24.1.
// Corrections: cn-import, transition-all, dark-utilities, switch-label-in-track.
```

Add a few words on any correction that only this system needs. A component written by hand has an `// Origin:` line too, which says so and names what it is built on.

## 11. Verify

Add the export line to `packages/ui/src/components/index.ts`, run `bunx oxfmt --write packages/ui` in the project root, and then `just check`. In an author repository also run `bun run registry:build` and `bun run registry:check`. Look at the component alone, in both color schemes, in the documentation application or on the development preview route, at `?component=<name>`; say so when you could not. When they are installed, use `design-stress` on the component and `design-review` on the change.

## Definition of done

Run each row for every component you added or changed, and put this table in your report with a result in every row. A component that was there before and that you did not touch is out of scope: name what you notice in it, and do not repair it unasked.

| Search or command | What it proves |
| --- | --- |
| `grep -nE -e '#[0-9a-fA-F]{3,8}' -e '--[a-z]+-[a-z]+-[0-9]+' <file>` | Empty: no literal color and no palette step |
| `grep -noE -e '-\[[^]]*\][ "]' <file>` | Only sizes, named transitions and exact allowances |
| `grep -nE -e 'transition-all' -e 'dark:' -e 'from "cn"' <file>` | Empty: the general corrections were applied |
| `grep -nE 'from "\.' <file>` | Empty: the registry can derive the item |
| `grep -n -A4 '// Origin:' <file>` | The header stands below the imports and names the origin, the date and every correction |
| `grep -n 'export const' packages/ui/src/examples/<name>.examples.tsx` | PascalCase states, and at least one that begins with `Stress` |
| `grep -n '<name>' packages/ui/src/components/index.ts packages/ui/src/examples/pending.json` | Exported, and not pending |
| `git diff --stat -- packages/ui/src/styles` | Empty: no stylesheet changed |
| `bun run test` | The behavior test and the boundary tests pass |
| `bun run lint` | Clean, with no new disable comment |
| `bun run tokens:build --check` | The output is current, with this component's pairings in it |
| `bun run registry:build`, then `grep '"<name>"' registry.json` | The item exists, and depends on `@<prefix>/…` items rather than on bare names |
| `bun run registry:check` | It installs and type-checks, or is reported as not run and why |

The last two rows apply to an author repository.
