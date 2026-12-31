# Known upstream corrections

These are defects and mismatches in the shadcn React Aria base that any design system built on it has to correct. Apply every general entry to every fetched file, and then the entries that name the component. Write the identifier of each one you applied in the component's header.

An entry is added when any system on this base would need it, and removed when a fresh fetch shows that upstream fixed it. What only one system needs stays in that system's component header. When you find a new one, propose it upstream for this list. All entries were checked on 2026-12-30.

## General

| Identifier | Search | Correction |
| --- | --- | --- |
| `cn-import` | `from "cn"` | Import `cn` from `<scope>/ui/lib/utils`. The stock function does not know the token names, and drops `text-body` beside `text-muted-foreground`. |
| `icon-package` | `lucide-react` | List the package in `packages/ui/package.json`. The tool does not. |
| `transition-all` | `transition-all` | Name what changes: `transition-colors`, `transition-transform` or `transition-[color,background-color,box-shadow]`. It is in the accordion, badge, button, input-otp, progress, sidebar, switch, tabs and toggle. |
| `dark-utilities` | `dark:` | Delete the class. A role already has a value for each scheme, and a dark-only tint such as `dark:bg-input/30` was never measured. When the component then looks wrong in the dark scheme, change the role. |
| `alpha-text` | `text-[a-z-]+/[0-9]+` | Text dimmed by an alpha has no measured contrast. Use `text-muted-foreground`. |
| `primary-text` | `text-primary` | As the color of text, as in a `link` variant, use `text-primary-text`. `primary` is a fill, and too dark for text on a dark page. |
| `primary-hover` | `bg-primary/` | Use `hover:bg-primary-hover`, which is measured. |
| `faint-focus` | `ring-ring/` | A focus ring at half strength is too faint. Delete it together with the `outline-none` beside it, so that the ring of `base.css` shows, or draw `outline-2 outline-ring` on the part a person sees. |
| `selected-edge` | `data-selected:bg-primary` | On a dark page the primary fill does not stand out enough to be the only sign that a control is on. Give the selected part `border-ring` as well, and declare the pairing. |
| `state-order` | `hover:`, `data-hovered` | A hover or press class meant for the off state can win over the selected one, because the variants for state add no specificity. Write the combined state too, such as `data-selected:data-hovered:bg-primary-hover`. |
| `field-tint` | `bg-input/` | A translucent field under a placeholder is measured on every surface that holds the field, popovers and dialogs included, or replaced by `bg-background`. |
| `mixed-roles` | `color-mix` | Use a role with an opacity, such as `hover:bg-secondary/80`. A stock class that mixes two roles and adds no color may be allowed by its exact text instead. |
| `shadowed-parameter` | `(className, className)` | A render callback whose parameter repeats an outer prop's name, such as `className` or `children`, trips a shadowing lint where the project has one. Rename the parameter. |
| `unused-import` | `bun run lint` | Remove it. Seen in the label and the alert-dialog. |
| `tailwind-source` | `@source` | Tailwind generates no CSS, and says nothing, for a package that no `@source` line of `packages/ui/src/styles/globals.css` covers. The stylesheet covers `packages/ui/src` and `apps/`; every other package that writes classes needs a line. Source: `mori://shinzui/kansoku-ui/okf/friction-log/concepts/FRIC-3`. |

The `alpha-text`, `field-tint`, `mixed-roles` and `shadowed-parameter` entries come from `mori://shinzui/kasane/plans/7-publish-the-form-controls-through-the-registry`, `mori://shinzui/kasane/plans/8-publish-the-overlay-components-through-the-registry` and `mori://shinzui/kasane/plans/9-publish-the-layout-and-navigation-components-through-the-registry`.

Nothing in the gate reports `dark-utilities`, `alpha-text`, `primary-text`, `primary-hover`, `faint-focus`, `selected-edge`, `state-order` or `field-tint`, so search for them.

## By component

### `scrim`: dialog, alert-dialog, sheet

The backdrop is `bg-black/10`, a raw color that the lint rejects. Use the role `scrim` with an opacity, such as `bg-scrim/50`: the role itself is opaque. Add the role to the tokens when the system has none. Source: `mori://shinzui/hiroba/okf/friction-log/concepts/FRIC-4`.

### `sidebar-active`: sidebar

Search for `data-active={isActive}`. An inactive item renders `data-active="false"`, and a `data-active:` variant that tests only for the attribute makes every item look current. The variant in the stylesheet of shadcn 4.24.1 leaves out the value false, and a selector written by hand does not. Write `data-active={isActive || undefined}` in all four places, which is right with either. Source: `mori://shinzui/hiroba/okf/friction-log/concepts/FRIC-5`.

### `switch-label-in-track`: switch

The root is the track and renders its children inside it, so a labelled switch overflows and shows no track. Make the root the label row and give the track an element of its own, styled from the root's state:

```tsx
<SwitchPrimitive
  data-slot="switch"
  data-size={size}
  className={composeRenderProps(className, (custom) =>
    cn("group/switch inline-flex items-center gap-2 …", custom),
  )}
  {...props}
>
  {composeRenderProps(children, (label) => (
    <>
      <span data-slot="switch-track" className="shrink-0 bg-input group-data-selected/switch:bg-primary group-data-focus-visible/switch:ring-3 …">
        <span data-slot="switch-thumb" className="block transition-transform group-data-selected/switch:translate-x-… " />
      </span>
      {label}
    </>
  ))}
</SwitchPrimitive>
```

Move the size, border, focus, invalid and selected classes from the root to the track, each rewritten with the `group-data-…/switch:` form. Source: `mori://shinzui/hanmoto-ui/okf/friction-log/concepts/FRIC-2`.

### `checkbox-label-in-box`: checkbox

The same defect: the root is the box, and a label shows as a few clipped letters. Make the root the row and `checkbox-indicator` the box, with the `group-data-…/checkbox:` form. Show a minus icon while the state is indeterminate. Source: `mori://shinzui/en-ui/okf/friction-log/concepts/FRIC-1`.

React Aria marks its one-piece `Switch`, `Checkbox` and `Radio` as deprecated from 1.23, in favor of `SwitchField` with `SwitchButton` and their like. The stock files still use the old ones. Stay with them until the stock file moves, unless the control needs a description or an error of its own.

### `table-composition`: table

React Aria's table is a collection, and it throws during server rendering when it is composed like an HTML table. Put the columns directly in the table header with no row around them, keep a caption outside the table, give the table an `aria-label`, and mark one column `isRowHeader`. Show this in the component's examples, because callers copy them. Source: `mori://shinzui/mori-ui/okf/friction-log/concepts/FRIC-1`.

### Shorter entries

| Identifier | Component | Correction |
| --- | --- | --- |
| `base-ui-drawer` | drawer | It is built on another primitive library. Do not add it. Use the sheet. |
| `theme-import` | sonner | It imports `next-themes`. Use `useTheme` from `<scope>/ui/components/theme-provider`. |
| `raw-white` | slider | `bg-white` on the thumb becomes `bg-background`. |
| `inline-style` | progress, tooltip, chart, code-block | A style for a static value becomes a class. A computed length may stay, with a reason on the line. |
| `unknown-class` | sonner, input-otp | A class that no stylesheet defines is removed. |
| `effect-state` | carousel, use-mobile | State set inside an effect is derived, or read through `useSyncExternalStore`. |
