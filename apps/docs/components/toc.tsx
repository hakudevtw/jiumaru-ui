import { STRINGS, type Lang } from '../lib/i18n';

/** What is on this page, beside it. */
export function Toc({
  lang,
  items,
}: {
  lang: Lang;
  items: { id: string; label: string; sub?: boolean }[];
}) {
  return (
    <aside className="toc">
      <p>{STRINGS[lang].onThisPage}</p>
      {items.map(({ id, label, sub }) => (
        <a key={id} href={`#${id}`} data-sub={sub || undefined}>
          {label}
        </a>
      ))}
    </aside>
  );
}
