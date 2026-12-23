import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CodeBlock } from '../../../../../components/code-block';
import { InlineCode } from '../../../../../components/inline-code';
import { say } from '../../../../../lib/demo-words';
import { ASTRO_PAGE, FRAMEWORKS, GUIDE } from '../../../../../lib/guide';
import { isLang, STRINGS } from '../../../../../lib/i18n';
import { pageMetadata } from '../../../../../lib/seo';

export const generateStaticParams = () => FRAMEWORKS.map(({ slug }) => ({ framework: slug }));
export const dynamicParams = false;

const find = (slug: string) => FRAMEWORKS.find((framework) => framework.slug === slug);

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/installation/[framework]'>): Promise<Metadata> {
  const { lang, framework } = await params;
  const found = find(framework);
  if (!isLang(lang) || !found) return {};
  const t = STRINGS[lang];
  return pageMetadata(
    lang,
    `/installation/${framework}`,
    `${found.name} · ${t.install}`,
    t.seoHome,
  );
}

export default async function Page({ params }: PageProps<'/[lang]/installation/[framework]'>) {
  const { lang, framework } = await params;
  const found = find(framework);
  if (!isLang(lang) || !found) notFound();
  const t = STRINGS[lang];
  const g = GUIDE[lang];
  const code = (text: string, label?: string) => (
    <CodeBlock code={text} label={label} copy={t.copy} copied={t.copied} />
  );
  const usage = `import { Button } from '@jiumaru-ui/react';

export default function ${found.slug === 'astro' ? 'Demo' : 'Page'}() {
  return <Button variant="primary">${say(lang)('Save')}</Button>;
}`;
  return (
    <div className="page">
      <h1>{found.name}</h1>
      <p>{g.unpublished}</p>
      <ol className="steps">
        <li>
          <strong>{g.addPackages}</strong>
          {code('npm install @jiumaru-ui/react @jiumaru-ui/icons', 'bash')}
        </li>
        {'config' in found && (
          <li>
            <strong>{g.config}</strong>
            <p>
              <InlineCode text={g.configText} />
            </p>
            {found.slug === 'astro' && (
              <>
                <p>{g.addReact}</p>
                {code('npx astro add react', 'bash')}
              </>
            )}
            {code(found.config.code, found.config.file)}
          </li>
        )}
        <li>
          <strong>{g.useIt}</strong>
          {code(usage, found.file)}
          {found.slug === 'next' && (
            <p>
              <InlineCode text={g.nextNote} />
            </p>
          )}
          {found.slug === 'astro' && (
            <>
              <p>
                <InlineCode text={g.astroNote} />
              </p>
              {code(ASTRO_PAGE, 'src/pages/index.astro')}
            </>
          )}
        </li>
      </ol>
    </div>
  );
}
