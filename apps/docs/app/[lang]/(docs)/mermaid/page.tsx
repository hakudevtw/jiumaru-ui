import { Mermaid } from '@jiumaru-ui/mermaid';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CodeBlock } from '../../../../components/code-block';
import { Demo } from '../../../../components/example';
import { Heading } from '../../../../components/heading';
import { InlineCode } from '../../../../components/inline-code';
import { Toc } from '../../../../components/toc';
import { isLang, STRINGS } from '../../../../lib/i18n';
import { DIAGRAMS, MERMAID_PAGE } from '../../../../lib/mermaid';
import { pageMetadata } from '../../../../lib/seo';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/mermaid'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '/mermaid', MERMAID_PAGE[lang].title, MERMAID_PAGE[lang].intro);
}

const SYNTAX_URL = 'https://mermaid.js.org/syntax/flowchart.html';

const COMPONENT = `import { Mermaid } from '@jiumaru-ui/mermaid';

<Mermaid
  aria-label="How an order is handled"
  code={\`flowchart TD
  A[Order] --> B[Ship]\`}
/>`;

const AUTO = `import '@jiumaru-ui/mermaid/auto';

// <pre class="mermaid">
//   flowchart TD
//     A --> B
// </pre>`;

export default async function Page({ params }: PageProps<'/[lang]/mermaid'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = MERMAID_PAGE[lang];
  const { copy, copied } = STRINGS[lang];
  return (
    <div className="doc">
      <article className="page">
        <h1>{t.title}</h1>
        <p className="lead">{t.intro}</p>
        <Demo code={DIAGRAMS[lang].down} label="mermaid" lang={lang} t={STRINGS[lang]}>
          <Mermaid code={DIAGRAMS[lang].down} aria-label={t.down} />
        </Demo>

        <p>
          <a href={SYNTAX_URL} target="_blank" rel="noreferrer">
            {t.syntax}
          </a>
        </p>

        <Heading id="when">{t.when}</Heading>
        <ul>
          {t.whenList.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Heading id="limits">{t.limits}</Heading>
        <ul>
          {t.limitList.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <Heading id="install">{t.install}</Heading>
        <p>{t.installNote}</p>
        <h3>{t.component}</h3>
        <p>
          <InlineCode text={t.componentNote} />
        </p>
        <CodeBlock code={COMPONENT} copy={copy} copied={copied} />
        <h3>{t.auto}</h3>
        <p className="credit-text">
          <InlineCode text={t.autoNote} />
        </p>
        <CodeBlock code={AUTO} copy={copy} copied={copied} />
        <p>
          <InlineCode text={t.later} />
        </p>

        <Heading id="examples">{t.examples}</Heading>
        <h3>{t.across}</h3>
        <Demo code={DIAGRAMS[lang].across} label="mermaid" lang={lang} t={STRINGS[lang]}>
          <Mermaid code={DIAGRAMS[lang].across} aria-label={t.across} />
        </Demo>
      </article>
      <Toc
        lang={lang}
        items={[
          { id: 'when', label: t.when },
          { id: 'limits', label: t.limits },
          { id: 'install', label: t.install },
          { id: 'examples', label: t.examples },
        ]}
      />
    </div>
  );
}
