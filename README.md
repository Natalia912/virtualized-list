# virtualized-list

Lightweight React example demonstrating manual list virtualization for large lists (10k items).

## Problem

Rendering 10,000 DOM nodes at once creates a significant initial render cost and UI lag. The app generates users synchronously which exposes the render bottleneck in React.

## Goals

- Provide a minimal, dependency-free example of windowed list virtualization.
- Keep the component API simple so the pattern is easy to reuse in other projects.
- Show measurable performance improvements.

## Approach (high level)

The app implements a windowing strategy:

- Use a spacer element with height = `totalItems * ITEM_HEIGHT` so the scrollbar remains accurate.
- Track the viewport `scrollTop` and `clientHeight`.
- Compute a `startIndex` and `endIndex` for the visible window (plus an `OVERSCAN` buffer).
- Render only that slice of items; each row is absolutely positioned with `top = index * ITEM_HEIGHT`.

This reduces the number of mounted DOM nodes from 10k to just the visible ones (typically a few dozen), dramatically improving rendering speed.

## Performance

- Before virtualization: initial render could take >1s for 10k nodes.
  ![Screenshot of React Dev Tools showcasing App render time over 1s](public/image.png)
- After virtualization: the visible render cost drops to tens of milliseconds.
  ![Screenshot of React Dev Tools showcasing App render time over 50ms](public/image-2.png)

## Installation

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open http://localhost:5173 (Vite default) to view the app.
