<p align="center">
  <a href="https://ui.jiumaru.com"><img src=".github/banner.png" alt="JIUMARU UI, hand-drawn React components" /></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@jiumaru-ui/react"><img src="https://img.shields.io/npm/v/@jiumaru-ui/react" alt="npm version" /></a>
  <a href="https://github.com/hakudevtw/jiumaru-ui/actions/workflows/ci.yml"><img src="https://github.com/hakudevtw/jiumaru-ui/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-free%20with%20credit-f5c542" alt="License: free with credit" /></a>
</p>

<p align="center">
  <a href="https://ui.jiumaru.com/en">Documentation</a> ·
  <a href="https://ui.jiumaru.com/en/components">Components</a> ·
  <a href="https://ui.jiumaru.com/en/icons">Icons</a> ·
  <a href="https://ui.jiumaru.com/en/theme">Theme editor</a>
</p>

# JIUMARU UI

React components with a hand-drawn, sketchy doodle look, because they are drawn: the lines come from an artist's brush, not
a filter. Built on [Base UI](https://base-ui.com), so they stay accessible.

- **Components, charts, icons and Mermaid diagrams** in one style
- **Drawn art** for every component; icons in three weights
- **Themeable** with CSS variables: colours, fonts, roughness, size; light and dark
- **Copy the source** with the shadcn command if you would rather own it

## Getting started

Needs React 19.

```bash
npm install @jiumaru-ui/react
```

```tsx
import { Button } from '@jiumaru-ui/react';

export default function App() {
  return <Button variant="primary">Save</Button>;
}
```

The CSS each component needs comes with it. No font is bundled: load the ones you use.
Server-rendered setups (Astro, React Router and others) need one line of config: see the
[installation guide](https://ui.jiumaru.com/en/installation).

## Packages

| Package               | What                                                    |
| --------------------- | ------------------------------------------------------- |
| `@jiumaru-ui/react`   | Components                                              |
| `@jiumaru-ui/chart`   | Charts                                                  |
| `@jiumaru-ui/icons`   | Icons                                                   |
| `@jiumaru-ui/mermaid` | Mermaid diagrams (a draft; also needs Node 20 or later) |
| `@jiumaru-ui/core`    | Framework-free CSS, tokens and the drawings             |

## AI assistants

The docs site serves [`/llms.txt`](https://ui.jiumaru.com/llms.txt), and each component page has a
button that copies it as Markdown. For coding agents there is also a skill with the setup and the
house rules for looks:

```bash
npx skills add hakudevtw/jiumaru-ui --skill jiumaru-ui
```

To let shadcn's CLI and MCP server search and install the components, name the registry in your
`components.json`:

```json
{ "registries": { "@jiumaru": "https://ui.jiumaru.com/r/{name}.json" } }
```

## Development

```bash
pnpm install && pnpm build
pnpm docs:dev   # or: pnpm storybook
```

[Rules and decisions](docs/rules.md) · [Packaging](docs/packaging.md)

## Show us what you made

Built something with it? [Open an issue](https://github.com/hakudevtw/jiumaru-ui/issues/new?template=showcase.yml) with
the link and a screenshot: we would love to see it, and may feature it later, asking you first.

## Supporters

JIUMARU UI is made by two people in their own time. If it helped, you can
[buy us a coffee on Ko-fi](https://ko-fi.com/hakudevtw).

No supporters yet: you could be the first.

## Contributing

See [CONTRIBUTING](CONTRIBUTING.md).

## License

Free for any use, commercial included, with this line where people who use your site or app can see
it (a public project with no site may put it in its README):

> JIUMARU UI, drawings by Jiumaru, code by Maomaru

A one-time payment removes the line. The drawings may not be used apart from the components and
icons: see [LICENSE](LICENSE) and [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).
