# design-review

Generates two agent skills that verify interface work instead of producing it.

- `design-review` reads an interface or a change to one, and reports findings with evidence and a Block or Approve verdict. It can also critique usability. It changes no source file.
- `design-stress` tries to break one component or route with hostile content, every reachable state, a measured viewport sweep and layout-shift measurement. It leaves named examples and a Playwright regression test behind.

Install and apply from the consuming project's root:

```sh
seihou install https://github.com/shinzui/agent-seihou.git --module design-review
seihou run design-review
```

The module declares no variables. It depends on [`design-skills`](../design-skills), whose shared files both skills link to. The viewport sweep uses the Playwright the project already has; without one, `design-stress` works from the code and says what it could not measure. Generation steps are documented in the generated **[design-review reference](../../okf-docs/modules/design-review.md)**. To change a skill, follow the [authoring guide](../../docs/guides/design-skill-authoring.md).
