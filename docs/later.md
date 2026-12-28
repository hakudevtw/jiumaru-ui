# After launch

Ideas and work that the launch does not wait for.

## Designer

- [ ] Visual design of the docs site: the structure is there, tell Claude what to adjust.
- [ ] Illustrations around the site (say a rabbit beside a component), which also shows off the
      artwork. Ideas: the hero character holding or pointing at a component, a head peeking over the
      corner of a demo frame, the footer. Keep them few and never over content or code; each as its
      own file with a transparent background.
- [ ] Review the guidance text on the chart pages (when to use, labels, looks, habits by region).

### Drawings that could be added (nothing depends on them)

- [ ] A small arrow from a popup to its button.
- [ ] **Redraw Progress** (her request, 12/28; the current one stays until then).
- [ ] A rough 3 frame for Sticky Note (now the same as 2).
- [ ] The line marking the selected range between a range slider's two thumbs.
- [ ] More spinners, for instance frame by frame (the mascot running, a pencil circling). All frames
      in one row, each the same size.
- [ ] Paper grain: a still paper texture.
- [ ] Stamp and PaperClip: candidates.
- [ ] Stepper: numbered circles (to do, current, done) and the connecting line.
- [ ] Kbd: now borrows the small button's drawing.
- [ ] "Drawing itself" animation for ticks and red pen marks: one layer per stroke, named in stroke
      order (1, 2, 3), exported from Procreate with "Share layers → PNG".
- [ ] **Mermaid diagrams** (optional; the engineer's side project, reusing her drawings). On the docs
      site, Guides → Mermaid, press each yellow "Draft" button. Once a kind looks right, have Claude
      add its name to `FINISHED` in `apps/docs/lib/mermaid-samples.ts`.
  - [ ] Flowchart: boxes, lines, arrows
  - [ ] Sequence: jiumaru heads, dashed lines, loop and condition frames
  - [ ] State: the start and end dots
  - [ ] Entity Relationship: table boxes, the marks at both ends
  - [ ] Class: hollow triangles, diamonds
  - [ ] Mindmap: branch lines
  - [ ] Timeline
  - [ ] User Journey: a chick's height is the score
  - [ ] Kanban: cards (like sticky notes?)
  - [ ] Twenty or so others (Gantt, quadrant, pie, Git graph and so on)
  - Could use their own drawings: Venn (two overlapping boxes stand in for circles), quadrant points
    (a text ●), pill and rounded boxes.

### Features

- [ ] A skill that lets AI assistants build pages with these components. It needs her words on
      using them well (when to add tape, how many decorations per screen, what not to combine).
- [ ] Lines that are "alive": a slight wobble on hover or while waiting. Better with more frames.
- [ ] Tape and stickers on any component: how do position, count and size behave as the screen
      resizes? Should users be able to turn them off?
- [ ] A Markdown renderer of our own: check whether hand-drawn lines get noisy in long text.
- [ ] A "considering" section on the Icons page for votes (one GitHub issue per icon, 👍 counts as
      a hint only).
- [ ] An animation that feels stuck, too much or too little: run `/animation-audit`.
- [ ] Process clips: Procreate time-lapses, "this is how the button was drawn".
- [ ] A 15–30 second promo: time-lapse, then screen recordings of real components assembling a page,
      then mascot, name and URL. No AI-generated UI shots; before uploading her art anywhere, check
      whether the service trains on it.
- [ ] A sticker board (404 or home): visitors arrange stickers and share a screenshot.
- [ ] Star count beside the GitHub link.

## Engineer

- [ ] Protect the `main` branch and work through pull requests.
- [ ] The rough-1-only CSS (`@jiumaru-ui/core/rough-1/`) is verified with Vite, not yet with Next.js
      (running it locally runs out of memory).
- Versions: add Changesets once releases are frequent or outside pull requests arrive; until then
  the release checklist is done by hand.
- The home page's remaining FCP of about 3 s is probably the CSS it loads first (component drawings
  about 160 KB, Chinese font sheet about 140 KB).
- Page changes are slow online (12/25): `__next.$d$lang…` is redirected to a `%24` version first.
  Measure again after launch.
- Have the Korean checked by someone who reads it.
- How far can width, height and corner radius be changed before things break?
- A complete Figma design system (needs Figma authorised).
- The AI skill can start from `/llms.txt`, `apps/docs/lib/guidance.ts` and the single-file build.
  Claude artifacts only load from a CDN, so npm comes first.
- Mermaid (`packages/mermaid`) is a draft:
  - Each kind covers common syntax only; no `classDef`/`style` colours, no CDN script build
  - Lines are our own right angles and can cross other boxes in complex diagrams
  - Large diagrams and use after an npm install are untested
- A Markdown component: map an existing parser (say `react-markdown`) to our components, as its own
  package.
- The parameter tests do not cover popups' `sticky` yet.
- Charts still missing: a data table alongside, histogram, heatmap, back-to-back bars.
