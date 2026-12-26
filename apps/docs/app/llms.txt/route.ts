import { CHARTS, COMPONENTS, sectionOf } from '../../lib/components';
import { componentMarkdown } from '../../lib/markdown';
import { mermaidMarkdown } from '../../lib/mermaid';
import { SITE_URL } from '../../lib/site';

export const dynamic = 'force-static';

/** Everything an assistant needs to write code with the library, as one plain-text file. */
export async function GET() {
  const all = [...COMPONENTS, ...CHARTS];
  const sections = await Promise.all(all.map(({ slug }) => componentMarkdown(slug)));
  const intro = `# jiumaru-ui

Hand-drawn React components built on Base UI. Not released. Free with credit, commercial use included; using it without the credit line takes a one-time paid permission.

- Import components from @jiumaru-ui/react and icons from @jiumaru-ui/icons (also /thin and /thick).
- The charts are a package of their own, @jiumaru-ui/chart.
- Diagrams in Mermaid syntax are a package too, @jiumaru-ui/mermaid: see "Mermaid" at the end.
- CSS comes with each component; there are no stylesheets to import. Only the components you use are bundled.
- React Router, TanStack Start and Laravel with SSR need ssr.noExternal: [/^@jiumaru-ui\\//] in the Vite config; Astro needs vite.resolve.noExternal with the same value.
- Theme with CSS variables (--sk-ink, --sk-bg, --sk-font, --sk-control-height, ...); add .dark for dark mode.
- Most components take rough={1|2|3}. Props otherwise follow Base UI.
- A hovered Button draws three strokes 13px past its right edge and 10px above it, outside its box. Leave at least 16px between a Button and what sits to its right (ButtonGroup already does), and do not clip it with overflow: hidden.
`;
  const pages = [
    ['Installation', 'installation'],
    ['Performance', 'performance'],
    ['License', 'license'],
    ['Mermaid diagrams', 'mermaid'],
    ['Icons', 'icons'],
    ['Theme editor', 'theme'],
    ['Components', 'components'],
    ['Charts', 'charts'],
    ...all.map(({ slug, name }) => [name, `${sectionOf(slug)}/${slug}`]),
  ];
  const links = pages.map(([title, path]) => `- [${title}](${SITE_URL}/en/${path})`).join('\n');
  return new Response(
    `${intro}\n## Pages\n\n${links}\n\n${sections.join('\n')}\n${mermaidMarkdown()}`,
    {
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    },
  );
}
