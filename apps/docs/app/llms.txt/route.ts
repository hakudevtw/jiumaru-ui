import { COMPONENTS } from '../../lib/components';
import { EXAMPLES } from '../../lib/examples';
import { GUIDANCE } from '../../lib/guidance';
import { exampleSource } from '../../lib/source';

export const dynamic = 'force-static';

/** Everything an assistant needs to write code with the library, as one plain-text file. */
export async function GET() {
  const sections = await Promise.all(
    COMPONENTS.map(async ({ slug, name, text }) => {
      const sources = await Promise.all(EXAMPLES[slug].map((key) => exampleSource(slug, key)));
      const code = sources.map((source) => `\`\`\`tsx\n${source}\`\`\``).join('\n\n');
      return `## ${name}\n\n${text.en}\n\nUse when: ${GUIDANCE[slug].use.en}\nAvoid: ${GUIDANCE[slug].avoid.en}\n\n${code}\n`;
    }),
  );
  const intro = `# jiumaru-ui

Hand-drawn React components built on Base UI. Not released: all rights reserved, no commercial use.

- Import components from @jiumaru-ui/react and icons from @jiumaru-ui/icons (also /thin and /thick).
- CSS comes with each component; there are no stylesheets to import. Only the components you use are bundled.
- React Router, TanStack Start and Laravel with SSR need ssr.noExternal: [/^@jiumaru-ui\\//] in the Vite config; Astro needs vite.resolve.noExternal with the same value.
- Theme with CSS variables (--sk-ink, --sk-bg, --sk-font, --sk-control-height, ...); add .dark for dark mode.
- Most components take rough={1|2|3}. Props otherwise follow Base UI.
- A hovered Button draws three strokes 13px past its right edge and 10px above it, outside its box. Leave at least 16px between a Button and what sits to its right (ButtonGroup already does), and do not clip it with overflow: hidden.
`;
  return new Response(`${intro}\n${sections.join('\n')}`, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
