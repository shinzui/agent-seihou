# Document: write or refresh `DESIGN.md`

Describe the system that exists, never one that is wished for.

## 1. Find which shape the project has

| Shape | Sign |
| --- | --- |
| Owns its tokens | `tokens/` and `packages/tokens/generated/TOKENS.md` |
| Consumes a design system | `vendor/<prefix>.source.json` |
| Neither | Only stylesheets and components |

## 2. Read the sources

**A project that owns its tokens**, in this order: the token sources in `tokens/`; the generated `TOKENS.md`; `packages/ui/src/styles/globals.css` and what it imports; the components under `packages/ui/src/components/`; `design-system.lint.json`, whose contracts are rules that are already enforced; and any specification or ADR about the design.

**A project with neither**: the CSS custom properties, any Tailwind `@theme` block, the global stylesheet and the core components. Say in the overview that the file was derived from stylesheets.

**A consumer**: see the last section.

Ask for what files cannot say, in at most two rounds: the one idea the system serves, and the reasons behind rules whose reasons are written nowhere. When a reason stays unknown, say so beside the rule.

## 3. Write the file

Use the format that `CONTEXT.md` gives.

- The overview says what the system is for.
- Rules are named, one to three for each topic. Each states the rule with exact names, then the reason.
- A color appears as a role name, and never as a literal. An exact number appears only for a decision that no token carries, such as "at most one filled primary action in a view".
- A rule that the lint policy enforces is cited with the policy file, not restated.
- Do and don't lists only cases that the rules decide.
- Where it lives holds the fixed labels, each with one path that exists. Leave out a label whose thing the project does not have, and say in the overview what is missing. No command belongs there.

Report a contradiction between two sources, such as a component that uses a literal where a role exists. Do not record it as a rule.

## 4. Refresh an existing file

Refresh is the default when `DESIGN.md` exists. Correct what the sources now contradict, bring Where it lives up to date, and add what is new. Keep every hand-written rule, its reason, and any HTML comment that follows it.

Before writing, show a summary that sorts each part into unchanged, corrected and added. Replace the file wholesale only when the user asks for that in words.

## A consumer's file is short

It records only what the system leaves open. The system wins on everything it decides.

1. Read `vendor/<prefix>.source.json`.
2. Write a section titled "Design system". Name the system by the value of `origin.location`. Point to the source record for the vendored version, instead of copying the commit. Say where the system's own `DESIGN.md` is read.
3. Read that file at the recorded commit:

   ```bash
   mori path <uri>
   git -C <path> show <commit>:DESIGN.md
   ```

   Use a location that is a path as it is. When the checkout or the commit cannot be resolved, say so, and work from the vendored components and the lint policy. Never guess what the system's file says.
4. Record the kinds of the application's surfaces, its layout and density conventions, its application-level patterns, and any approved exception, with a link to the line that carries it.
5. Write Where it lives with no Token sources line. Token reference and Token stylesheet point at `TOKENS.md` and `tokens.css` in the `generated/` directory of the installed token package. Its name is `tokensPackage` in the source record. Look in `node_modules` at the root, then in the `node_modules` of the application that depends on it. When the package is not installed, say so and ask for the install before writing those two lines.

When the application needs something the system decides differently or does not offer, record a request to the system, never a local override.

## Before you finish

| Search for | Then check |
| --- | --- |
| `ls <path>` | Every path under Where it lives exists. |
| `#`, `oklch(`, `rgb(` | No color literal is in the file. |
| `bun run`, `just` | No command is under Where it lives. |
| `<!--` | Every comment from the earlier file is still there. |
