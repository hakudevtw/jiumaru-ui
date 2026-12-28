---
name: release
description: Release checklist for jiumaru-ui. Use when releasing a new version, going public, publishing to npm, or when asked what to do before a release or when a New badge goes away.
---

# Release

The first version (0.1.0) is planned for 2027-01-01. Work in order, move on only once a step has a
result, and end with a passed / failed / not done list.
Stop and wait for the user's yes before anything outward-facing: npm publish, pushing `main`,
opening the site to the public, making the repo public. Pushing `main` deploys.

## 1. State

- Clean working tree, `git pull --rebase` done.
- Read `給設計師.md` if it still exists: list unticked items that block the release, and the screens
  under 「要再看的畫面」 she has not seen. At the first release it is deleted: move what is left to
  [roadmap](../../../docs/roadmap.md) and remove the links to it in the README and `CLAUDE.md`.

- No yellow 「草稿」 button may be left on the Mermaid page: each kind is in `FINISHED`
  (`apps/docs/lib/mermaid-samples.ts`) once she has passed it. Ask the user about any she has not.

## 2. New components and changelog

- Compare with the previous tag and list added components and charts. The first release marks none.
- Give new ones `since: 'version'` in `apps/docs/lib/components.ts`.
- `New` is never removed by hand: `isNew` marks only the latest version that added components, so
  older badges vanish with the next batch and bug-fix releases keep them. Keep old `since` values:
  the changelog page lists each version's new components from them.
- `LATEST` reads `COMPONENTS` only, so a chart's (`CHARTS`) `since` does not advance it. A release
  that adds only charts needs this changed first.
- Add an entry at the top of `RELEASES` in `apps/docs/lib/changelog.ts` (version, date, major changes
  in all four languages). No full stops on the docs site.

## 3. Version numbers

- The published packages in `packages/*/package.json` share one version.
- After 0.1.0 consider Changesets (not installed).

## 4. Run

Locally (no Next.js production build: not enough memory):

```bash
pnpm install --frozen-lockfile
pnpm --filter @jiumaru-ui/core --filter @jiumaru-ui/react --filter @jiumaru-ui/icons --filter @jiumaru-ui/chart --filter @jiumaru-ui/mermaid build
pnpm check
pnpm build:registry && pnpm build:standalone
pnpm -r publish --dry-run
```

- The `--dry-run` file list includes `LICENSE` and `THIRD-PARTY-NOTICES.txt`.
- If a Chinese title has new characters, rerun `apps/docs/scripts/subset-title-font.py`.
- Full build and `pnpm test`: GitHub CI. Home and Button page scores: the `Lighthouse` workflow.

## 5. Go live (confirm each)

- [ ] First release only: decide whether to publish this repo (its history and old notes become
      visible) or a new clean one with just the code and drawings.
- [ ] npm: `npm login`, then `pnpm -r publish`. A version number cannot be reused. The `jiumaru-ui`
      organisation exists (12/28).
- [ ] Tag `v<version>`.
- [ ] GitHub Release: `gh release create v<version>`, listing new components and major changes in
      English (from `changelog.ts`). A tag does not create one.
- [ ] After deploy: `sitemap.xml` uses the public address, the home page opens in four languages,
      `/r/button.json` downloads.
- [ ] Open the site to the public (remove Cloudflare Access) and submit `sitemap.xml` in Google Search Console.
- [ ] Check the home page and one component page on a real phone.
- [ ] Then work through [after release](../../../docs/after-release.md).
