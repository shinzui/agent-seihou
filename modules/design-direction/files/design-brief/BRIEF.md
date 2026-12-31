# Brief: one surface

## 1. Decide what is already true

- **A change inside an existing surface** inherits that surface. It needs no new brief. Say so and stop.
- **A new surface in a project with a `DESIGN.md`**, or with coherent interface code, takes its direction from that system.
- **A project whose code has a visual identity but no `DESIGN.md`** goes through document mode first. A missing file never erases an identity the code already has.
- **A project with neither** has no visual authority. The brief says so.

## 2. Settle the kind

Decide by what the person on the surface is doing: completing a task is operate, reading is read, deciding is persuade.

## 3. Ask two or three questions

Choose them by kind, and skip any that the repository answers.

| Kind | Ask |
| --- | --- |
| Operate | What is the task? What information does it need? Which states matter? How often is it done, and under what constraints? |
| Read | Who reads it, and what did they come to learn? How long and how structured is the content? What do they do next? |
| Persuade | Who decides? What must they come to believe? What proof exists? What is the one action asked of them? |

When no one can answer, write the brief from the sources and put the questions under Open questions.

## 4. Write the brief

When the project has a `designs` bundle, follow [BUNDLE.md](BUNDLE.md) instead of this step, and write nothing under `docs/design/briefs/`.

Otherwise write `docs/design/briefs/<slug>.md` with the nine sections that `CONTEXT.md` defines, in its order, and with no other heading at their level.

- **Surface** says where it lives in the code, or where it will.
- **Audience and job** states the job in one sentence.
- **Content and states** is an inventory of the real content, never placeholder text. It names the states to design, including empty, loading, error and the longest plausible content.
- **Direction** holds the direction contract.
- **Status** is proposed. Set it to confirmed only on the user's word, with the date.

## 5. Make the contract a set of decisions

The six blocks of the contract read as decisions that a builder can follow.

- **Thesis**: one sentence on what the surface is for and what makes it specific to this product.
- **First view**: what a person sees before scrolling or acting.
- **Structure**: the order of what follows, and what is primary.
- **System**: the tokens, components and existing patterns that carry the design, and what is new, if anything.
- **States**: the ones that decide whether the design works.
- **Avoid**: what would make the result wrong.

A block such as "clean and modern" is a mood. It means the direction is not decided yet.

Match the invention to the kind. On operate and read surfaces, familiarity is the goal: derive the direction from the system, use standard controls, and propose nothing unusual without a stated reason. On a persuade surface, the brief may outline two or three directions, and it suggests the `design-explore` skill when the user wants to see them.

Write no interface code. A build that starts from a proposed brief says so in its report.

## Before you finish

| Search for | Then check |
| --- | --- |
| `git status --short` | It shows the brief and nothing else of yours. In a `designs` bundle, use the table in `BUNDLE.md`. |
| `clean`, `modern`, `delightful` | A decision replaces the mood. |
| `lorem`, `placeholder` | The inventory holds real content. |
| `confirmed` | The user said so. |
