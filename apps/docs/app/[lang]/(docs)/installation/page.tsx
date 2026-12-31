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
import { WHEN } from '../../../../lib/when';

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
  const w = WHEN[lang];
  // measured on a Vite 8 build of the packed packages, gzipped, minus a React-only app
  const sizes = [
    [g.oneButton, '54 KB', '3 KB'],
    [g.oneIcon, '0 KB', '1 KB'],
    [g.everything, '232 KB', '142 KB'],
  ];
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

        <Heading id="when">{w.title}</Heading>
        <p>{w.intro}</p>
        {[
          { id: 'yes', label: w.yes, list: w.yesList },
          { id: 'no', label: w.no, list: w.noList },
        ].map(({ id, label, list }) => (
          <section key={id}>
            <Heading as="h3" id={id}>
              {label}
            </Heading>
            <ul>
              {list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
        <Heading as="h3" id="how">
          {w.how}
        </Heading>
        <p>{w.howText}</p>

        <Heading id="performance">{g.performance}</Heading>
        <p>{g.intro}</p>
        <Heading as="h3" id="sizes">
          {g.sizes}
        </Heading>
        <p>{g.sizesText}</p>
        <div className="props">
          <table>
            <thead>
              <tr>
                <th>{g.what}</th>
                <th>CSS</th>
                <th>JS</th>
              </tr>
            </thead>
            <tbody>
              {sizes.map(([what, css, js]) => (
                <tr key={what}>
                  <td>{what}</td>
                  <td>{css}</td>
                  <td>{js}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Heading as="h3" id="art">
          {g.art}
        </Heading>
        <p>{g.artText}</p>
        <Heading as="h3" id="fonts">
          {g.fonts}
        </Heading>
        <p>{g.fontsText}</p>
        <ul>
          {g.fontsList.map((item) => (
            <li key={item}>
              <InlineCode text={item} />
            </li>
          ))}
        </ul>
        <Heading as="h3" id="limits">
          {g.limits}
        </Heading>
        <ul>
          {g.limitsList.map((item) => (
            <li key={item}>
              <InlineCode text={item} />
            </li>
          ))}
        </ul>
      </article>
      <Toc
        lang={lang}
        items={[
          { id: 'install', label: t.install },
          { id: 'theme', label: g.customize },
          { id: 'frameworks', label: g.frameworks },
          { id: 'ai', label: t.ai },
          { id: 'when', label: w.title },
          { id: 'performance', label: g.performance },
        ]}
      />
    </div>
  );
}
