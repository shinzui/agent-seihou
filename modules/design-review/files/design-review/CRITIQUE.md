# Critique: is it good to use?

A critique judges usability. Do the walk and the scoring before you read any lint or conformance result, so that mechanical findings do not anchor the judgment. Look at the running interface when you can, and say when you could not.

Name one real task before starting, such as "pay the oldest open invoice".

## 1. Walk the task as two or three people

Choose by the kind of surface, and add any user that `PRODUCT.md` describes. A walk yields findings, not a score.

- **The all-day operator** does the core task many times a day from the keyboard. Stalls when focus lands in the wrong place, a shortcut is missing, or a dialog interrupts a routine step.
- **The first-timer** has never seen this screen and gives it a few seconds. Stalls when the purpose is unclear, two actions look equally important, or a term is unexplained.
- **The listener** uses a screen reader, so names, landmarks and announcements are the interface. Stalls at an unnamed control, a silent change, or a heading order that hides the structure.
- **The returner** comes back after an interruption. Stalls when the screen does not show what was done, what is left, or whether anything was saved.
- **The one-handed phone user** is on a slow connection. Stalls at a small target, a layout that jumps, or a wait with no sign of progress.
- **The careless typist** pastes too much, submits twice and goes back. Stalls when input is lost, an error blames without helping, or an action runs twice.

Operate surfaces: the operator, and the returner or the typist. Read surfaces: the first-timer and the listener. Persuade surfaces: the first-timer and the phone user.

## 2. Score ten heuristics

Give each of Jakob Nielsen's ten heuristics 0 to 4:

- 0: it fails in a way that stops the main task.
- 1: it fails in several places a user will meet.
- 2: it holds, with friction a user will notice.
- 3: it holds, with small gaps.
- 4: no gap was found, and you name the evidence you inspected.

| Heuristic | Ask |
| --- | --- |
| Visibility of system status | After every action, does the screen show within a moment that it was received? Does a pending button keep its label? |
| Match with the real world | Do labels use the user's nouns, and does the order of fields follow how they think of the task? |
| User control and freedom | Can they cancel, go back and undo without losing what they typed? |
| Consistency and standards | Does one action look, read and sit the same everywhere, using the package's own components? |
| Error prevention | Do constraints, defaults and formats stop a mistake before the submit? |
| Recognition over recall | Is what they need visible here, instead of remembered from another screen? |
| Flexibility and efficiency | Is there a fast path for frequent use: keyboard, bulk action, saved filter? |
| Aesthetic and minimalist design | Does every element serve the task, and is one thing dominant? |
| Recovery from errors | Does each error say what happened and what to do, beside its cause? |
| Help and documentation | Is an explanation available at the point where a question arises? |

Every score below 4 names the findings that would earn the next point. On a read or persuade surface, mark a heuristic that does not apply as not applicable, and take the total out of the rest.

The result is a share of the applicable maximum, with a word: strong at 85 percent or more, sound at 65, uneven at 45, weak below. Any high finding caps the word at uneven.

## 3. Count the load

Answer yes or no:

1. One action is visually dominant in each view.
2. No decision point shows more than about five choices without grouping.
3. Related controls are grouped, and groups are separated.
4. Nothing must be remembered from an earlier screen.
5. Rare and advanced options appear on demand.
6. The same action has the same name and place everywhere.
7. Fields have a default or an example where one exists.
8. Feedback appears where the user is already looking.

Zero or one "no" is low load, two or three is moderate, and four or more is heavy.

## 4. Report

Then read the lint and conformance results. Give the findings first, in plain words and in the shared table, and the scores after. Save the critique as a snapshot, with one line that compares its total with the previous critique of the same target.
