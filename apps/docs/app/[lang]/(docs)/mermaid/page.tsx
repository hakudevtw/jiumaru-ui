import { Mermaid } from '@jiumaru-ui/mermaid';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CodeBlock } from '../../../../components/code-block';
import { CopyPage } from '../../../../components/copy-page';
import { DiagramDialog } from '../../../../components/diagram-dialog';
import { Demo } from '../../../../components/example';
import { Heading } from '../../../../components/heading';
import { InlineCode } from '../../../../components/inline-code';
import { Toc } from '../../../../components/toc';
import { isLang, STRINGS, type Lang } from '../../../../lib/i18n';
import { DIAGRAMS, MERMAID_PAGE, mermaidMarkdown, SYNTAX_URL } from '../../../../lib/mermaid';
import { docsUrl, GUIDE, GUIDE_LABELS } from '../../../../lib/mermaid-guide';
import { FINISHED, samples } from '../../../../lib/mermaid-samples';
import { pageMetadata } from '../../../../lib/seo';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/mermaid'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '/mermaid', MERMAID_PAGE[lang].title, MERMAID_PAGE[lang].intro);
}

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

function Notes({ items }: { items: [string, string][] }) {
  return (
    <dl className="diagram-notes">
      {items.map(([title, text]) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>
            <InlineCode text={text} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Official({ lang, kind }: { lang: Lang; kind: string }) {
  return (
    <a href={docsUrl(kind)} target="_blank" rel="noreferrer">
      {GUIDE_LABELS[lang].official}
    </a>
  );
}

export default async function Page({ params }: PageProps<'/[lang]/mermaid'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = MERMAID_PAGE[lang];
  const { copy, copied, copyPage, copyPageHint } = STRINGS[lang];
  const drawn = samples(lang, DIAGRAMS[lang].across);
  const labels = GUIDE_LABELS[lang];
  return (
    <div className="doc">
      <article className="page">
        <div className="doc-head">
          <h1>{t.title}</h1>
          <div className="doc-head__actions">
            <CopyPage text={mermaidMarkdown()} label={copyPage} hint={copyPageHint} done={copied} />
          </div>
        </div>
        <p className="lead">{t.intro}</p>
        <Demo code={DIAGRAMS[lang].down} label="mermaid" lang={lang} t={STRINGS[lang]}>
          <Mermaid code={DIAGRAMS[lang].down} aria-label={t.down} />
        </Demo>

        <Heading id="when">{t.when}</Heading>
        <ul>
          {t.whenList.map((item) => (
            <li key={item}>
              <InlineCode text={item} />
            </li>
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

        <Heading id="choose">{t.choose}</Heading>
        <div className="props" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th>{t.want}</th>
                <th>{t.kind}</th>
                <th>{t.status}</th>
              </tr>
            </thead>
            <tbody>
              {t.chooseRows
                .filter(([, kind]) => kind in drawn)
                .map(([want, kind]) => (
                  <tr key={kind}>
                    <td>{want}</td>
                    <td>{kind}</td>
                    <td data-label={t.status}>
                      <DiagramDialog
                        name={kind}
                        code={drawn[kind]}
                        done={FINISHED.has(kind)}
                        draft={t.draft}
                        see={t.see}
                        close={t.close}
                        copy={copy}
                        copied={copied}
                        before={
                          <Notes
                            items={[
                              [labels.when, GUIDE[lang][kind][0]],
                              [labels.avoid, GUIDE[lang][kind][1]],
                            ]}
                          />
                        }
                        after={
                          <>
                            <Notes
                              items={[
                                [labels.draws, GUIDE[lang][kind][2]],
                                [labels.missing, GUIDE[lang][kind][3]],
                              ]}
                            />
                            <p>
                              <Official lang={lang} kind={kind} />
                            </p>
                          </>
                        }
                      />
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        <p>
          {t.notYet}：
          {t.chooseRows
            .filter(([, kind]) => !(kind in drawn))
            .map(([, kind]) => (
              <span key={kind}>
                {kind}（<Official lang={lang} kind={kind} />）
              </span>
            ))}
        </p>
        <ul>
          {t.chooseNotes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <Heading id="write">{t.write}</Heading>
        <ul>
          {t.writeList.map((item) => (
            <li key={item}>
              <InlineCode text={item} />
            </li>
          ))}
        </ul>
        <p>
          <a href={SYNTAX_URL} target="_blank" rel="noreferrer">
            {t.syntax}
          </a>
        </p>

        <Heading id="mistakes">{t.mistakes}</Heading>
        <ul>
          {t.mistakeList.map((item) => (
            <li key={item}>
              <InlineCode text={item} />
            </li>
          ))}
        </ul>
        <Heading id="limits">{t.limits}</Heading>
        <ul>
          {t.limitList.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>
      <Toc
        lang={lang}
        items={[
          { id: 'when', label: t.when },
          { id: 'install', label: t.install },
          { id: 'choose', label: t.choose },
          { id: 'write', label: t.write },
          { id: 'mistakes', label: t.mistakes },
          { id: 'limits', label: t.limits },
        ]}
      />
    </div>
  );
}
