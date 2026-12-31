import { ExternalLinkIcon } from '@jiumaru-ui/icons';
import { Card, CardTitle } from '@jiumaru-ui/react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ButtonLink } from '../../../../components/button-link';
import { Breadcrumbs } from '../../../../components/json-ld';
import { CodeBlock } from '../../../../components/code-block';
import { Heading } from '../../../../components/heading';
import { Toc } from '../../../../components/toc';
import { InlineCode } from '../../../../components/inline-code';
import { InstallCommand } from '../../../../components/install-command';
import { say } from '../../../../lib/demo-words';
import { FrameworkLogo } from '../../../../components/framework-logo';
import { FRAMEWORKS, GUIDE } from '../../../../lib/guide';
import { isLang, STRINGS } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/seo';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/installation'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = STRINGS[lang];
  return pageMetadata(lang, '/installation', t.seoStart, t.seoStartText);
}

export default async function Page({ params }: PageProps<'/[lang]/installation'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = STRINGS[lang];
  const g = GUIDE[lang];
  const usage = `import { Button } from '@jiumaru-ui/react';

export default function App() {
  return <Button variant="primary">${say(lang)('Save')}</Button>;
}`;
  return (
    <div className="doc">
      <Breadcrumbs lang={lang} trail={[[t.start, '/installation']]} />
      <article className="page">
        <h1>{t.start}</h1>
        <Heading id="install">{t.install}</Heading>
        <p>{t.requirements}</p>
        <InstallCommand lang={lang} />
        <p>{t.installNote}</p>
        <CodeBlock code={usage} copy={t.copy} copied={t.copied} />
        <Heading id="theme">{g.customize}</Heading>
        <p>
          <InlineCode text={g.customizeText} />
        </p>
        <p>
          <ButtonLink variant="outline" href={`/${lang}/theme`}>
            {t.themeOpen}
          </ButtonLink>
        </p>
        <Heading id="frameworks">{g.frameworks}</Heading>
        <p>{g.ssrHint}</p>
        <ul className="component-grid frameworks">
          {FRAMEWORKS.map(({ slug, name }) => (
            <li key={slug}>
              <Link href={`/${lang}/installation/${slug}`}>
                <Card>
                  <FrameworkLogo slug={slug} />
                  <CardTitle>{name}</CardTitle>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
        <Heading id="ai">{t.ai}</Heading>
        <p>{t.aiText}</p>
        <p>
          <a href="/llms.txt" target="_blank" rel="noreferrer">
            /llms.txt
            <ExternalLinkIcon className="external" />
          </a>
        </p>
      </article>
      <Toc
        lang={lang}
        items={[
          { id: 'install', label: t.install },
          { id: 'theme', label: g.customize },
          { id: 'frameworks', label: g.frameworks },
          { id: 'ai', label: t.ai },
        ]}
      />
    </div>
  );
}
