import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { notFound } from 'next/navigation';
import { CodeBlock } from '../../../../components/code-block';
import { COMPONENTS } from '../../../../lib/components';
import { isLang, STRINGS } from '../../../../lib/i18n';

export const generateStaticParams = () => COMPONENTS.map(({ slug }) => ({ slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<'/[lang]/components/[slug]'>) {
  const { slug } = await params;
  return { title: `${COMPONENTS.find((c) => c.slug === slug)?.name} · tegaki-ui` };
}

export default async function Page({ params }: PageProps<'/[lang]/components/[slug]'>) {
  const { lang, slug } = await params;
  const component = COMPONENTS.find((c) => c.slug === slug);
  if (!isLang(lang) || !component) notFound();
  const t = STRINGS[lang];
  // the code shown is the file that renders the preview, so the two cannot drift apart
  const source = await readFile(join(process.cwd(), 'examples', `${slug}.tsx`), 'utf8');
  const { default: Example } = await import(`../../../../examples/${slug}`);
  const styles = ['tokens', ...component.css]
    .map((name) => `import '@tegaki-ui/core/${name}.css';`)
    .join('\n');
  return (
    <>
      <h1>{component.name}</h1>
      <p>{component.text[lang]}</p>
      {/* the examples are written in English */}
      <div className="preview-box" lang="en">
        <Example />
      </div>
      <h2>{t.code}</h2>
      <CodeBlock code={source} copy={t.copy} copied={t.copied} />
      <h2>{t.styles}</h2>
      <CodeBlock code={styles} copy={t.copy} copied={t.copied} />
    </>
  );
}
