# Modern CSS

Checked on 2026-12-30 against `web-features` 3.51.0. This file decides which CSS features to use and under what condition. Look a feature up here instead of trusting memory, and check its Baseline status again when a decision depends on a date that has passed.

## Policy

- **Widely available**: use it freely, and prefer it to the older technique.
- **Newly available**: use it as progressive enhancement. The interface must work and look acceptable without it.
- **Limited**: use it only as an enhancement inside `@supports`, and never for anything a task depends on. A single declaration that other browsers drop without harm, such as `text-wrap: pretty`, needs no wrapper.

Two limits hold whatever the status. Platform overlays and anchor positioning are for cases that React Aria Components does not cover. A scroll-driven effect is decoration only, and its content is visible without it.

When you choose a feature, name its tier, and for the second and third tiers say what happens without it.

## Features

| Feature | Use it for, and what it replaces | Tier | Checked |
| --- | --- | --- | --- |
| Nesting | Related selectors; replaces a preprocessor | Widely | 2026-12-30 |
| Cascade layers | Order of precedence; replaces specificity battles | Widely | 2026-12-30 |
| `@scope` | Styles bounded to a subtree; replaces long prefixes | Newly | 2026-12-30 |
| `:has()` | Styling a parent by its content; replaces a class toggled by script | Widely | 2026-12-30 |
| `:is()`, `:where()` | Grouped selectors; `:where()` adds no specificity | Widely | 2026-12-30 |
| Container size queries | A component's own layout; replaces viewport breakpoints | Widely | 2026-12-30 |
| Container style queries | Styling by an inherited custom property | Newly | 2026-12-30 |
| Subgrid | Aligning parts across sibling cards or rows | Widely | 2026-12-30 |
| Logical properties | Every inline and block edge; replaces left and right | Widely | 2026-12-30 |
| `aspect-ratio` | Reserving media space; replaces padding tricks | Widely | 2026-12-30 |
| Flexbox `gap` | Space between siblings; replaces margins | Widely | 2026-12-30 |
| `oklch()`, `oklab()` | Authoring ramps and mixing colors | Widely | 2026-12-30 |
| `color-mix()` | A transient state layer from two roles | Widely | 2026-12-30 |
| Relative color syntax | Deriving a color; token source only | Newly | 2026-12-30 |
| `light-dark()` | One declaration per role; replaces a second block of dark values | Widely | 2026-12-30 |
| `color-scheme` | Native controls and scrollbars in the right scheme | Widely | 2026-12-30 |
| `accent-color` | Tinting a native control RAC does not cover | Limited | 2026-12-30 |
| `text-wrap: balance` | Headings; replaces manual line breaks | Widely | 2026-12-30 |
| `text-wrap: pretty` | Paragraphs; avoids a last line of one word | Limited | 2026-12-30 |
| `text-box` | Optical centering of a label; replaces uneven padding | Newly | 2026-12-30 |
| `font-variant-numeric` | Tabular numerals | Widely | 2026-12-30 |
| `text-underline-offset` | Readable underlines; replaces a border | Widely | 2026-12-30 |
| `hanging-punctuation` | Quotation marks outside the edge of prose | Limited | 2026-12-30 |
| `dvh`, `svh`, `lvh` | Full-height layouts; replaces `100vh` | Widely | 2026-12-30 |
| `scrollbar-gutter` | A page that does not shift when a scrollbar appears | Newly | 2026-12-30 |
| `overscroll-behavior` | An inner scroller that does not move the page | Limited | 2026-12-30 |
| Scroll snap | A horizontal scroller; replaces a carousel script | Widely | 2026-12-30 |
| `content-visibility` | Skipping the rendering of long offscreen sections | Newly | 2026-12-30 |
| `field-sizing` | A text area that grows; replaces a resize script | Newly | 2026-12-30 |
| `overflow: clip` | Clipping without a scroll container | Widely | 2026-12-30 |
| `@starting-style` | Entrance on insertion; replaces a mount flag set by script | Newly | 2026-12-30 |
| `transition-behavior: allow-discrete` | Exit to `display: none`, together with the row above | Newly | 2026-12-30 |
| Animating a grid row from `0fr` to `1fr` | Expanding to a natural height; replaces measuring height in script | Widely | 2026-12-30 |
| `interpolate-size` | Animating to `auto` in one declaration | Limited | 2026-12-30 |
| `linear()` easing | A sampled curve | Widely | 2026-12-30 |
| Individual transforms | `translate`, `scale`, `rotate` with their own timing | Widely | 2026-12-30 |
| View transitions, same document | A shared element or a page state; replaces a layout-animation library | Newly | 2026-12-30 |
| View transitions, cross-document | Continuity between full page loads | Newly | 2026-12-30 |
| Scroll-driven animations | Progress and decoration tied to scroll | Newly | 2026-12-30 |
| `sibling-index()`, `sibling-count()` | A stagger; replaces an index passed from script | Newly | 2026-12-30 |
| `@property` | A typed custom property that can animate | Newly | 2026-12-30 |
| Popover API | A light overlay outside React only | Newly | 2026-12-30 |
| `dialog` | A modal outside React only | Widely | 2026-12-30 |
| Anchor positioning | Placement that RAC does not handle | Newly | 2026-12-30 |
| `inert` | Disabling a region while other content covers it | Widely | 2026-12-30 |
| `prefers-reduced-motion` | Removing movement | Widely | 2026-12-30 |
| `prefers-contrast` | Widening contrast | Widely | 2026-12-30 |
| `prefers-reduced-transparency` | Solid surfaces in place of translucent ones | Limited | 2026-12-30 |
| `forced-colors` | Boundaries that survive system colors | Widely | 2026-12-30 |
| `:focus-visible` | A focus ring for keyboard focus only | Widely | 2026-12-30 |
| `:user-invalid` | An error style after interaction, outside RAC fields | Widely | 2026-12-30 |

## Notes

- **Expanding a section to its natural height.** Animate a grid row from `0fr` to `1fr`, with `overflow: hidden` and `min-height: 0` on the child. That is widely available and needs no fallback. `interpolate-size: allow-keywords` is the shorter form and is limited, so put it inside `@supports` and let the section open at once elsewhere. Never measure the height in script.
- **Entering and leaving the page.** `@starting-style` with `allow-discrete` is for elements that RAC does not manage. On a RAC overlay use `data-entering` and `data-exiting`.
- **Safari and `overscroll-behavior`.** Treat containment as an improvement, not as the thing that keeps a page usable.

Tailwind engine: prefer the utility when one exists and maps to a token, and confirm its name in the documentation of the installed version.
