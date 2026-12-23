![JIUMARU UI, hand-drawn React components](.github/banner.png)

# jiumaru-ui

Hand-drawn UI components on Base UI. Not published; every package is `private`.
All rights reserved, no commercial use: see [LICENSE](LICENSE).

| Path             | What                                                         |
| ---------------- | ------------------------------------------------------------ |
| `packages/core`  | Framework-free CSS, tokens and the drawings (`assets/`)      |
| `packages/react` | React components (Base UI + core)                            |
| `apps/docs`      | Docs site (Next.js), port 3457; `/zh-Hant` `/en` `/ja` `/ko` |
| `apps/storybook` | Stories and component tests, port 6006                       |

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

| File                                           | For                                        |
| ---------------------------------------------- | ------------------------------------------ |
| [給設計師.md](給設計師.md)                     | What waits for the designer                |
| [給工程師.md](給工程師.md)                     | What waits for the engineer                |
| [docs/打包與安裝.md](docs/打包與安裝.md)       | Single file, shadcn command, AI assistants |
| [docs/已決定.md](docs/已決定.md)               | Settled questions                          |
| [docs/授權草稿.md](docs/授權草稿.md)           | License draft, not in effect               |
| [docs/之後的想法.md](docs/之後的想法.md)       | Ideas for later                            |
| [docs/文件站研究.md](docs/文件站研究.md)       | What makes component docs readable         |
| [docs/icon-檢查清單.md](docs/icon-檢查清單.md) | The designer's icon review                 |

## Using the packages in another app

Tested from packed tarballs with React 19: Next.js and Vite work as they are.
Astro, React Router, TanStack Start and Laravel with SSR render on the server, where Node cannot
load the CSS the components import. Add this to their Vite config
(Astro wants `vite.resolve.noExternal` instead). The docs site has a page per framework under
`/installation`:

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
