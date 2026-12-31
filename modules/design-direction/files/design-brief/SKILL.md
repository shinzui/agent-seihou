---
name: design-brief
description: "Establish or record design direction: write PRODUCT.md from the repository and a short interview, write a brief for one surface, write or refresh DESIGN.md from the real tokens and components, or turn a design correction into a recorded rule. Use before designing a new surface, when the design context files are missing or stale, or when the user corrects a design choice that should hold."
argument-hint: "<init|brief|document|learn> [surface or scope]"
user-invocable: true
---

# Design brief

This skill decides what an interface should be, and writes it down where every later session finds it. Use it before a new surface is designed, when the design context files are missing or stale, and when the user corrects a design choice that should hold.

Read [CONTEXT.md](../design/CONTEXT.md) before anything else. It owns the formats of the files named here.

## What this changes

The skill writes files and never commits. Each mode writes only what its row names:

| Mode | Question it answers | May write | Read |
| --- | --- | --- | --- |
| Init | What is this product, and for whom? | `PRODUCT.md` | `INIT.md` |
| Brief | What should this one surface be? | One file under `docs/design/briefs/`, or the surface's documents in a `designs` bundle | `BRIEF.md` |
| Document | What is the design system that exists? | `DESIGN.md` | `DOCUMENT.md` |
| Learn | What did this correction teach? | A rule in `DESIGN.md` | `LEARN.md` |

A change to the lint policy is proposed and not made. No mode writes interface code.

## Choose the mode

| The user says something like | Mode |
| --- | --- |
| "Set up the product context", "who is this for" | Init |
| "I'm adding a screen", "design a page for" | Brief |
| "Write down our design system", "DESIGN.md is out of date" | Document |
| "Remember that", "never do that again", after a correction | Learn |

- Read [INIT.md](INIT.md) when the mode is init, or when a brief needs a product fact and there is no `PRODUCT.md`.
- Read [BRIEF.md](BRIEF.md) when one surface needs a direction.
- Read [BUNDLE.md](BUNDLE.md) as well when the project has a `designs` bundle, which `CONTEXT.md` describes. Look for one before you write any brief.
- Read [DOCUMENT.md](DOCUMENT.md) when `DESIGN.md` is to be written or refreshed.
- Read [LEARN.md](LEARN.md) when a correction should become a rule, or when recorded rules should be pruned.

A request can need two modes. Run them one after the other, and say so.

## Rules in every mode

- **Scan before asking.** A question the repository answers wastes the user's attention.
- **Ask at most three questions in one reply**, the ones whose answers change most. Put the others under Open questions in the file, and only say that they are there.
- **Never ask for a visual value.** Derive it from the system, or name the decision that is missing.
- **Give every statement a source**: a file, or an answer. Leave out what has none. Name the sources in the reply, so that the file stays readable.
- **Never overwrite an existing context file silently.** Show what will change first.
- **Say plainly what was not established.** An open question is a result.
- **When no one can answer**, write what the sources support, and list the rest as open questions.

## Before you reply

Name the file you wrote, the sources you used, and what is still open. Run the checks at the end of the mode's file first.

The sources behind this skill are listed in [ATTRIBUTION.md](ATTRIBUTION.md).
