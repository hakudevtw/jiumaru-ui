import { COMPONENTS } from '../../lib/components';
import { EXAMPLES } from '../../lib/examples';
import { GUIDANCE } from '../../lib/guidance';
import { exampleSource } from '../../lib/source';

export const dynamic = 'force-static';

/** Everything an assistant needs to write code with the library, as one plain-text file. */
export async function GET() {
  const sections = await Promise.all(
    COMPONENTS.map(async ({ slug, name, text, css }) => {
      const sources = await Promise.all(EXAMPLES[slug].map((key) => exampleSource(slug, key)));
      const styles = ['tokens', ...css].map((n) => `@tegaki-ui/core/${n}.css`).join(', ');
      const code = sources.map((source) => `\`\`\`tsx\n${source}\`\`\``).join('\n\n');
      return `## ${name}\n\n${text.en}\n\nUse when: ${GUIDANCE[slug].use.en}\nAvoid: ${GUIDANCE[slug].avoid.en}\n\nStylesheets: ${styles}\n\n${code}\n`;
    }),
  );
  const intro = `# tegaki-ui

Hand-drawn React components built on Base UI. Not released: all rights reserved, no commercial use.

- Import components from @tegaki-ui/react and icons from @tegaki-ui/icons (also /thin and /thick).
- CSS does not come with the components: import the stylesheets listed for each one.
- Theme with CSS variables (--sk-ink, --sk-bg, --sk-font, --sk-control-height, ...); add .dark for dark mode.
- Most components take rough={1|2|3}. Props otherwise follow Base UI.
`;
  return new Response(`${intro}\n${sections.join('\n')}`, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
