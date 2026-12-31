import * as icons from '@jiumaru-ui/icons';
import { CHARTS, COMPONENTS, sectionOf } from '../../lib/components';
import { CREDIT } from '../../lib/license';
import { componentMarkdown } from '../../lib/markdown';
import { mermaidMarkdown } from '../../lib/mermaid';
import { SITE_URL } from '../../lib/site';

export const dynamic = 'force-static';

/** Everything an assistant needs to write code with the library, as one plain-text file. */
export async function GET() {
  const all = [...COMPONENTS, ...CHARTS];
  const sections = await Promise.all(all.map(({ slug }) => componentMarkdown(slug)));
  const intro = `# jiumaru-ui

Hand-drawn React components built on Base UI. Free with credit, commercial use included; using it without the credit line takes a one-time paid permission.
The credit line, where people who use the site or app can see it: ${CREDIT}

Needs React 19. The Mermaid package also needs Node 20 or later.
Install: \`npm install @jiumaru-ui/react @jiumaru-ui/icons\` (or pnpm add). Add @jiumaru-ui/chart or @jiumaru-ui/mermaid when needed. A single component's source can also be copied in with \`npx shadcn@latest add ${SITE_URL}/r/button.json\`.

- Import components from @jiumaru-ui/react and icons from @jiumaru-ui/icons (also /thin and /thick).
- The charts are a package of their own, @jiumaru-ui/chart.
- Diagrams in Mermaid syntax are a package too, @jiumaru-ui/mermaid: see "Mermaid" at the end.
- The packages load no fonts: the page loads the ones it wants and names them in --sk-font.
- CSS comes with each component; there are no stylesheets to import. Only the components you use are bundled.
- React Router, TanStack Start and Laravel with SSR need ssr.noExternal: [/^@jiumaru-ui\\//] in the Vite config; Astro needs vite.resolve.noExternal with the same value.
- Theme with CSS variables (--sk-ink, --sk-bg, --sk-font, --sk-control-height, ...); add .dark for dark mode.
- Most components take rough={1|2|3}. Props otherwise follow Base UI.
- A hovered Button draws three strokes 13px past its right edge and 10px above it, outside its box. Leave at least 16px between a Button and what sits to its right (ButtonGroup already does), and do not clip it with overflow: hidden.
`;
  const pages = [
    ['Installation', 'installation'],
    ['Performance', 'performance'],
    ['When to use a hand-drawn style', 'when'],
    ['Page examples', 'examples'],
    ['Showcase', 'showcase'],
    ['License', 'license'],
    ['Mermaid diagrams', 'mermaid'],
    ['Icons', 'icons'],
    ['Theme editor', 'theme'],
    ['Components', 'components'],
    ['Charts', 'charts'],
    ...all.map(({ slug, name }) => [name, `${sectionOf(slug)}/${slug}`]),
  ];
  const links = pages.map(([title, path]) => `- [${title}](${SITE_URL}/en/${path})`).join('\n');
  const iconNames = Object.keys(icons)
    .filter((name) => name.endsWith('Icon'))
    .join(', ');
  return new Response(
    `${intro}\n## Pages\n\n${links}\n\n${sections.join('\n')}\n${mermaidMarkdown()}\n## Icon names\n\n${iconNames}\n`,
    {
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    },
  );
}
