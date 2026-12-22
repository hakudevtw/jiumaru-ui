import type { Strings } from '../lib/i18n';
import { exampleSource } from '../lib/source';
import { CodeBlock } from './code-block';

/** A live preview with its code folded underneath. */
export async function Example({ slug, name, t }: { slug: string; name: string; t: Strings }) {
  // the code shown is the file that renders the preview, so the two cannot drift apart
  const source = await exampleSource(slug, name);
  const { default: Preview } = await import(`../examples/${slug}/${name}`);
  return (
    <div className="example">
      {/* the examples are written in English */}
      <div className="preview-box" lang="en">
        <Preview />
      </div>
      <details>
        <summary>{t.showCode}</summary>
        <CodeBlock code={source} copy={t.copy} copied={t.copied} />
      </details>
    </div>
  );
}
