![JIUMARU UI, hand-drawn React components](.github/banner.png)

# jiumaru-ui

Hand-drawn React components, charts, icons and Mermaid diagrams. The component art is drawn by hand; the icons are in the same style.
Docs and live examples: <https://ui.jiumaru.com>

## License

Free for any use, commercial included, with this line where people who use your site or app can
see it (a public project with no site may put it in its README):

> JIUMARU UI, drawings by jiumaru, code by maomaru

A one-time payment removes the line. The drawings may not be used apart from the components and
icons: see [LICENSE](LICENSE) and [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).

## What is here

| Path               | What                                                         |
| ------------------ | ------------------------------------------------------------ |
| `packages/core`    | Framework-free CSS, tokens and the drawings (`assets/`)      |
| `packages/react`   | React components (Base UI + core)                            |
| `packages/chart`   | Charts                                                       |
| `packages/icons`   | Icons in three weights                                       |
| `packages/mermaid` | Mermaid diagrams drawn by hand (a draft)                     |
| `apps/docs`        | Docs site (Next.js), port 3457; `/zh-Hant` `/en` `/ja` `/ko` |
| `apps/storybook`   | Stories and component tests, port 6006                       |

## Development

Needs Node 22.18+ or 24.11+, pnpm 12, and Google Chrome (story tests).
With pnpm 10 on the machine, the automatic switch to 12 fails: upgrade pnpm, or prefix commands with `npx -y pnpm@12.30.1` instead of `pnpm`.

```bash
pnpm install
pnpm build      # run once before dev or test
pnpm docs:dev
pnpm storybook
pnpm test
pnpm check
pnpm build:standalone   # one jiumaru.js and jiumaru.css, after build
pnpm build:registry     # shadcn registry, after build
```

## Documents

| File                                   | For                                        |
| -------------------------------------- | ------------------------------------------ |
| [上線清單.md](上線清單.md)             | What is left before the launch             |
| [docs/rules.md](docs/rules.md)         | Rules and past decisions                   |
| [docs/packaging.md](docs/packaging.md) | Single file, shadcn command, AI assistants |

## Using the packages in another app

The packages need React 19; `@jiumaru-ui/mermaid` also needs Node 20 or later.

The docs site has the [installation guide](https://ui.jiumaru.com/en/installation). Tested from packed tarballs with React 19: Next.js and Vite work as they are.
Astro, React Router, TanStack Start and Laravel with SSR render on the server, where Node cannot
load the CSS the components import. Add this to their Vite config
(Astro wants `vite.resolve.noExternal` instead).:

```js
export default defineConfig({
  ssr: { noExternal: [/^@jiumaru-ui\//] },
});
```

## AI assistants

The docs site serves `/llms.txt`, and each component page has a button that copies it as Markdown.
With `pnpm storybook` running, Storybook also serves an MCP server:

```bash
claude mcp add --transport http jiumaru-storybook http://localhost:6006/mcp
```
