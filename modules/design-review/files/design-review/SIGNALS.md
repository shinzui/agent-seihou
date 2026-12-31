# Signals a change removed

A deleted line can break something that no new line shows. Search the removed side of the diff for these families.

| Family | Search for | Owner |
| --- | --- | --- |
| Names and descriptions | `aria-label`, `aria-labelledby`, `aria-describedby`, `alt=`, `<Label`, `slot="description"`, `FieldError` | `design-a11y` |
| Semantics | A native element or component replaced by a `div` or `span`, a removed `role`, `onPress` replaced by `onClick` | `design-a11y` |
| Focus | `focus-visible`, `outline`, `ring-`, `tabIndex`, `autoFocus` | `design-a11y` |
| Preferences | `prefers-reduced-motion`, `motion-safe`, `motion-reduce`, `prefers-contrast`, `forced-colors` | `design-a11y` |
| Direction and language | `ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `lang=`, `dir=` | `design-craft` |
| Text rendering | `text-wrap`, `text-balance`, `tabular-nums`, `truncate`, `line-clamp` | `design-craft` |
| Tokens | A role utility such as `bg-primary` replaced by a literal, a removed custom property | This skill |
| Strings | A deleted catalog entry, a string moved from the catalog into markup | `design-craft` |
| System structure | A deleted examples file, an edited lint contract, and on the added side a disable comment for a `shadcn/` rule | This skill |

Print the removed lines that match, with their files and hunk headers, which give the line numbers. Replace `HEAD` with the resolved range:

```bash
git diff -U0 HEAD -- '*.tsx' '*.jsx' '*.ts' '*.css' '*.html' '*.json' |
  grep -E '^(---|@@) |^-.*(aria-|alt=|role=|<Label|slot="description"|FieldError|onPress|focus-visible|outline|ring-|tabIndex|autoFocus|motion-safe|motion-reduce|prefers-|forced-colors|[" ](ms|me|ps|pe|start|end)-|lang=|dir=|text-wrap|text-balance|text-pretty|tabular-nums|truncate|line-clamp|(bg|text|border)-[a-z]|--[a-z])'
git diff -U0 HEAD | grep -E '^\+.*(oxlint|eslint)-disable.*shadcn/'
```

## A signal is a lead, not a finding

Check each lead against the new code for an equivalent replacement. These are equivalent:

- a visible `Label`, or visible text in the control, for an `aria-label`;
- a component-package control for a native element with a `role`;
- a component's own focus style for a local `ring-` class;
- the managed `base.css` for a local reduced-motion variant on a stock utility;
- `gap` on the parent for a logical margin;
- a component's variant for the role utilities it replaces.

A lead with no replacement is a regression. Give the line where it used to be, and the line where it is missing now.
