import { Card, Tape } from '@jiumaru-ui/react';
import { say } from '../lib/demo-words';
import sizes from '../lib/home-pictures.json';
import { STRINGS, type Lang } from '../lib/i18n';

/** Says that there are charts and Mermaid diagrams too: only pictures, nothing to press. They are made
 * from the real ones by apps/storybook/scripts/make-home-banner.mjs, so the page does not load the
 * code that draws them. */
export function HomeDrawn({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const w = say(lang);
  const pictures = [
    ['bars', w('Cups sold each season')],
    ['donut', w('Spending this month')],
    ['diagram', t.flow.label],
  ] as const;
  return (
    <section className="home__drawn">
      <Card className="home__banner">
        <Tape variant={2} position="top-right" />
        <h2>{t.drawn}</h2>
        <p>{t.drawnText}</p>
        <div className="home__pictures">
          {pictures.map(([name, label]) => {
            const [width, height] = sizes[`${name}-${lang}`];
            return (
              <div
                key={name}
                role="img"
                aria-label={label}
                className={`home__picture home__picture--${name}`}
                // as wide as it was drawn, against the others: one scale for all three
                style={{ flexGrow: width, aspectRatio: `${width} / ${height}` }}
              >
                <span style={{ maskImage: `url(/home/${name}-${lang}.webp)` }} />
              </div>
            );
          })}
        </div>
      </Card>
    </section>
  );
}
