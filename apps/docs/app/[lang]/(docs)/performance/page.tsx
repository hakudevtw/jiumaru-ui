import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Heading } from '../../../../components/heading';
import { Toc } from '../../../../components/toc';
import { InlineCode } from '../../../../components/inline-code';
import { GUIDE } from '../../../../lib/guide';
import { isLang, STRINGS } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/seo';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/performance'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '/performance', STRINGS[lang].seoPerformance, GUIDE[lang].intro);
}

export default async function Page({ params }: PageProps<'/[lang]/performance'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const g = GUIDE[lang];
  // measured on a Vite 8 build of the packed packages, gzipped, minus a React-only app
  const sizes = [
    [g.oneButton, '54 KB', '3 KB'],
    [g.oneIcon, '0 KB', '1 KB'],
    [g.everything, '232 KB', '142 KB'],
  ];
  return (
    <div className="doc">
      <article className="page">
        <h1>{g.performance}</h1>
        <p className="lead">{g.intro}</p>
        <Heading id="sizes">{g.sizes}</Heading>
        <p>{g.sizesText}</p>
        <div className="props">
          <table>
            <thead>
              <tr>
                <th>{g.what}</th>
                <th>CSS</th>
                <th>JS</th>
              </tr>
            </thead>
            <tbody>
              {sizes.map(([what, css, js]) => (
                <tr key={what}>
                  <td>{what}</td>
                  <td>{css}</td>
                  <td>{js}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Heading id="drawings">{g.drawings}</Heading>
        <p>{g.drawingsText}</p>
        <ul>
          {g.drawingsList.map((item) => (
            <li key={item}>
              <InlineCode text={item} />
            </li>
          ))}
        </ul>
        <Heading id="art">{g.art}</Heading>
        <p>{g.artText}</p>
        <Heading id="fonts">{g.fonts}</Heading>
        <p>{g.fontsText}</p>
        <ul>
          {g.fontsList.map((item) => (
            <li key={item}>
              <InlineCode text={item} />
            </li>
          ))}
        </ul>
        <Heading id="tradeoffs">{g.tradeoffs}</Heading>
        <ul>
          {g.tradeoffsList.map((item) => (
            <li key={item}>
              <InlineCode text={item} />
            </li>
          ))}
        </ul>
        <Heading id="limits">{g.limits}</Heading>
        <ul>
          {g.limitsList.map((item) => (
            <li key={item}>
              <InlineCode text={item} />
            </li>
          ))}
        </ul>
      </article>
      <Toc
        lang={lang}
        items={[
          { id: 'sizes', label: g.sizes },
          { id: 'drawings', label: g.drawings },
          { id: 'art', label: g.art },
          { id: 'fonts', label: g.fonts },
          { id: 'tradeoffs', label: g.tradeoffs },
          { id: 'limits', label: g.limits },
        ]}
      />
    </div>
  );
}
