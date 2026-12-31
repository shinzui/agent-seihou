# The picker

Write these two blocks exactly as they are, the first to `picker.tsx` and the second to `picker.css`. The styling ignores the design system on purpose, so that the bar never competes with the design under test. Do not fix it.

- The bar shows only in development.
- Left and right step through the variants and wrap. `H` hides the bar and shows it again.
- Pressing the current variant again shows the original.
- Below 480 pixels, the bar is a native select.

```tsx
import { useEffect, useState, useSyncExternalStore } from "react";
import "./picker.css";

const parameter = "__variant";
const changed = "__explore-change";

function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener(changed, notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener(changed, notify);
  };
}

const read = () => new URLSearchParams(window.location.search).get(parameter);

function choose(name: string | null) {
  const url = new URL(window.location.href);
  if (name === null) url.searchParams.delete(parameter);
  else url.searchParams.set(parameter, name);
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(changed));
}

export function useExploreVariant(variants: readonly string[]): string | null {
  const name = useSyncExternalStore(subscribe, read, () => null);
  return name !== null && variants.includes(name) ? name : null;
}

function isEditable(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.closest("input, select, textarea, [role=textbox]") !== null)
  );
}

export function ExplorePicker({ variants }: { variants: readonly string[] }) {
  return import.meta.env.DEV ? <Bar variants={variants} /> : null;
}

function Bar({ variants }: { variants: readonly string[] }) {
  const current = useExploreVariant(variants);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditable(event.target)) return;
      if (event.key.toLowerCase() === "h") {
        setHidden((value) => !value);
        return;
      }
      const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (step === 0 || variants.length === 0) return;
      event.preventDefault();
      const at = current === null ? (step === 1 ? -1 : 0) : variants.indexOf(current);
      choose(variants[(at + step + variants.length) % variants.length] ?? null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [variants, current]);

  if (hidden) return null;
  return (
    <div className="__explore-bar" role="group" aria-label="Design variants">
      {variants.map((name) => (
        <button
          key={name}
          type="button"
          className="__explore-button"
          aria-pressed={name === current}
          onClick={() => choose(name === current ? null : name)}
        >
          {name}
        </button>
      ))}
      <select
        className="__explore-select"
        aria-label="Design variant"
        value={current ?? ""}
        onChange={(event) => choose(event.target.value || null)}
      >
        <option value="">original</option>
        {variants.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>
    </div>
  );
}
```

```css
.__explore-bar {
  color-scheme: light dark;
  position: fixed;
  inset-block-end: 12px;
  inset-inline: 12px;
  z-index: 2147483647;
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  width: fit-content;
  max-width: calc(100% - 24px);
  margin-inline: auto;
  padding: 4px;
  border: 1px solid GrayText;
  border-radius: 8px;
  background: Canvas;
  color: CanvasText;
  font: 13px/1.4 system-ui, sans-serif;
}

.__explore-button,
.__explore-select {
  min-height: 32px;
  padding: 4px 12px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: ButtonFace;
  color: ButtonText;
  font: inherit;
  cursor: pointer;
}

.__explore-button[aria-pressed="true"] {
  background: CanvasText;
  color: Canvas;
}

.__explore-button:focus-visible,
.__explore-select:focus-visible {
  outline: 2px solid CanvasText;
  outline-offset: 2px;
}

.__explore-select {
  display: none;
}

@media (max-width: 479px) {
  .__explore-button {
    display: none;
  }
  .__explore-select {
    display: block;
  }
}
```
