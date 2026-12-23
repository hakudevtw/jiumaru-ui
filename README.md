![JIUMARU UI, hand-drawn React components](.github/banner.png)

# jiumaru-ui

Hand-drawn UI components on Base UI. Not published; every package is `private`.
All rights reserved, no commercial use: see [LICENSE](LICENSE).
協作與待確認事項：[HANDOVER.md](HANDOVER.md)。

| Path             | What                                                    |
| ---------------- | ------------------------------------------------------- |
| `packages/core`  | Framework-free CSS, tokens and the drawings (`assets/`) |
| `packages/react` | React components (Base UI + core)                       |
| `apps/docs`      | Docs site (Next.js), port 3457; `/zh-Hant` `/en` `/ja`  |
| `apps/storybook` | Stories and component tests, port 6006                  |
| `playground`     | Original throwaway prototype, outside the workspace     |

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
