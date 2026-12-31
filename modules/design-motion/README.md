# design-motion

Generates one agent skill for interface motion on React Aria Components. It first decides whether a change should animate at all. Then it builds the motion with CSS transitions, the state attributes the components already set, and the project's motion tokens, or it reviews motion that exists.

The generated skill is `design-motion`, in `agents/skills/design-motion/`. Its entry file holds the decision, and it loads the values, the rules, the techniques or the review procedure when a task needs them.

Install and apply from the consuming project's root:

```sh
seihou install https://github.com/shinzui/agent-seihou.git --module design-motion
seihou run design-motion
```

The module declares no variables. It depends on [`design-skills`](../design-skills), whose shared files it links to. Generation steps are documented in the generated **[design-motion reference](../../okf-docs/modules/design-motion.md)**. To change the skill, follow the [authoring guide](../../docs/guides/design-skill-authoring.md).
