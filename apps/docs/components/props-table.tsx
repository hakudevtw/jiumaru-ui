import { ExternalLinkIcon } from '@jiumaru-ui/icons';
import { Fragment } from 'react';
import { STRINGS, type Lang } from '../lib/i18n';
import { baseUiUrl, PROPS, PROP_TEXT } from '../lib/props';
import { InlineCode } from './inline-code';

/** A union of plain values gets one chip each; anything else, such as a function, stays whole. */
const values = (type: string) => {
  const parts = type.split(' | ');
  return parts.every((part) => /^('[^']*'|\w+)$/.test(part)) ? parts : [type];
};

export function PropsTable({ slug, lang }: { slug: string; lang: Lang }) {
  const t = STRINGS[lang];
  const url = baseUiUrl(slug);
  return (
    <>
      <div className="props props--api" tabIndex={0}>
        <table>
          <thead>
            <tr>
              {[t.apiPart, t.apiName, t.apiType, t.apiDefault, t.apiText].map((head) => (
                <th key={head}>{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PROPS[slug].map(({ part, name, type, fallback, text }) => (
              <tr key={`${part}.${name}`}>
                <td>{part}</td>
                <td>
                  <code>{name}</code>
                </td>
                <td>
                  {values(type).map((value, i) => (
                    <Fragment key={value}>
                      {i > 0 && ' | '}
                      <code>{value}</code>
                    </Fragment>
                  ))}
                </td>
                <td data-label={t.apiDefault}>{fallback && <code>{fallback}</code>}</td>
                <td>
                  <InlineCode text={(text ?? PROP_TEXT[name])[lang]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {url && (
        <p>
          {t.apiMore}{' '}
          <a href={url} target="_blank" rel="noreferrer">
            {url.replace('https://', '')}
            <ExternalLinkIcon className="external" />
          </a>
        </p>
      )}
    </>
  );
}
