# Init: write `PRODUCT.md`

## 1. Scan, with no question yet

Read the README, the package manifests, the routes or pages, any specification or ADR, the project description in `mori.dhall`, and the strings a user sees. Note what is already established:

- the platform;
- the people who use the product, and the job it does for them;
- how it differs from the alternatives;
- the constraints it works under;
- any accessibility commitment.

## 2. Ask only what the scan left open

At most three questions in a round, and at most two rounds. A long list gets no answers, so choose the three that matter most and leave the rest in the file. Ask a question only when its answer changes what gets built:

- Who uses this, and how often?
- In what setting, and on what device?
- What does an error cost them?
- What must stay untouched?
- What would make a polished result feel wrong?

Do not ask about colors, typefaces, style, mood or visual references. Those answers belong in `DESIGN.md`, and they are better derived from the product than chosen in the abstract.

Say what you already know from the scan, so that the user corrects it instead of repeating it.

## 3. Write the file

Use the sections that `CONTEXT.md` names. Every statement comes from the scan or from an answer.

When no one is available to answer, write only what the scan supports, and close the file with a short list of open questions. Never invent users or positioning.

When `PRODUCT.md` already exists, update it section by section, show a summary of what changed, and keep everything the scan does not contradict.

The mode is complete when the file exists, each section has a source, and the file holds no color, typeface or spacing value.

## Before you finish

Search `PRODUCT.md`.

| Search for | Then check |
| --- | --- |
| `#` | It starts a heading, not a color. |
| `px`, `rem` | No size is stated. |
| `font-family`, `oklch(` | No visual value is stated. |
| `modern`, `intuitive`, `seamless` | A fact about the product replaces the adjective. |
