import { Card, Tape } from '@jiumaru-ui/react';
import Link from 'next/link';
import { say } from '../lib/demo-words';
import sizes from '../lib/home-pictures.json';
import { STRINGS, type Lang } from '../lib/i18n';

/** Says that there are charts and Mermaid diagrams too; each picture leads to its page. They are made
 * from the real ones by apps/storybook/scripts/make-home-banner.mjs, so the page does not load the
 * code that draws them. */
export function HomeDrawn({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const w = say(lang);
  const pictures = [
    ['bars', 'charts', `${t.dataCharts}: ${w('Cups sold each season')}`],
    ['donut', 'charts', `${t.dataCharts}: ${w('Spending this month')}`],
    ['diagram', 'mermaid', `Mermaid: ${t.flow.label}`],
  ] as const;
  return (
    <section className="home__drawn">
      <Card className="home__banner">
        <Tape variant={2} position="top-right" />
        <h2>{t.drawn}</h2>
        <p>{t.drawnText}</p>
        <div className="home__pictures">
          {pictures.map(([name, page, label]) => {
            const [width, height] = sizes[`${name}-${lang}`];
            return (
              <Link
                key={name}
                href={`/${lang}/${page}`}
                aria-label={label}
                className={`home__picture home__picture--${name}`}
                // as wide as it was drawn, against the others: one scale for all three
                style={{ flexGrow: width, aspectRatio: `${width} / ${height}` }}
              >
                <span style={{ maskImage: `url(/home/${name}-${lang}.webp)` }} />
              </Link>
            );
          })}
        </div>
      </Card>
    </section>
  );
}
