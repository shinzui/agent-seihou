# design-skills

Generates agent skills for designing and building interfaces on React Aria Components, the shadcn React Aria base and design tokens. An entry skill reads the project's design context, applies the checks that hold for every edit and routes to the others.

The generated skills have fixed names:

- `design` is the entry point. It also carries the protocol files that every design skill shares.
- `design-craft` holds the rules for typography, color use, layout, surfaces, icons and interface text.
- `design-a11y` holds the accessibility requirements that React Aria Components does not already meet.

The protocol files sit beside the entry skill, in `agents/skills/design/`:

- `CONTEXT.md` defines the project's design context files and which one wins.
- `FLOOR.md` lists what to verify and what to refuse before an interface edit.
- `STACK.md` says how the stack is used and what React Aria Components guarantees.
- `MODERN-CSS.md` says which CSS features to use, and under what condition.
- `REPORT.md` defines the severity scale, the finding format and the verdict.

[guide.html](guide.html) explains the skills to the people who use them, with an example to try: repair a flawed card one rule at a time. Open it in a browser. It is not installed into projects.

Install and apply from the consuming project's root:

```sh
seihou install https://github.com/shinzui/agent-seihou.git --module design-skills
seihou run design-skills
```

The module declares no variables. Generation steps and dependencies are documented in the generated **[design-skills reference](../../okf-docs/modules/design-skills.md)**. To change a skill, follow the [authoring guide](../../docs/guides/design-skill-authoring.md).
