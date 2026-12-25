import type { ReactNode } from 'react';
import type { Lang, Strings } from '../lib/i18n';
import { exampleSource } from '../lib/source';
import { CodeBlock } from './code-block';

/** A live preview with its code folded underneath. */
export async function Example({
  slug,
  name,
  t,
  lang = 'en',
}: {
  slug: string;
  name: string;
  t: Strings;
  /** The language of the file to show; only the top example of a page has other than English. */
  lang?: Lang;
}) {
  const file = lang === 'en' ? name : `${name}.${lang}`;
  // the code shown is the file that renders the preview, so the two cannot drift apart
  const source = await exampleSource(slug, file);
  const { default: Preview } = await import(`../examples/${slug}/${file}`);
  return (
    <Demo code={source} lang={lang} t={t}>
      <Preview />
    </Demo>
  );
}

/** The box itself: what is shown, and under it the code that made it. */
export function Demo({
  children,
  code,
  label,
  lang,
  t,
}: {
  children: ReactNode;
  code: string;
  label?: string;
  lang: Lang;
  t: Strings;
}) {
  return (
    <div className="example">
      <div className="preview-box" lang={lang}>
        {children}
      </div>
      <details>
        <summary>
          <span className="sk-arrow" aria-hidden="true">
            <i className="sk-arrow__body" />
            <i className="sk-arrow__shade" />
            <i className="sk-arrow__shade-up" />
          </span>
          {t.showCode}
        </summary>
        <CodeBlock code={code} label={label} copy={t.copy} copied={t.copied} />
      </details>
    </div>
  );
}
