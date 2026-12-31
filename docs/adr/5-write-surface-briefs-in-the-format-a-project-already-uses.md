# ADR 5: Write surface briefs in the format a project already uses

Status: Accepted

Date: 2026-12-31

## Context

The skill `design-brief` wrote one Markdown file for each screen, in `docs/design/briefs/`, with nine fixed sections. `mori://shinzui/okf-profiles` publishes the profile `coordination.designs`, which some projects already use. It splits the same subject into three linked documents for each surface: a Design Brief, a Breadboard and a Detailed Design, in `docs/designs/<surface>/`. The reasons for the split are in ADR 19 of that project, at `docs/adr/0019-design-work-is-three-documents-per-surface.md`; its artifact-level URI is pending.

The design skills did not know the profile. In a project that uses it, they would have started a second set of briefs beside the first.

## Decision

A project has one place for surface decisions. When it has a `designs` bundle, the design skills read and write that bundle and never create `docs/design/briefs/`. When it has none, they write the short brief as before. No skill converts a project from one to the other or creates a bundle.

The direction contract keeps its six blocks in both formats. In a bundle it is the section Direction of `design.md`, because the profile keeps layout out of the brief.

`CONTEXT.md` says how to recognise a bundle and how the two formats correspond, so that every design skill can read either. `BUNDLE.md` of the skill `design-brief` holds the procedure for writing. Neither lists the profile's fields: the profile owns them, and the skill reads the project's own descriptor.

A skill writes only drafts. It records no review and no approval of its own.

## Consequences

A project that needs only a page or two is not asked for canonical jobs, viewers and handles.

In a bundle the skill stops when no canonical job fits the surface, because `okf` accepts a link to a job that does not exist.

A project that validates with `--strict` sees its check fail after the skill adds a document, until someone reviews it.

When the profile renames a document or a status, `CONTEXT.md` and `BUNDLE.md` need a release.

A project with its own skills named `design` or `design-brief` cannot also install these, because the names are fixed by [ADR 2](2-share-design-skill-protocol-files-through-the-design-skill.md).

## Evidence

Six trials with fresh agent sessions, five on a copy of a project with a bundle of twelve surfaces and one on a project without a bundle:

- A surface with a brief and a breadboard gained only `design.md`, and its earlier documents were unchanged.
- Two new surfaces that no recorded job covered ended with a proposed job and no file. After the user's answer, one of them went on to a brief, a breadboard and a design, all drafts, in a bundle that `okf validate` accepted.
- The skill `design`, asked about a surface, took its kind and direction from `design.md` and reported them as not confirmed.
- The project without a bundle received the short brief, with its nine sections.

`tests/design-direction.content.test.ts` keeps the links between the files and the rules on jobs, reviews and approval.
