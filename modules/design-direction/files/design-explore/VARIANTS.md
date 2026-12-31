# Compare variants of one surface

## Choose what differs

Build three variants, or five when the user asks for more. They differ on **one named axis**, stated before anything is built: structure, density, emphasis, typography or voice. When variants differ on several axes at once, nobody can tell which difference they are reacting to.

Name each variant for its direction, such as "table first" or "summary first". Never number them.

Each variant:

- works completely, with realistic content and the states that matter;
- uses only the tokens and components the project already has;
- meets [FLOOR.md](../design/FLOOR.md) and every escalation trigger in [REPORT.md](../design/REPORT.md).

Describe a variant that needs a new token or component in words, and do not build it. Send the request to the `design-system` skill, if it is installed.

## Set up

1. Make Git ignore the exploration in this checkout only, before you create any file. This changes no tracked file. The first command prints the path of the local ignore file, which differs in a linked worktree. Append the line there, unless the file already has it:

   ```bash
   git rev-parse --git-path info/exclude
   echo '**/__explore__/' >> <the path it printed>
   ```

   When you are not allowed to write there, go on, and give the user that command with the path filled in at the top of your report. Until they run it, `git add .` would stage the exploration.

2. Create `__explore__/<slug>/` inside the `src` directory of the application or package that owns the surface. It holds three files:
   - `variants.tsx` exports each variant by name;
   - `picker.tsx` and `picker.css` are the two blocks of `PICKER.md`, copied exactly.

3. Make **one edit** to the real page. Wrap the region being explored, so that the chosen variant renders in its place and the original renders when none is chosen:

   ```tsx
   const names = ["table first", "summary first", "empty first"];
   const variant = useExploreVariant(names);

   {variant === "table first" ? <TableFirst /> : variant === "summary first" ? <SummaryFirst /> : variant === "empty first" ? <EmptyFirst /> : <Original />}
   <ExplorePicker variants={names} />
   ```

   Render `ExplorePicker` near the top of the page's tree. Inside an element with a transform or a container query, it would be fixed to that element and not to the window.

The variants render in the real page at full size, one at a time, and switching is instant. The URL parameter `__variant` holds the choice, so a variant can be linked and reloaded.

## Show them

Give the address of each variant, and the keys: left and right to switch, `H` to hide the bar. When you have a browser, load each one and look before you report.

Say what each variant gains and what it gives up along the axis. Name no favourite unless the user asks for one.

End with the two commands that close the exploration, `keep <name>` and `discard`.

## `keep <name>`

1. Move the variant's code into the real component or page, under a name that fits the code around it.
2. Delete the `__explore__/<slug>/` directory.
3. Revert the wrapping edit, so that no import of the picker remains.
4. Run `just check` when the project has a `justfile` with a `check` recipe. Otherwise say that no gate was run.

## `discard`

Delete the directory, and revert the wrapping edit. Revert only your own edit: when the page held other uncommitted changes, they stay.

## Before you finish

| Search for | Then check |
| --- | --- |
| `git status --short` | Nothing under `__explore__` is listed. After `discard`, the page is as you found it. |
| `__explore__`, `ExplorePicker` | After `keep` and `discard`, no source file contains them. |
| `find . -name __explore__ -not -path '*/node_modules/*'` | After `keep` and `discard`, only another exploration that is still open remains. |
