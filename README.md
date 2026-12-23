![JIUMARU UI, hand-drawn React components](.github/banner.png)

# jiumaru-ui

Hand-drawn UI components on Base UI. Not published; every package is `private`.
All rights reserved, no commercial use: see [LICENSE](LICENSE).
協作與待確認事項：[給設計師.md](給設計師.md)。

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
```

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
