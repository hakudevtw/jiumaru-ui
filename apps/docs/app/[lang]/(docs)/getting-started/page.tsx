import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CodeBlock } from '../../../../components/code-block';
import { PlaceholderTag } from '../../../../components/placeholder-tag';
import { ThemePanel } from '../../../../components/theme-panel';
import { isLang, STRINGS } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/seo';

const RUN = `pnpm install
pnpm build
pnpm docs:dev`;

const USE = `import '@tegaki-ui/core/tokens.css';
import '@tegaki-ui/core/button.css';
import '@tegaki-ui/core/focus.css';
import '@tegaki-ui/core/spark.css';
import { Button } from '@tegaki-ui/react';

export default function App() {
  return <Button variant="primary">Save</Button>;
}`;

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/getting-started'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = STRINGS[lang];
  return pageMetadata(lang, '/getting-started', t.seoStart, t.seoHome);
}

export default async function Page({ params }: PageProps<'/[lang]/getting-started'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = STRINGS[lang];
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
          {code(USE)}
        </li>
      </ol>
      <h2>
        {t.theme} <PlaceholderTag lang={lang} />
      </h2>
      <p>{t.themeText}</p>
      <ThemePanel light={t.light} dark={t.dark} copy={t.copyCss} />
      <h2>{t.fonts}</h2>
      <p>{t.fontsText}</p>
      <h2>{t.ai}</h2>
      <p>
        {t.aiText}{' '}
        <a href="/llms.txt" target="_blank" rel="noreferrer">
          /llms.txt ↗
        </a>
      </p>
      <h2>{t.limits}</h2>
      <ul>
        {t.limitList.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
