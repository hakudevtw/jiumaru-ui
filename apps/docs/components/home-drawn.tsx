import { Card } from '@jiumaru-ui/react';
import { say } from '../lib/demo-words';
import { STRINGS, type Lang } from '../lib/i18n';
import { ButtonLink } from './button-link';

/** Says that there are charts and Mermaid diagrams too. The pictures are made from the real ones by
 * apps/storybook/scripts/make-home-banner.mjs, so the page does not load the code that draws them. */
export function HomeDrawn({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const w = say(lang);
  const picture = (name: string, label: string) => (
    <div
      role="img"
      aria-label={label}
      className={`home__picture home__picture--${name}`}
      style={{ maskImage: `url(/home/${name}-${lang}.webp)` }}
    />
  );
  return (
    <section className="home__drawn">
      <Card className="home__banner">
        <div className="home__banner-words">
          <h2>{t.drawn}</h2>
          <p>{t.drawnText}</p>
        </div>
        <div className="home__actions">
          <ButtonLink variant="outline" href={`/${lang}/charts`}>
            {t.dataCharts}
          </ButtonLink>
          <ButtonLink variant="outline" href={`/${lang}/mermaid`}>
            Mermaid
          </ButtonLink>
        </div>
        {picture('charts', `${w('Cups sold each season')} / ${w('Spending this month')}`)}
        {picture('diagram', t.flow.label)}
      </Card>
    </section>
  );
}
