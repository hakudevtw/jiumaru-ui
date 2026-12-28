# Roadmap

What cannot be finished right away, with no date. Nothing here blocks a release.

## Designer

- [ ] Visual design of the docs site: tell Claude what to adjust.
- [ ] Review the guidance text on the chart pages (when to use, labels, looks, habits by region).
- [ ] With reduced motion on, should Progress's little drawing keep turning (now slower) or stop?
- [ ] How to use the components well (when to add tape, how many decorations per screen, what not to
      combine). A skill for AI assistants needs these words.
- [ ] Tape and stickers on any component: how do position, count and size behave as the screen
      resizes? Should users be able to turn them off?

### Drawings that could be added (nothing depends on them)

- [ ] A small arrow from a popup to its button.
- [ ] Redraw Progress (her request, 12/28; the current one stays until then).
- [ ] A rough 3 frame for Sticky Note (now the same as 2).
- [ ] The line marking the selected range between a range slider's two thumbs.
- [ ] More spinners, for instance frame by frame (the mascot running, a pencil circling). All frames
      in one row, each the same size.
- [ ] Paper grain: a still paper texture.
- [ ] Stamp and PaperClip.
- [ ] Stepper: numbered circles (to do, current, done) and the connecting line.
- [ ] Kbd: now borrows the small button's drawing.
- [ ] "Drawing itself" animation for ticks and red pen marks: one layer per stroke, named in stroke
      order (1, 2, 3), exported from Procreate with "Share layers → PNG".
- [ ] Illustrations around the site (say a rabbit beside a component): few, never over content or
      code, each as its own file with a transparent background.
- [ ] Mermaid diagrams: on the docs site, Guides → Mermaid, press each yellow "Draft" button. Once a
      kind looks right, have Claude add its name to `FINISHED` in
      `apps/docs/lib/mermaid-samples.ts`. Venn, quadrant points, pill and rounded boxes could use
      their own drawings.

### Showing it off

- [ ] Procreate time-lapses, "this is how the button was drawn". Before uploading her art anywhere,
      check whether the service trains on it.
- [ ] A 15–30 second promo: time-lapse, then screen recordings of real components assembling a page,
      then mascot, name and URL. No AI-generated UI shots.

## Features

- [ ] Finish the AI skill (`skills/jiumaru-ui`, a draft): her advice on looks, and publishing it.
- [ ] Lines that are "alive": a slight wobble on hover or while waiting.
- [ ] A sticker board (404 or home): visitors arrange stickers and share a screenshot.
- [ ] A "considering" section on the Icons page for votes (one GitHub issue per icon).
- [ ] Publish `@jiumaru-ui/markdown` (a private draft): her look at it first, and at whether drawn
      lines get noisy in long text.
- [ ] Docs pages in four languages for the draft charts (histogram, Pareto, heatmap), once she has
      seen them.
- [ ] A complete Figma design system (needs Figma authorised).

## Known limits

- Mermaid (`packages/mermaid`) is a draft: common syntax only, colours from `classDef`, `style` and
  `linkStyle` in flowcharts alone, no CDN script build. Lines are our own right angles and can cross
  or run along each other in large diagrams (100 boxes draw quickly, 12/29).
- The rough-1-only CSS (`@jiumaru-ui/core/rough-1/`) is verified with Vite, not yet with Next.js.
- The home page on a simulated slow phone: LCP about 7 s (3.1 s at best), slower since `4659c7a`,
  though it also reached 8–10 s before. Lower sections already use `content-visibility`; letting the
  font sheet load later was not adopted (the fallback font shows first). Going further means a
  simpler home page, which is her call. Numbers come from the `Lighthouse` workflow (`/zh-Hant`,
  median of three).
- Versions: add Changesets once releases are frequent or outside pull requests arrive.
