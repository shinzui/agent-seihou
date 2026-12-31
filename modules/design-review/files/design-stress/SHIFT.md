# Layout shift

Reserve the final size before the content arrives. Never hide, fade or delay content to mask a shift.

Movement that follows the person's own action is expected. A result that lands late after a click is still a shift.

## Measure

The second test in the spec records layout shifts for three seconds after load, and fails above a sum of 0.01. The Layout Instability interface exists only in Chromium, and it misses movement made with transforms, so measure there and still look.

The sources it names are the nodes that were pushed, not the node that arrived. Look just above the first source for the cause.

To measure a shift after an action, pass the action to `recordShifts` in the spec. Entries that follow recent input are listed and left out of the sum, so read the list as well.

## Causes and repairs

| Cause | Repair |
| --- | --- |
| A late web font | A fallback with adjusted metrics |
| An image or embed with no size | `width` and `height`, or an aspect ratio |
| Content inserted above existing content | Reserve its place, or insert below |
| A validation message with no line of its own | Reserve one line under the field |
| A skeleton with another size than the content | Build it from the same layout |
| A scrollbar that appears | `scrollbar-gutter: stable` on the root |
| A client-only render that first returns nothing | Render the same box on the server |
| A hover style that changes the size of the box | A transparent border in every state |
| A label whose width changes with its text | One grid cell that holds every label |
| A refetch that clears the content first | Keep the old content until the new one arrives |
