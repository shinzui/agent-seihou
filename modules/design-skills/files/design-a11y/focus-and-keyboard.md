# Focus and keyboard

Defer to RAC for keyboard navigation inside a widget, for focus containment and restoration in an overlay, and for dismissal by Escape. This file covers the rest.

## Visible focus

- Every focusable element shows a visible indicator on keyboard focus (2.4.7). Style it on `data-focus-visible` for a RAC component and on `:focus-visible` otherwise.
- Prefer a ring of 2 pixels with an offset of 2 pixels in the ring role. The managed `base.css` supplies one, so remove it only where the component draws its own.
- Never remove an outline without a replacement.
- A focused invalid field shows its ring in the error color.
- Focus is never hidden behind sticky chrome (2.4.11). Scroll padding equal to the header's height solves it.

## Order and movement

- Focus order follows source order (2.4.3). Change the source, not the tab index.
- Use only the tab index values 0 and -1.
- There is no keyboard trap (2.1.2). An embedded editor or map says how to leave it.
- Everything a pointer can do, a keyboard can do (2.1.1).
- Escape closes whatever opened last. Defer to RAC for its overlays, and match that for anything else that opens.

## Pages and routes

- A page with repeated navigation offers a way past it, such as a skip link that appears on focus (2.4.1).
- After a client-side route change, update the document title and move focus to the new main heading, or to the main landmark with a tab index of -1.
- When the focused element is deleted, move focus to the next item, or to the heading of the list.

## Shortcuts

A shortcut of a single character can be turned off or remapped (2.1.4), or it works only while its component has focus.

## A widget RAC does not provide

Follow the ARIA Authoring Practices pattern for it, and build it from RAC's hooks. Say in the report which pattern you followed.

## Before you finish

| Search for | Then check |
| --- | --- |
| `outline-none`, `outline-hidden` | A ring or outline in the ring role replaces it. |
| `tabIndex` | The value is 0 or -1, and the element needs it. |
| `onKeyDown` | RAC does not already handle this key for this widget. |
| `autoFocus` | It is in a dialog or a search page whose one purpose is that field. |
| `.focus()` | It answers something the person did. |
| `sticky`, `fixed` | Scroll padding keeps a focused element in view. |
| `useNavigate`, `router.navigate` | The title and the focus follow the route. |
