# Packaging and installing

2026-12-24. Three ways to get the components, all built and tried locally only: **nothing has been
published**. Either way the designer's drawings travel with the files, and users follow
[LICENSE](../LICENSE): the credit line is required (commercial use included).

| Way            | Suits                              | Command                               |
| -------------- | ---------------------------------- | ------------------------------------- |
| Packages       | An ordinary React project          | `pnpm build`, then pack the tarballs  |
| Single file    | A page without a bundler           | `pnpm build && pnpm build:standalone` |
| shadcn command | Copying the source in to change it | `pnpm build && pnpm build:registry`   |

Using the packages: see the [README](../README.md) and `/installation` on the docs site.

## Publishing to npm

The packages are set up (`0.1.0`, public) and **have never been published**. The npm account and
the `jiumaru-ui` organisation (which gives the `@jiumaru-ui/` prefix) were created on 12/28.

```bash
npm login
pnpm build
pnpm -r publish
```

`pnpm -r publish` publishes in dependency order, and the licence and third-party notices are copied
from the root when packing. A published version number cannot be reused.

## Single file

Output is in `packages/react/dist-standalone/`:

| File          | Size   | gzip   |
| ------------- | ------ | ------ |
| `jiumaru.js`  | 1.1 MB | 355 KB |
| `jiumaru.css` | 3.2 MB | 293 KB |

It holds React, every component, the charts and the icons, under the global `jiumaru`, without JSX.
Mermaid is left out (it is far larger than everything else together). Sizes measured on 12/28.

```html
<link rel="stylesheet" href="jiumaru.css" />
<div id="root"></div>
<script src="jiumaru.js"></script>
<script>
  const { h, createRoot, Button, icons } = jiumaru;
  createRoot(document.getElementById('root')).render(
    h(Button, { variant: 'primary' }, h(icons.HeartIcon), 'Send'),
  );
</script>
```

- Tried: opening a local HTML file; components and dialogs work, no errors.
- Not tried: inside a Claude artifact, or from a CDN.
- Cost: one button loads everything. Fonts are not included.

## Rough 1 only

If a site never uses roughness 2 or 3, the slim CSS is about half the size (all components 3.0 MB →
1.5 MB uncompressed). Add `data-rough="1"` to `<html>`.

Vite (verified with a production build on 12/25; dev mode not tried):

```js
resolve: {
  alias: [
    { find: /^@jiumaru-ui\/core\/([\w-]+\.css)$/, replacement: '@jiumaru-ui/core/rough-1/$1' },
  ],
},
```

Next.js: not verified.

## shadcn command

`packages/react/dist-registry/` holds one JSON per component, charts and `mermaid` included
(12/28). In another project (with a `components.json`):

```bash
npx shadcn@latest add /absolute/path/jiumaru-ui/packages/react/dist-registry/button.json
```

Files land in `components/jiumaru/`: the component source, its CSS (drawings inlined) and icons.
Dependencies such as `@base-ui/react` are installed for you.

- Tried: 50 of them into an empty Vite project; type check and build pass, dropdowns and dialogs
  open correctly.
- 12/29: the charts and `mermaid` installed with the CLI into an empty Vite project; they type-check,
  build and draw.
- Not tried: Next.js and other frameworks; most components were only built, never clicked.
- Shared files (`tokens.css`, `icons.ts` and so on) make the CLI ask about overwriting on the second
  install.
- Installing by URL: the docs build puts the same JSON under `/r/`, for example
  `npx shadcn@latest add https://ui.jiumaru.com/r/button.json`. The site is still locked, so this
  works after launch. An installed copy does not pick up later fixes.

## For AI assistants

- `/llms.txt`: usage, examples and prop tables for every component.
- "Copy page for AI" on a component page: the same content for that component.
- Storybook MCP: see the [README](../README.md). The server responds; no assistant has used it yet.

## Deploying the docs site

The site is a static export (`apps/docs/out/`), configured in `apps/docs/wrangler.jsonc`. Set
`SITE_URL` to the public address when building, or the sitemap and share images point to
`localhost`.
