# design-direction

Generates two agent skills for the work that comes before interface code is written.

- `design-brief` writes a project's design context: `PRODUCT.md` from the repository and a short interview, a brief for one surface, `DESIGN.md` from the real tokens and components, and a recorded rule from a design correction. It writes no interface code. In a project that keeps its design work in a `designs` bundle of `mori://shinzui/okf-profiles`, it writes the surface's documents there instead of a brief of its own.
- `design-explore` compares a few different versions of one surface behind a development-only picker, or researches how good products solve an interface problem. Only a person can start it.

[guide.html](guide.html) explains the skills to the people who use them, with an example to try: compare three versions of a page. Open it in a browser. It is not installed into projects.

Install and apply from the consuming project's root:

```sh
seihou install https://github.com/shinzui/agent-seihou.git --module design-direction
seihou run design-direction
```

A project that already has its own skills named `design` or `design-brief` should keep them: the names collide.

The module declares no variables. It depends on [`design-skills`](../design-skills), whose shared files both skills link to and which owns the formats of the context files. Generation steps are documented in the generated **[design-direction reference](../../okf-docs/modules/design-direction.md)**. To change a skill, follow the [authoring guide](../../docs/guides/design-skill-authoring.md).
