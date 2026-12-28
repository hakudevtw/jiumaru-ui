# Rules

Standing practice, not a to-do list. Why each was settled: [decisions](decisions.md).

## Changing the looks

- **A missing drawing: ask the designer.** Never draw, generate or borrow art in its place.
- **No full stops on the docs site.**
- **The primary button goes furthest right**, with cancel and later to its left. Buttons in cards,
  forms and dialogs align right as a row (`CardFooter` does by default).
- **Hover**:
  - Buttons get the three spark strokes. Links that look like buttons do too: use
    `apps/docs/components/button-link.tsx`.
  - On a left-pointing button the sparks sit on the left: `data-spark="left"` on a button,
    `sparkLeft` on `ButtonLink`.
  - Toolbar and Toggle get a light grey fill.
  - Menus, Select, Command, table rows, Menubar, Tabs and Sidebar use the light grey hand-drawn
    rounded fill (`selected.css`).
  - Things that turn yellow highlighter when pressed (the Navigation Menu row) hover in grey
    highlighter.
  - The selected item (current tab or sidebar page) is the same rounded fill, a shade darker.
- **Toast only when the action shows no visible result.** No toast for copy, download or reset; a
  failed copy does get one (`apps/docs/lib/copy.ts`).
- **One toast style**: dark with white text, only the icon turns red on error. Change the colours
  with `--sk-toast-bg` and `--sk-toast-ink`.
- **Default backgrounds** are `#f5f5f5` and `#1a1a1a`, never `#ffffff` or `#121212`.
- **Yellow highlighter appears in one place per screen.** Among components only the current page of
  Navigation Menu uses it.
- **The Chinese title font** holds only the characters titles use. After adding a title with new
  characters, build, then run `apps/docs/scripts/subset-title-font.py`.
- **The focus frame** animates in and disappears at once.
- **Charts**: no dual y-axes; use two charts.
- **Diagrams**: a dot shape means the same everywhere. Solid: a moment or record. Two hollow rings:
  an ending or merge. Hollow circle: optional or not the original. Square or triangle: only to tell
  data apart. Cross: cancelled or failed. Colour is ink unless "which belong together" cannot be read
  from position and shape; then ink, blue, yellow, green, red from the theme.
- On the home page, don't spell features out or crowd it with components, and align both ends of
  each row.
- The designer reviewed every component and icon on 12/23. Ask her to look only at new and changed
  ones.

## How far sizes go

Tried on 12/29. A card keeps its drawn frame from 24×24 to at least 1000×500. A border radius does not
round the drawn corners. A button looks right around its own heights (24–44 px); from about 80 px
tall the stretched lines grow heavy, and it does not get narrower than its padding.

## Running it and changing drawings

Needs Node 22.18+ or 24.11+, Google Chrome and pnpm 12 (with pnpm 10 on the machine, replace `pnpm`
with `npx -y pnpm@12.30.1`).

```bash
pnpm install
```

```bash
pnpm build
```

```bash
pnpm docs:dev
```

The docs site is at <http://localhost:3457> (**the designer mostly looks here**). For one
component's states, run `pnpm storybook` (<http://localhost:6006>).

| To change                 | Where                                                 |
| ------------------------- | ----------------------------------------------------- |
| Component drawings        | `packages/core/assets/*.svg`                          |
| Which drawing goes where  | `packages/core/scripts/build-css.mjs`                 |
| Position, spacing, colour | `packages/core/src/*.css`                             |
| Icons                     | `packages/icons/assets/<name>.svg`, `-thin`, `-thick` |
| Words in the demos        | `apps/docs/lib/demo-words.json`                       |

Export new drawings the same way as the existing ones (traced SVG): in component drawings 16
viewBox units are 1px on screen; icons use `viewBox="0 0 384 384"`, one file per weight. Run
`pnpm build` again afterwards.
