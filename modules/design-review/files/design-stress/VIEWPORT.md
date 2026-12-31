# The viewport sweep

The sweep opens the target in Chromium and measures it at every 40 pixels from 320 to 1920, at 390 and 1440, on both sides of every breakpoint, at every width where a container query changes, and once as a landscape phone. A width fails when the page scrolls sideways or when text is cut with no ellipsis.

Three support files do the work, and none of them needs reading to be used: [stress.ts](stress.ts) plans and runs the sweep, [measure.js](measure.js) measures inside the page, and [stress.spec.ts.template](stress.spec.ts.template) is a Playwright test that joins them.

## Look for a browser

1. Find a `playwright.config` file: in the directory of the application that hosts the target, then under `apps/`, then at the root. A configuration serves the application whose directory holds it.
2. Find `@playwright/test` in the nearest `package.json`.
3. When the configuration serves another application than the host you found, use the next host in the order that `SKILL.md` gives.

## Run it

1. Copy `stress.spec.ts.template` to `design-stress/<slug>.spec.ts` inside the Playwright test directory.
2. Rewrite its one relative import, `./stress`, to point at `stress` in this skill's directory.
3. Set its list of targets, such as `{ name: "button", path: "/dev/design?component=button" }`.
4. Run it with the project's own command, from the directory that holds the configuration. The spec finds `measure.js` from there, or in the directory that `DESIGN_STRESS_DIR` names.

The spec stays as the regression test.

## Static mode

Use it when no configuration serves a host, when a prerequisite is missing, or when the browser cannot start. Install nothing. Name the missing prerequisite, and read the code for the arithmetic causes of overflow:

- a fixed width larger than 320 pixels less the page's padding;
- `100vw`;
- a text child with no minimum width of zero;
- a label that does not wrap, on content that grows.

Fix only what arithmetic proves. Report everything else as a lead, marked `Not verified`.

## Look at the screenshots

A passing sweep never replaces looking. Look for content clipped with no way to reach it, overlapping text, a control that cannot be reached, one orphaned item on a row, and fixed chrome that covers a third of a landscape phone.

## Fixes that are banned

| Rule | Why |
| --- | --- |
| `hide-overflow` | Hiding overflow on the page or a layout root hides the symptom and cuts the content |
| `hide-content` | Content hidden at one width is lost to the people who have that width |
| `shrink-text` | Smaller text trades a layout defect for a reading defect |
| `device-breakpoint` | A breakpoint for one device leaves every other width broken |
| `block-zoom` | It takes zoom away from the people who need it |
| `viewport-width-unit` | `100vw` includes the scrollbar, so it causes overflow |
| `important` | It wins today and must be beaten tomorrow |

After any fix, run this from the project root. It prints the matches as JSON, and an empty list when there are none:

```bash
git diff | bun -e 'import { bannedFixes } from "./agents/skills/design-stress/stress.ts"; console.log(JSON.stringify(bannedFixes(await Bun.stdin.text()), null, 2))'
```

Pass the project's own breakpoints as a second argument, `{ breakpoints: [640, 768] }`. Revert each match, or justify it in the report.
