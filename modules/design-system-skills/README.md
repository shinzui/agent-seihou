# design-system-skills

Generates one agent skill, `design-system`, that changes and uses a design system. It has four modes.

- **Tokens** adds or changes a color, a role or another design value, with its contrast pairings.
- **Component** fetches a component from the shadcn React Aria base, applies the corrections that base is known to need, and proves the result against a written definition of done.
- **Release** versions the token package and proves the component registry.
- **Consume** updates an application from the design system it uses, and turns a missing token or component into a request.

[guide.html](guide.html) explains the skill to the people who use it, with an example to try: move a color through the contrast gate. Open it in a browser. It is not installed into projects.

Install and apply from the consuming project's root:

```sh
seihou install https://github.com/shinzui/agent-seihou.git --module design-system-skills
seihou run design-system-skills
```

The module declares no variables. It depends on [`design-skills`](../design-skills), whose shared files the skill links to. The skill works on a project that the modules `design-tokens`, `design-lint`, `ui-package`, `ui-registry` and `ui-consumer` of `mori://shinzui/seihou-modules` generated; it scaffolds nothing itself. Generation steps are documented in the generated **[design-system-skills reference](../../okf-docs/modules/design-system-skills.md)**. To change the skill, follow the [authoring guide](../../docs/guides/design-skill-authoring.md).
