---
name: design-stress
description: "Stress-test one component or one route with hostile content, every reachable state, a measured viewport sweep from 320 to 1920 pixels and layout-shift measurement, and leave named examples and a regression test behind. Use to find out what breaks an interface before a user does."
argument-hint: "<component or route> [fix]"
user-invocable: true
---

# Design stress

This skill tries to break one component or one route, and reports what broke with a measurement. Use it before a component is released, after a layout change, or when something looks wrong at one size or with one kind of content.

## What this changes

- It adds named examples to the component's examples file, and one spec file to the project's browser tests. Both stay in the repository.
- It edits a component only when asked to fix. Read [FLOOR.md](../design/FLOOR.md) before the first edit of interface code in a session.
- It installs nothing, starts no development server of its own, and never commits.

## Measured, not estimated

- A width fails when a measurement says so.
- A scenario is a finding only when its data is plausible for the product.
- A result you could not measure is `Not verified`. Never say that a sweep ran when it did not.

Hard rules:

- One component or one route per run.
- Change the data, never the component, while testing.
- Look once at every scenario before proposing anything.
- Fix nothing unless asked. When asked, repair without redesigning.

## Procedure

1. **Find how the target renders alone.** A route renders at its own address. A component renders on a preview host at `?component=<component>`. Look for the host in this order: the gallery, which is the application in `apps/docs`; then the development route `/dev/design` in an application under `apps/`, found by searching its route files for that path. Both wrap a component's states in an element with `data-component="<component>"`. `DESIGN.md` does not name a host.

2. **Choose the content and the states.** Read [SCENARIOS.md](SCENARIOS.md) to choose hostile content, and [STATES.md](STATES.md) to list the states the code can reach. Keep only those whose cue is in the code.

3. **Add them as examples** to `packages/ui/src/examples/<component>.examples.tsx`, in the shape that file already has.
   - Names are PascalCase exports. Hostile content begins with `Stress`, as in `StressLongLabel`, and has the kind `stress`. An ordinary state, such as `Disabled`, takes its plain name and the default kind.
   - A managed test renders every state, so an example of a failed request supplies the failure as data and never throws.
   - Without an examples directory, write `<component>.examples.tsx` beside the component, without the package's type import, and say so.
   - For a route, supply the scenarios as fixtures at the data boundary, in a module beside the route's tests.

4. **Sweep the widths.** Read [VIEWPORT.md](VIEWPORT.md) before looking for a browser. It says how to run the sweep, and what to do in static mode when there is none.

5. **Measure layout shift.** Read [SHIFT.md](SHIFT.md) when anything loads late, or when something moves that the person did not move.

6. **Report**, in the format of [REPORT.md](../design/REPORT.md).

## The report

- Give the scenario or the width in place of a line number where no line applies.
- Use one of the nine areas, which is usually layout, and name under Why the skill that owns the broken rule.
- After the findings, list the axes you exercised, and the axes you skipped with the reason.
- Name the examples and the spec file you added, and the command that runs the spec.
- When you were asked to fix, say what `bannedFixes` found in your diff.
