# ADR 4: Record a component's origin and corrections in its own file

Status: Accepted

Date: 2026-12-30

## Context

A design system copies most of its components from the shadcn React Aria base and corrects them. The same upstream defects were found and corrected separately in four repositories, and each repository recorded its corrections somewhere else, such as in the plan that made them. Refreshing a component from upstream then meant finding out what had been changed and why.

A component also travels. A design system publishes it, and a consuming application receives a copy.

## Decision

A component file carries a comment that begins with `// Origin:`. It names the upstream item, the date it was fetched, the version of the tool, and the identifier of every correction applied, with a few words on any correction that only this system needs. The comment stands directly below the imports.

The corrections that any system on this base needs are one maintained list, the file `CORRECTIONS.md` of the skill `design-system`. Each entry has an identifier, a search that finds the defect, and the correction. `seihou update` delivers the list to every project. An entry is removed when upstream fixes the defect.

## Consequences

A refresh is a diff against a stated baseline, and a consumer can read what a component is without its design system's repository.

A defect found in one project is added to the list once and reaches the others. A correction that only one system needs stays out of the list.

The identifiers are referred to by component files in other repositories. Renaming one leaves those comments naming something that no longer exists.

The comment cannot stand at the top of the file, where a reader would look first: shadcn 4.24.1 drops a comment above the first import when it installs a file.

## Evidence

Two trials recorded in [`docs/plans/7-add-the-design-system-workflow-skill-for-tokens-components-and-consumers.md`](../plans/7-add-the-design-system-workflow-skill-for-tokens-components-and-consumers.md) added a Switch and a Checkbox with the corrections named in the file, and a synchronization into a consumer showed which position of the comment survives.
