import { STRINGS, type Lang } from '../lib/i18n';
import { baseUiUrl, PROPS, PROP_TEXT } from '../lib/props';

export function PropsTable({ slug, lang }: { slug: string; lang: Lang }) {
  const t = STRINGS[lang];
  const url = baseUiUrl(slug);
  return (
    <>
      <div className="props" tabIndex={0}>
        <table>
          <thead>
            <tr>
              {[t.apiPart, t.apiName, t.apiType, t.apiDefault, t.apiText].map((head) => (
                <th key={head}>{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PROPS[slug].map(({ part, name, type, fallback }) => (
              <tr key={`${part}.${name}`}>
                <td>{part}</td>
                <td>
                  <code>{name}</code>
                </td>
                <td>
                  <code>{type}</code>
                </td>
                <td>{fallback && <code>{fallback}</code>}</td>
                <td>{PROP_TEXT[name][lang]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {url && (
        <p>
          {t.apiMore}{' '}
          <a href={url} target="_blank" rel="noreferrer">
            {url.replace('https://', '')} ↗
          </a>
        </p>
      )}
    </>
  );
}
