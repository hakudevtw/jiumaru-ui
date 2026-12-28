# JIUMARU UI

Hand-drawn React UI library in a pnpm monorepo. Two people work on it, each with their own Claude:
the engineer (code) and the designer (art and design decisions). Pull before you start.

## Commands

- `pnpm build` once before dev or test; with pnpm 10 on the machine use `npx -y pnpm@12.30.1`.
- After a change: `pnpm check`, then `pnpm test`. A story test can fail the first time it loads a new
  Base UI component: run it again.
- `pnpm docs:dev` (port 3457), `pnpm storybook` (port 6006).
- Leave the Next.js production build to CI: the engineer's machine runs out of memory.

## Rules

- Art is the designer's. When a drawing is missing, list it for her; never draw, generate or borrow one.
- Commit only when asked. Publishing to npm, pushing `main` (it deploys) and making anything public
  each need the user's yes.
- The repo will be public: no account, billing or personal details in files.
- Write files in English, except the designer's handover file and the site's translations. Talk to users in
  Traditional Chinese; the designer is not an engineer, so use plain words and one command at a time.

## Gotchas

- `apps/docs` uses a newer Next.js than you know: read `apps/docs/AGENTS.md` first.
- Code shown on the docs site is the files in `apps/docs/examples/`. `basic.<lang>.tsx` is generated:
  edit `basic.tsx` or `apps/docs/lib/demo-words.json`, then run
  `node apps/docs/scripts/localize-examples.mjs`.
- A new character in a Chinese page title needs `apps/docs/scripts/subset-title-font.py` after a build.

## Read when needed

- Before changing how anything looks or behaves: [docs/rules.md](docs/rules.md).
- Why something is the way it is: [docs/decisions.md](docs/decisions.md).
- To-dos: [給設計師.md](給設計師.md) (hers, deleted at launch), [docs/after-release.md](docs/after-release.md),
  [docs/roadmap.md](docs/roadmap.md).
