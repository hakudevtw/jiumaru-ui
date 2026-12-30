import { ExternalLinkIcon } from '@jiumaru-ui/icons';
import { Mermaid } from '@jiumaru-ui/mermaid';
import type { Metadata } from 'next';
import { Fragment } from 'react';
import { notFound } from 'next/navigation';
import { CodeBlock } from '../../../../components/code-block';
import { CopyPage } from '../../../../components/copy-page';
import { DiagramDialog } from '../../../../components/diagram-dialog';
import { Demo } from '../../../../components/example';
import { Heading } from '../../../../components/heading';
import { InlineCode } from '../../../../components/inline-code';
import { Toc } from '../../../../components/toc';
import { isLang, STRINGS } from '../../../../lib/i18n';
import {
  DIAGRAMS,
  GROUPS,
  MERMAID_PAGE,
  mermaidMarkdown,
  SYNTAX_URL,
} from '../../../../lib/mermaid';
import { docsUrl, GUIDE, GUIDE_LABELS } from '../../../../lib/mermaid-guide';
import { samples } from '../../../../lib/mermaid-samples';
import { pageMetadata } from '../../../../lib/seo';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/mermaid'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '/mermaid', STRINGS[lang].seoMermaid, STRINGS[lang].seoMermaidText);
}

const COMPONENT = `import { Mermaid } from '@jiumaru-ui/mermaid';

<Mermaid
  aria-label="How an order is handled"
  code={\`flowchart TD
  A[Order] --> B[Ship]\`}
/>`;

/** Two things the list of syntax only names, drawn: colours, and a heavy line for the slowest way. */
const EXTRAS = {
  'zh-Hant': {
    colour: ['上色', ['開始', '通過', '待確認', '退回', '自己指定的顏色'], '上色的流程圖'],
    path: ['箭線圖（要徑）', ['天', '要徑用 `==>` 畫成不一樣的線'], '箭線圖 要徑用不一樣的線'],
  },
  en: {
    colour: [
      'Colours',
      ['Start', 'Passed', 'To check', 'Sent back', 'A colour of your own'],
      'A coloured flowchart',
    ],
    path: [
      'Arrow diagram (critical path)',
      ['d', 'Draw the critical path with `==>`, so that it stands out'],
      'An arrow diagram with its critical path marked',
    ],
  },
  ja: {
    colour: [
      '色を付ける',
      ['開始', '合格', '確認待ち', '差し戻し', '自分で決めた色'],
      '色を付けたフローチャート',
    ],
    path: [
      'アロー・ダイアグラム（クリティカルパス）',
      ['日', 'クリティカルパスは `==>` で描くと目立つ'],
      'クリティカルパスを示したアロー・ダイアグラム',
    ],
  },
  ko: {
    colour: ['색 넣기', ['시작', '통과', '확인 대기', '반려', '직접 정한 색'], '색을 넣은 순서도'],
    path: [
      '화살표 다이어그램 (주 경로)',
      ['일', '주 경로는 `==>`로 그려 눈에 띄게 합니다'],
      '주 경로를 표시한 화살표 다이어그램',
    ],
  },
} as const;

const coloured = ([a, b, c, d, e]: readonly string[]) => `flowchart LR
  A([${a}]):::info --> B[${b}]:::success --> C{${c}}:::warning --> D(${d}):::error
  D --> E[${e}]
  style E fill:#e8dcf5,stroke:#7a5aa8`;

const arrows = (day: string) => `flowchart LR
  S((1)) ==>|A 3${day}| B((2))
  S -->|B 2${day}| C((3))
  B ==>|C 4${day}| D((4))
  C -->|D 1${day}| D
  D ==>|E 2${day}| E((5))`;

const AUTO = `import '@jiumaru-ui/mermaid/auto';

// <pre class="mermaid">
//   flowchart TD
//     A --> B
// </pre>`;

export default async function Page({ params }: PageProps<'/[lang]/mermaid'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = MERMAID_PAGE[lang];
  const extra = EXTRAS[lang];
  const { copy, copied, copyPage, copyPageHint } = STRINGS[lang];
  const drawn = samples(lang, DIAGRAMS[lang].across);
  const labels = { ...GUIDE_LABELS[lang], badFor: STRINGS[lang].badFor };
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
        <h3>{t.component}</h3>
        <p className="credit-text">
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
        {GROUPS.map((kinds, group) => (
          <Fragment key={t.groups[group]}>
            <h3>{t.groups[group]}</h3>
            <div className="props kinds">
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
                    .filter(([, kind]) => kinds.includes(kind))
                    .map(([want, kind]) => (
                      <tr key={kind}>
                        <td>{want}</td>
                        <td>{kind}</td>
                        <td data-label={t.status}>
                          <DiagramDialog
                            name={kind}
                            code={drawn[kind]}
                            see={t.see}
                            close={t.close}
                            copy={copy}
                            copied={copied}
                            note={GUIDE[lang][kind]}
                            labels={labels}
                            url={docsUrl(kind)}
                          />
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </Fragment>
        ))}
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
            <ExternalLinkIcon className="external" />
          </a>
        </p>

        <h3>{extra.colour[0]}</h3>
        <Demo code={coloured(extra.colour[1])} label="mermaid" lang={lang} t={STRINGS[lang]}>
          <Mermaid code={coloured(extra.colour[1])} aria-label={extra.colour[2]} />
        </Demo>
        <h3>{extra.path[0]}</h3>
        <p>
          <InlineCode text={extra.path[1][1]} />
        </p>
        <Demo code={arrows(extra.path[1][0])} label="mermaid" lang={lang} t={STRINGS[lang]}>
          <Mermaid code={arrows(extra.path[1][0])} aria-label={extra.path[2]} />
        </Demo>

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
            <li key={item}>
              <InlineCode text={item} />
            </li>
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
