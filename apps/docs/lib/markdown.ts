import { CHART_GUIDES } from './chart-guides';
import { CHARTS, COMPONENTS } from './components';
import { EXAMPLES } from './examples';
import { GUIDANCE } from './guidance';
import { OVERLAY_GUIDES } from './overlay-guides';
import { PROP_TEXT, PROPS } from './props';
import { exampleSource } from './source';

const cell = (text: string) => text.replaceAll('|', '\\|');

/** One component's page as plain Markdown, for llms.txt and the copy button. In English. */
export async function componentMarkdown(slug: string) {
  const { name, text } = [...COMPONENTS, ...CHARTS].find((c) => c.slug === slug)!;
  const sources = await Promise.all(EXAMPLES[slug].map((key) => exampleSource(slug, key)));
  const code = sources.map((source) => `\`\`\`tsx\n${source}\`\`\``).join('\n\n');
  const props = (PROPS[slug] ?? []).map((p) => {
    const cells = [p.part, p.name, p.type, p.fallback ?? '', (p.text ?? PROP_TEXT[p.name]).en].map(
      cell,
    );
    return `| ${cells.join(' | ')} |`;
  });
  const table = props.length
    ? `\n| Part | Prop | Type | Default | Description |\n| --- | --- | --- | --- | --- |\n${props.join('\n')}\n`
    : '';
  const guide = (CHART_GUIDES[slug] ?? OVERLAY_GUIDES[slug] ?? [])
    .map(
      ({ title, items, links = [] }) =>
        `\n${title.en}:\n${[...items.en, ...links.map(([name, url]) => `${name}: ${url}`)].map((item) => `- ${item}`).join('\n')}\n`,
    )
    .join('');
  return `## ${name}\n\n${text.en}\n\nUse when: ${GUIDANCE[slug].use.en}\nKeep in mind: ${GUIDANCE[slug].avoid.en}\n${guide}\n${code}\n${table}`;
}
