import { ExternalLinkIcon } from '@jiumaru-ui/icons';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CodeBlock } from '../../../../../components/code-block';
import { Heading } from '../../../../../components/heading';
import { InstallCommand } from '../../../../../components/install-command';
import { Unpublished } from '../../../../../components/unpublished';
import { Toc } from '../../../../../components/toc';
import { InlineCode } from '../../../../../components/inline-code';
import { SetupNotes } from '../../../../../components/setup-notes';
import { say } from '../../../../../lib/demo-words';
import { ASTRO_PAGE, CHECKED, FRAMEWORKS, GUIDE } from '../../../../../lib/guide';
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
    t.seoFramework.replace('{name}', found.name),
    t.seoFrameworkText.replace('{name}', found.name),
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
    <div className="doc">
      <article className="page">
        <h1>{found.name}</h1>
        <Unpublished lang={lang} />
        <ol className="steps">
          {found.slug === 'laravel' && (
            <li>
              <strong>{g.createLaravel}</strong>
              {code('laravel new my-app', 'bash')}
            </li>
          )}
          <li>
            <strong>{g.addPackages}</strong>
            <InstallCommand lang={lang} />
          </li>
          {'config' in found && (
            <li>
              <strong>{g.config}</strong>
              <p>
                <InlineCode
                  text={
                    found.slug === 'laravel'
                      ? g.laravelConfig
                      : found.slug === 'astro'
                        ? g.configText.replace('ssr.noExternal', 'resolve.noExternal')
                        : g.configText
                  }
                />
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
        <SetupNotes lang={lang} head={found.head} />
        <Heading id="optimize">{g.optimize}</Heading>
        <p>
          <InlineCode
            text={
              found.slug === 'next'
                ? g.optimizeNext
                : found.slug === 'vite'
                  ? g.optimizeVite
                  : g.optimizeRest
            }
          />
        </p>
        <p className="checked">
          {g.updated} {CHECKED} · {g.testedWith} {found.tested} ·{' '}
          <a href={found.docs} target="_blank" rel="noreferrer">
            {g.reference}
            <ExternalLinkIcon className="external" />
          </a>
          {'docsUpdated' in found && ` (${g.docsUpdated} ${found.docsUpdated})`}
        </p>
      </article>
      <Toc
        lang={lang}
        items={[
          { id: 'fonts', label: t.fonts },
          { id: 'theme', label: g.customize },
          { id: 'ai', label: t.ai },
          { id: 'optimize', label: g.optimize },
        ]}
      />
    </div>
  );
}
