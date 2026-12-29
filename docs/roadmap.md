# Roadmap

What cannot be finished right away, with no date. Nothing here blocks a release.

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
- Versions: add Changesets once releases are frequent or outside pull requests arrive.

## Drawings for after the launch

Hers, sizes given 12/29; she moved them here on 12/30.

- A paper clip, a paper texture, more spinners (one row of frames, all the same size).
