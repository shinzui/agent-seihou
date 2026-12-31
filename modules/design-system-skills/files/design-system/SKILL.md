---
name: design-system
description: "Change or use a design system built on design tokens, React Aria Components and the shadcn React Aria base: add or change a token, add or refresh a component, release the tokens package and the component registry, or sync a consuming application. Use when a task adds a design value, edits a file under packages/ui/src/components, or pulls design-system updates."
argument-hint: "<tokens|component|release|consume> [what to add or change]"
user-invocable: true
---

# Design system

This skill adds and changes design tokens and components, releases them, and brings them into the applications that use them. Use it whenever an interface needs a color, a value, a variant or a component that does not exist yet, and whenever a project takes an update of its design system.

## What this changes

The skill writes files: token sources, component files with their examples and tests, lint contracts, the registry configuration, and in a consumer whatever the synchronization installs. It runs the builds that regenerate output. It commits, tags and pushes nothing unless the user asks.

## Before the first change

1. Find the role of this repository:

   | The repository has | Role | It |
   | --- | --- | --- |
   | `tokens/` and `scripts/registry/` | Author | Owns a design system and publishes it |
   | `tokens/` and no `scripts/registry/` | Standalone | Owns tokens and components for its own use |
   | `vendor/<prefix>.source.json` and no `tokens/` | Consumer | Uses a design system that another repository owns |

2. Read the project's `DESIGN.md` when it has one. Its section Where it lives gives the paths.
3. Read [CONTRACT.md](CONTRACT.md) before any mode. It holds the layers, the names, the file map and the scripts that every mode relies on.
4. Read [FLOOR.md](../design/FLOOR.md) before the first edit of component code in a session, if you have not already.

## Choose the mode

| Mode | Question it answers | Roles |
| --- | --- | --- |
| Tokens | Which value should exist, and is it legible? | Author, standalone |
| Component | How does a component enter the system or change in it? | Author, standalone |
| Release | How do consumers get what changed? | Author |
| Consume | How does this application take an update, or ask for something? | Consumer |

- Read [MODE-TOKENS.md](MODE-TOKENS.md) for a color, a role, a size, a duration, a radius, a shadow, a contrast failure or a rebrand.
- Read [MODE-COMPONENT.md](MODE-COMPONENT.md) to add, refresh, correct or extend a component or a variant. It sends you to the list of known upstream defects.
- Read [MODE-RELEASE.md](MODE-RELEASE.md) when the user says release, publish, version or registry, and when the packed tokens changed.
- Read [MODE-CONSUME.md](MODE-CONSUME.md) in a consumer, for every request.

A request for a new token or component in a consumer is not refused and not built locally. It goes through the request procedure of the consume mode.

A request can need two modes. A component whose colors have no pairing needs the tokens mode as well, and a change that consumers wait for ends in the release mode. Finish the first before you start the second.

## Rules in every mode

- **Generated files are never edited.** That is everything under `packages/tokens/generated/`, `registry.json`, and the built items under `apps/docs/public/`. Change the source and rebuild.
- **Managed files are changed upstream.** The token build, the lint base, `base.css` and the registry and synchronization scripts belong to the modules that generated them. A local edit survives an update and makes this project differ from every other one. Propose the change upstream instead.
- **A component uses roles**, never a palette step or a literal value.
- **Nothing is weakened to make a check pass.** Do not edit a threshold, delete a pairing, add an exception, or disable a lint rule on a line unless the user approved it, and then the reason stands beside it.
- **No token exists only to match a mockup.** Use the nearest existing one. Ask when that moves a length by more than two pixels, or puts a color on another palette step.
- **Done means checked.** Run `just check`, or `bun run typecheck`, `bun run lint` and `bun run test` where the project has no `justfile`. Say of each step that needs the network whether it ran.

## Report

Say in this order: what changed, as source files; which generated files were rebuilt; the measured ratio of every pairing you added or moved; each check with its result; and what is left for the user, such as a commit or a release. Report a step you skipped as skipped.

The sources behind this skill are listed in [ATTRIBUTION.md](ATTRIBUTION.md).
