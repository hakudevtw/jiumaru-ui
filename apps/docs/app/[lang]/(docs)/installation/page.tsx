import { ExternalLinkIcon } from '@jiumaru-ui/icons';
import { Card, CardTitle } from '@jiumaru-ui/react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CodeBlock } from '../../../../components/code-block';
import { InlineCode } from '../../../../components/inline-code';
import { say } from '../../../../lib/demo-words';
import { isLang, STRINGS } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/seo';
import { Heading } from '../../../../components/heading';
import { FrameworkLogo } from '../../../../components/framework-logo';
import { FRAMEWORKS, GUIDE } from '../../../../lib/guide';

const RUN = `pnpm install
pnpm build
pnpm docs:dev`;

const usage = (save: string) => `import { Button } from '@jiumaru-ui/react';

export default function App() {
  return <Button variant="primary">${save}</Button>;
}`;

const FONTS = [
  ['中文', 'LXGW WenKai Mono TC + ChenYuluoyan'],
  ['English', 'Shantell Sans'],
  ['日本語', 'Klee One + HuiFont'],
  ['한국어', 'Gowun Dodum + Gamja Flower'],
];

const LOAD_FONTS = `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=LXGW+WenKai+Mono+TC:wght@400;700&family=Shantell+Sans:wght@400;700&family=Klee+One:wght@400;600&family=Gowun+Dodum&family=Gamja+Flower&display=swap"
/>
<style>
@font-face {
  font-family: 'ChenYuluoyan';
  font-display: swap;
  src: url('https://cdn.jsdelivr.net/gh/Chenyu-otf/chenyuluoyan_thin@main/ChenYuluoyan-2.0-Thin.ttf');
}
@font-face {
  font-family: 'HuiFont';
  font-display: swap;
  src: url('https://cdn.jsdelivr.net/npm/@fontpkg/hui-font@2.9.0/HuiFont.ttf');
}
</style>`;

// a selector stronger than the :where() in tokens.css
const CHANGE_FONTS = `[lang|='zh'] {
  --sk-font: 'Noto Sans TC', sans-serif;
  --sk-letter-spacing: 0.02em;
}`;

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/installation'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = STRINGS[lang];
  return pageMetadata(lang, '/installation', t.seoStart, t.seoHome);
}

export default async function Page({ params }: PageProps<'/[lang]/installation'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = STRINGS[lang];
  const g = GUIDE[lang];
  const code = (text: string, label?: string) => (
    <CodeBlock code={text} label={label} copy={t.copy} copied={t.copied} />
  );
  return (
    <div className="page">
      <h1>{t.start}</h1>
      <ol className="steps">
        <li>
          <strong>{t.install}</strong>
          <p>{t.run}</p>
          {code(RUN, 'bash')}
        </li>
        <li>
          <strong>{t.use}</strong>
          <p>
            <InlineCode text={t.useCss} />
          </p>
          {code(usage(say(lang)('Save')))}
        </li>
      </ol>
      <Heading id="frameworks">{g.frameworks}</Heading>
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
      <Heading id="theme">{t.theme}</Heading>
      <p>
        <InlineCode text={t.themeText} />
      </p>
      <p>
        <Link href={`/${lang}/theme`}>{t.themeOpen} →</Link>
      </p>
      <Heading id="fonts">{t.fonts}</Heading>
      <p>{t.fontsText}</p>
      <div className="props">
        <table>
          <thead>
            <tr>
              <th>{t.fontsLang}</th>
              <th>{t.fontsName}</th>
            </tr>
          </thead>
          <tbody>
            {FONTS.map(([language, font]) => (
              <tr key={font}>
                <td>{language}</td>
                <td>
                  <a
                    href={`https://fonts.google.com/specimen/${font.replaceAll(' ', '+')}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {font}
                    <ExternalLinkIcon className="external" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ol className="steps">
        <li>
          <strong>
            <InlineCode text={t.fontsLoad} />
          </strong>
          {code(LOAD_FONTS, 'html')}
        </li>
        <li>
          <strong>{t.fontsChange}</strong>
          {code(CHANGE_FONTS, 'css')}
        </li>
      </ol>
      <Heading id="ai">{t.ai}</Heading>
      <p>
        {t.aiText}{' '}
        <a href="/llms.txt" target="_blank" rel="noreferrer">
          /llms.txt
          <ExternalLinkIcon className="external" />
        </a>
      </p>
      <Heading id="limits">{t.limits}</Heading>
      <ul>
        {t.limitList.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
