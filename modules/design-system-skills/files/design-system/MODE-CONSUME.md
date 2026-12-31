# Consume mode

Use this in an application that has `vendor/<prefix>.source.json`. The design system lives in another repository, and this one holds copies.

## What belongs to whom

- **The system's**: the token package, `design-system.lint.json`, and every file that `packages/ui/src/examples/vendored.json` names. A synchronization replaces them.
- **This project's**: everything else. A rule this application needs for itself goes in the root `.oxlintrc.json`.
- `vendored.json` and the `synced` part of the record are written by the script and never by hand. A vendored component has no examples file here and no entry in `pending.json`.

## Using the system

A caller gives a component layout classes only: margin, size, and its place in a grid or a flex container. When the system lacks a tone, a variant or a component, do not build it here and do not override it. Do both of these:

1. **Now**: compose what the screen needs from the components and role utilities that exist. Often the right result is to leave the component as it is and to say why.
2. **For later**: write a component request, as below.

A role is not a paint box. Do not borrow `danger` or `primary` for its hue.

A lint disable on a line is the last resort. It needs the user's approval, and carries the reason and the request.

## Write a component request

Print this block, addressed to `origin.location` from the record:

```markdown
**Request to** mori://acme/design-system
- **Surface and job**: which screen, and what the person is doing there
- **Nearest existing**: the component, tone or token that comes closest, and why it does not fit
- **Proposed**: a prop, a tone, a role or a component, named for its job
- **Evidence**: the file and line, and what was composed instead
```

When the need cost real effort and the project keeps a friction log, record an entry there too and name the system as affected.

## Check the wiring

Do this before a first update, and when something does not look like the system:

| Look at | It is right when |
| --- | --- |
| `vendor/<prefix>.source.json` | `origin.location` resolves (`mori path <uri>` for a URI), and `synced.commit` is set after the first synchronization |
| `packages/ui/components.json` | Its aliases name this project's own component package |
| `packages/ui/src/styles/globals.css` | It imports the system's `tokens.css` and `tailwind.css`, declares no colors, and an `@source` line covers every package that writes classes |
| `.oxlintrc.json` | It extends `design-system.lint.json`, and `themeImports` names the system's token package. Without that setting the linter reports nothing at all |

`bun run test` checks most of this. When the wiring is wrong, correct it as `scripts/design-system/WIRING.md` and `test/design-lint/WIRING.md` say.

## Take an update

1. **Start from a clean tree**, so that the diff afterwards is the update.
2. **Look for local edits** to the system's files, because the synchronization overwrites them. Find the commit of the last one with `git log -1 --format=%h -- vendor`, and run `git diff <commit> --stat` on `design-system.lint.json` and the files `vendored.json` names. Each edit becomes a request before it is lost. Show it to the user.
3. **Run** `bun run design-system:sync`. For a component the record does not list, run `bun run design-system:sync --add <name>`, with the name as the system spells it and no prefix.
4. **When it refuses**, nothing was changed here. Report its message and what has to happen:

   | It says | Who acts |
   | --- | --- |
   | The system has uncommitted changes | The system's owner commits |
   | The tokens changed and kept their version | The system's owner raises the version, runs `bun run tokens:release` and commits |
   | The system is not at the ref the record asks for | Whoever holds that checkout |
   | Its packages are not installed | Run `bun install` in that checkout, with the user's agreement |
   | An item uses one that the record does not list | You: repeat with the `--add` it names, if the user wanted that item |

   Never work around a refusal by copying files, editing the record's `synced` part, or committing in the other repository.
5. **If it stopped partway**, in an installation, the record still names the old commit. Run it again when the cause is gone.
6. **Export a new component** in `packages/ui/src/components/index.ts`. The script does not touch that file, and it never deletes a component.
7. **Run** `just check`, and correct this project's own code where a role or a prop was renamed.
8. **Summarize** from `synced.commit` before to `synced.commit` after: `git log --oneline <old>..<new>` in the system's checkout, the token version, the components that changed, and what you had to correct here.
9. **Leave to commit together**: `vendor/`, `design-system.lint.json`, `packages/ui/` with `vendored.json`, the root `package.json` and the lockfile.
