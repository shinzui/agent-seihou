# ADR 3: Measure interfaces with the project's own Playwright

Status: Accepted

Date: 2026-12-30

## Context

The `design-stress` skill measures a component or a route in a real browser: horizontal overflow at many widths, cut text, container-query crossings and layout shift. A skill is a directory of files that an agent reads. It has no build step and no dependencies of its own, and it is installed in projects that differ in whether they have a browser test runner.

A runner shipped with the skill would need to install a browser driver, start a server and keep in step with the project's configuration. The projects this skill is written for already have Playwright, with a configuration that starts their server and sets the base address. A type-checker in such a project may also read every TypeScript file under its root, so a file with an import that resolves only in one package would fail there.

## Decision

A design skill that needs a browser drives the Playwright the project already has. It copies a spec from a template in the skill directory into the project's tests, and the spec stays there as a regression test.

The logic is in a helper that imports nothing and describes the browser page with a small structural interface. The code that runs inside the page is one plain script. The spec is the only file that imports Playwright.

The skill installs nothing and starts no server. Without Playwright, or without a configuration that serves the target, it reads the code instead, and it reports every measurement it did not take as `Not verified`.

## Consequences

The exploratory run and the permanent test are the same file, and a project gains no new dependency.

A project without Playwright gets a weaker result until it adds a test runner. That is the project's decision.

Projects import the helper, so its exported names and those of the page script are a public interface. Changing one breaks specs that were already copied.

The helper can be tested in this repository, which has no `package.json`, with a fake page. The template needs a real browser, so its test asks for a directory with Playwright installed and fails when none is named.

## Evidence

`tests/design-stress.test.ts` finds, with a fake page, a defect that only a container-query crossing can reveal. `tests/design-stress-browser.test.ts` runs the template in Chromium against six fixture pages. A trial recorded in [`docs/plans/5-add-the-design-review-and-stress-testing-skills.md`](../plans/5-add-the-design-review-and-stress-testing-skills.md) showed a session in a project without Playwright working from the code and claiming no sweep.
