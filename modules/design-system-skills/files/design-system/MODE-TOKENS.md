# Tokens mode

Use this in a repository that has `tokens/`.

## Does an existing token already do this job?

Open the token reference, `packages/tokens/generated/TOKENS.md`, and take the first rung that works:

1. **Use an existing role.** A selected row is `accent`. A quiet panel is `muted` or `surface`.
2. **Add a role that points at an existing palette step**, when the job is new and the color is not.
3. **Add a palette step or a ramp**, when the color itself is new.
4. **Add a domain semantic**, when a product concept needs one consistent look. It names an existing tone and adds no color. When a request says "domain role" or "domain color" and no tone fits, it asks for a role: take rung 2 or 3.

For a length, a duration, a shadow or a layer, use a step its family already has before adding one. Name the rung you took in the report, and say why the one before it did not fit.

## Change a color

1. **Edit the sources.** A role stands in `tokens/roles.light.tokens.json` and in `tokens/roles.dark.tokens.json`, under the same path and in the same order, and points at one palette step in each:

   ```json
   "editing": { "$type": "color", "$value": "{palette.warning.100}" }
   ```

   `role.neutral.<name>` becomes `--<name>`. `role.tone.<tone>.<part>` becomes the tone's forms, with the parts `solid`, `solid-foreground`, `subtle`, `subtle-foreground`, `text` and `border`, all required, and `solid-hover`, which is optional.

2. **Declare its pairings** in `tokens/pairings.json`: one entry for every foreground that will sit on every fill. A role in no pairing fails the build.

   ```json
   { "foreground": "foreground", "fill": "editing", "kind": "text" }
   ```

   | Kind | For |
   | --- | --- |
   | `text` | Anything read as text |
   | `ui` | Borders of controls, focus rings, icons that carry meaning |
   | `decorative` | What a person loses nothing by not seeing; it has no minimum |

   For a new surface, think of all the text it will carry: body text, secondary text, links and status text.

   A translucent fill is a tint, so that the build blends it before it measures:

   ```json
   { "foreground": "foreground", "tint": { "of": "input", "alpha": 0.3, "over": "popover" }, "kind": "text" }
   ```

   An entry covers both schemes. `"schemes": ["dark"]` limits it to one, and then the other is not measured at all.

3. **Look before you write**: `bun run tokens:report` prints every pairing with its required and its measured ratio.
4. **Build**: `bun run tokens:build`.
5. **Read the diff** of `TOKENS.md`. It shows the resolved colors of both schemes. Confirm that nothing else moved.
6. **Release the package** when this repository publishes it, as described at the end.
7. **Run** `just check`.

## When the gate fails

The build names each pairing, the step it used and the ratio it measured, and writes nothing. Point the role at another palette step: a darker one in the light scheme for something that sits on a light surface, a lighter one in the dark scheme. Keep the hue. Stop at the first step that passes in every pairing.

When a step between two others would do and does not exist, adding it to the ramp is rung three, not a workaround.

These are never the fix: another `kind`, a pairing removed, a scheme left out, an `exception`, or a color chosen by eye. When a request cannot be met within the threshold, do the closest thing that passes, and report the ratio the request would have had and the one it has now. The thresholds belong to `design-a11y`.

## Build a ramp

A ramp is one hue at a sequence of lightness steps. Roles cannot rescue a bad one. The values below are starting points.

- Work in OKLCH, the form the palette uses: `oklch(0.47 0.12 255)` is lightness, chroma and hue.
- **Lightness.** Give each step the lightness that step has in the project's other ramps, so that swapping one hue for another keeps every ratio close. In a project's first ramp, let it fall steadily: by about 0.02 to 0.05 between the lightest steps and by about 0.07 to 0.12 further down.
- **Chroma** is highest in the middle and falls toward both ends. Across hues, use the same share of what each hue can reach, not the same number.
- **Hue** stays constant.
- Neither end reaches pure white or pure black.
- A neutral ramp may carry a trace of the accent hue.
- A status hue stands at least fifteen degrees from the accent, so that a status is not read as the brand.
- **A brand color goes in unchanged**, on the step used for solid fills. If the text on it misses the threshold, point fills that carry text at the next darker step and say so. Never darken the brand color quietly.

The dark scheme is not the light one reversed. Point its roles at other steps, choose slightly less chroma for accents, and measure every pairing again.

## Domain semantics

A domain file maps a product concept to a tone, an emphasis and an icon, and its name is listed under `sources.domain` in `tokens/tokens.config.json`. The package exports the result as `domain`; an adopted system may export it under a name of its own, so read `packages/tokens/generated/tokens.ts`. When a concept seems to need a color that no tone has, the question is whether the system lacks a tone.

## Values that are not colors

| Family | File | Question it answers |
| --- | --- | --- |
| Radius | `radius.tokens.json` | One base, and a scale of multiples of it. Change the base to change the character. |
| Typography | `typography.tokens.json` | The families, and a few text roles with size, line height, weight and tracking |
| Motion | `motion.tokens.json` | Durations named by use, and easings named by situation; `design-motion` says which to use |
| Elevation | `elevation.light.tokens.json`, `elevation.dark.tokens.json` | Shadows named by level, the same names in both files |
| Layer | `layer.tokens.json` | Stacking order, named by purpose |

After adding one, build, and confirm that it stands in `tokens.css` under the prefix and in `tailwind.css` as a utility. Keep the number of steps small: two values a person cannot tell apart are one token.

## Rename or remove

Search `packages/`, `apps/` and `tokens/` for the utility and for the custom property first, and change every use in the same change. In a repository that publishes, a consumer's code breaks as well, so name the replacement in the release note.

## When the package ships something else

In an author repository, a changed token changes what the package ships. Raise `version` in `packages/tokens/package.json`, then run `bun run tokens:release`. Read [MODE-RELEASE.md](MODE-RELEASE.md) for the size of the step. While `release.json` records no contents, nothing was released yet, and the version stays as it is unless a consumer already synchronized from here.
