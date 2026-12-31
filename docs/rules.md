# Rules and decisions

What is settled. "She" is the designer, Jiumaru; dates are month/day of 2026. To-dos are not kept
here.

## Art

- **A missing drawing: ask her.** Never draw, generate or borrow art in its place.
- She reviewed every component and icon on 12/23. Ask her to look only at new and changed ones.
- The character's rights are hers. No stamp will be drawn, Progress is not redrawn, and the site
  needs no more illustrations (12/29).
- **Names**: the library is JIUMARU UI, her mascot is Jiumaru, a second character is Maomaru (also
  the engineer's credit).

## Looks and behaviour

### Colour, type, line

- Default theme: black and white, roughness 3, focus `#6892ee`. Backgrounds are `#f5f5f5` and
  `#1a1a1a`, never `#ffffff` or `#121212` (12/25). The scrollbar stays light grey on any theme.
- **Yellow highlighter appears in one place per screen.** Among components only the current page of
  Navigation Menu uses it. The footer's sticky note may have two yellow things (12/29).
- The highlighter colour is a CSS variable. The two black tapes (dotted, solid) invert in dark mode;
  tape colour is not open to change.
- **Fonts**: titles and body differ. Titles: Chinese 辰宇落雁體, Japanese Yusei Magic, Korean Gamja
  Flower, English Shantell Sans. Body: LXGW WenKai Mono TC, Klee One, Gowun Dodum, Shantell Sans.
  Letter spacing: Chinese 0.05em, Japanese 0.02em, Korean none. The package neither bundles fonts nor
  loads them all.
- Roughness may be mixed on one site; default 3, with a "whole site at 1" setting.
- Keep these as drawn: the focus frame's size (it animates in and disappears at once), the small dot
  at the end of the input underline, the thin slider line, Dialog's × and screws, the uneven button
  padding that makes text look centred.

### Hover and selection

- Buttons get the three spark strokes, and so do links that look like buttons
  (`apps/docs/components/button-link.tsx`). Left-pointing buttons spark at the top left
  (`data-spark="left"`, or `sparkLeft` on `ButtonLink`). Sparks may touch the Calendar frame.
- Toolbar and Toggle get a light grey fill. Menus, Select, Command, table rows, Menubar, Tabs and
  Sidebar use the light grey hand-drawn rounded fill (`selected.css`); the selected item is the same
  fill a shade darker. Things that turn yellow when pressed hover in grey highlighter.
- Tooltips appear at once, with no delay or fade.

### Components

- The primary button goes furthest right, cancel and later to its left; card, form and dialog buttons
  align right (`CardFooter` default). A destructive button goes on the right in a confirm dialog and
  on the left on an ordinary page.
- An icon that says what something is goes before the text; what happens, or a status, goes after.
- **Toast only when the action shows no visible result** (none for copy, download or reset; a failed
  copy does get one, and selects the text). One style: near-black with white text, no visible border,
  only the icon red on error; `--sk-toast-bg` and `--sk-toast-ink`. Show ordinary errors where they
  happen.
- Tinted Alert: frame and icon take the colour, text stays black.
- Form errors: frame and message turn red, the label keeps its colour.
- Button loading: the spinner covers the text and the width stays.
- Drawer is full width or height from all four sides, with a line only on the side that slides in and
  no pins; from the bottom it has a light grey handle.
- Combobox keeps its arrow; a pure search box may drop it (`showTrigger={false}`).
- Open Select: the arrow turns 180° and the shadow swaps to her upward one.
- Number Field: the focus frame wraps only the number.
- Date range: the third press starts a new range, the fourth ends it; two months side by side, one on
  phones.
- A slider marks the selected part with her thicker line.
- Avatar is a circle at every roughness; the third stroke is her second circle turned half way
  round. The square with a folded corner is `variant="sticker"`, with one roughness for now (12/31).
- Sticky note: 1 is her open drawing, 2 and 3 are what 1 and 2 were.
- Kbd: 1 the frame, 2 strokes on its side, 3 the top filled in black.
- Popover's arrow is made from her `diamond-1`; a Venn diagram's sets are her circle, gap included.
- With reduced motion, Progress's small drawing turns slowly and its pattern stops.
- Carousel images get the drawn frame by wrapping each in `Card`.
- Decoration: tape and sticky notes, one or two on a screen, never over content.
- Sizes (button height, font size, card padding, form spacing) are CSS variables in
  `packages/core/src/tokens.css`. A card keeps its frame from 24×24 to 1000×500; a border radius does
  not round the drawn corners; buttons look right at 24–44 px tall and grow heavy from about 80 px.

### Charts and diagrams

- `d3-scale` and our own SVG, since the drawings cannot go on canvas. No dual y-axes.
- Target line: long-short dashes from her line, black by default, name and number beside it.
- A dot shape means the same everywhere. Solid: a moment or record. Two hollow rings: an ending or
  merge. Hollow circle: optional or not the original. Square or triangle: only to tell data apart.
  Cross: cancelled or failed. Colour is ink unless "which belong together" cannot be read from
  position and shape; then ink, blue, yellow, green, red from the theme.
- Lines that turn at a right angle meet without crossing; rounded turns are for Mindmap and GitGraph.
- Gantt: names in the middle of their bars (beside a short one), light grey behind every other
  section, a faint line under each date. XY Chart: bars and lines share one scale.
- The heatmap is framed squares.
- A new chart states its question in `apps/docs/components/chart-wall.tsx`.

## Icons

- Component art is hand-drawn; some icons are hand-drawn and the rest built on Lucide with AI help in
  her style, so they are "hand-drawn style". The Icons page says so. The GitHub mark is Simple Icons.
- Each new icon gets search words in four languages in `apps/docs/lib/icon-words.json`. A failed
  search always suggests three.

## Docs site

- No full stops. Chinese copy uses spaces instead of commas.
- On the home page, don't spell features out or crowd it with components; align both ends of each
  row. Charts and Mermaid are one banner there (`apps/storybook/scripts/make-home-banner.mjs`). The
  opening animation plays once per visit.
- Not found, crash, no results: the chick with a speech bubble, short words saying how to fix it,
  ending in "啾！"; no "404".
- Only page titles, h1, h2 and the name use the title font; Chinese body text uses the proportional
  LXGW WenKai TC (components stay Mono). English titles are weight 500.
- The Chinese title font holds only the characters titles use: after a title with new ones, build,
  then run `apps/docs/scripts/subset-title-font.py`.
- Theme editor: six colours and no preset palettes; fonts per language, roughness and control height.
  Only the preview changes, and settings survive a reload.
- Korean is Claude's, checked with the language-audit skill.
- A page that takes more than 0.3 s gives way, under the header, to the Progress bar in the middle
  and a big Jiumaru stepping on the spot over it; a quick one shows nothing (12/31).
- No "Coming soon". No collaboration page or merchandise yet; one note in the footer.
- Domain `jiumaru.com`, the library at `ui.jiumaru.com`.

## License

[LICENSE](../LICENSE) is the text. In short: free, commercial use included, with the visible credit
"JIUMARU UI, drawings by Jiumaru, code by Maomaru"; a one-time payment removes the credit (by email).
The set may not be sold, the drawings not used on their own or for AI training, the mascot not used
as someone's logo.

## Known limits

- Mermaid (`packages/mermaid`): common syntax only, `classDef`, `style` and
  `linkStyle` set colours and nothing else, no CDN script build. Lines are our own right angles and can cross
  or run along each other in large diagrams (100 boxes draw quickly, 12/29).
- The rough-1-only CSS (`@jiumaru-ui/core/rough-1/`) is verified with Vite, not yet with Next.js.
- The home page on a simulated slow phone: LCP about 7 s (3.1 s at best), slower since `4659c7a`,
  though it also reached 8–10 s before. Lower sections already use `content-visibility`; letting the
  font sheet load later was not adopted (the fallback font shows first). The charts and
  the diagram there became two pictures (12/29); measure again. Numbers come from the `Lighthouse` workflow (`/zh-Hant`,
  median of three).
- Page prefetches are redirected once: Cloudflare answers a `$` in Next's file names with a 307 to
  `%24` (about 0.1 s, in the background; measured 12/31). Clicking a link is not affected. Only a
  Worker script in front of the assets would remove it.
- Versions: add Changesets once releases are frequent or outside pull requests arrive.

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

The docs site is at <http://localhost:3457> (**she mostly looks here**). For one component's states,
run `pnpm storybook` (<http://localhost:6006>).

| To change                 | Where                                                 |
| ------------------------- | ----------------------------------------------------- |
| Component drawings        | `packages/core/assets/*.svg`                          |
| Which drawing goes where  | `packages/core/scripts/build-css.mjs`                 |
| Position, spacing, colour | `packages/core/src/*.css`                             |
| Icons                     | `packages/icons/assets/<name>.svg`, `-thin`, `-thick` |
| Words in the demos        | `apps/docs/lib/demo-words.json`                       |

Export new drawings the same way as the existing ones (traced SVG): in component drawings 16 viewBox
units are 1px on screen; icons use `viewBox="0 0 384 384"`, one file per weight. Run `pnpm build`
again afterwards.
