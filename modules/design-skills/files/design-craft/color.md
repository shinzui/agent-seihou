# Color use

This file covers how to use the colors a project has. Building a palette, a role or a pairing belongs to `design-system`.

## Roles

- A component uses a role. It never uses a palette step or a literal.
- Use a role only for its job. A separator color is not a text color, and a border role and a separator role are different roles.
- One color has one meaning, and a status color keeps its meaning. A destructive red is not a decoration.
- Text on a colored surface uses that surface's paired foreground role (`bg-primary` with `text-primary-foreground`).
- A tone used as text on the page or a card takes its text role where the system has one (`text-primary-text`, not `text-primary`). The fill color is chosen to carry text, not to be text, and no lint rule catches the mix-up.
- Secondary text on a tinted surface uses that tone's own subdued role, never a neutral gray.
- When a request asks for a lighter or quieter text color, the answer is the muted foreground role (`text-muted-foreground`). If that is already in use, no lighter role exists: say so, and name `design-system` as the way to add one.
- Lower emphasis with a role, never with opacity. Opacity lowers contrast by an amount nobody measured, and it changes with the background.

## Quantity

- Fill exactly one action in a view with the primary color. The color goes on the background, not on the label.
- On operate and read surfaces, the neutral roles carry almost all of the interface. The accent appears on the primary action, selection, focus and state.
- A persuade surface may commit to more color when its brief says so.

## State layers and mixing

- A hover or pressed layer may mix two roles with `color-mix()` inside the component. Text never does.
- Prefer one explicit color to a stack of translucent layers.
- A gradient is decoration for a persuade surface. Interpolate it in `oklab`, or in `oklch` when its midpoint turns gray.

## The two schemes

- The dark scheme is composed, not inverted. A raised surface is lighter, not more shadowed.
- A role that is wrong in one scheme is fixed in the token. Do not patch it in the component.
- Look at both schemes before calling a color right.

## Meaning and charts

- Color never carries meaning alone. Pair it with an icon, a shape or a word.
- Chart series use the chart roles, and they stay distinguishable without hue: vary lightness, add a direct label, or change the mark.

## When a pair fails its contrast

Measure the pair as rendered, with translucent layers composited. The threshold belongs to `design-a11y`.

1. If the token reference declares the pair, the fix is a lightness change in the token, made through `design-system`.
2. If the pair is not declared, first ask whether a declared pair does the job. If none does, propose adding this one, so that the contrast gate measures it from then on.

Never fix a failing pair with a local override.

## Before you finish

| Search for | Then check |
| --- | --- |
| `bg-[`, `text-[#`, `border-[#` | A role utility replaces the literal. |
| `opacity-` | It is not lowering the emphasis of text. |
| `/50`, `/70` | A translucent text color is replaced by a role. A translucent surface was measured as composited. |
| `-gray-`, `-slate-`, `-zinc-` | A default palette color is replaced by a role. |
| `var(--` | The variable is a role, not a palette step. |
| `bg-primary` | One filled primary action is in the view, and its label uses the paired foreground. |
| `text-destructive`, `text-success` | A word or an icon says the same thing. |
| `bg-gradient`, `linear-gradient` | The surface persuades, the brief asked for it, and it names an interpolation space. |
| `color-mix(` | It mixes two roles for a state layer, and not for text. |
