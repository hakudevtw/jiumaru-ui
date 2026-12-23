import { PlayIcon } from '@tegaki-ui/icons';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ButtonLink } from '../../components/button-link';
import { HomeIcons } from '../../components/home-icons';
import { HomeTry } from '../../components/home-try';
import { IconTrail } from '../../components/icon-trail';
import { ScrollHint } from '../../components/scroll-hint';
import { isLang, STRINGS } from '../../lib/i18n';
import { pageMetadata } from '../../lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '', 'TEGAKI-UI', STRINGS[lang].seoHome);
}

export default async function Page({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = STRINGS[lang];
  return (
    <main className="home">
      <IconTrail>
        <div className="hero">
          <div>
            <h1>TEGAKI-UI</h1>
            <p className="lead">{t.tagline}</p>
            <div className="home__actions">
              <ButtonLink variant="primary" href={`/${lang}/getting-started`}>
                {t.start}
                <PlayIcon />
              </ButtonLink>
              <ButtonLink variant="outline" href={`/${lang}/components`}>
                {t.components}
              </ButtonLink>
            </div>
          </div>
          <div className="hero__mascot" aria-hidden="true" />
          <ScrollHint href="#play" />
        </div>
      </IconTrail>
      <div className="home__body">
        <section id="play" className="home__play">
          <HomeTry lang={lang} />
          <HomeIcons />
        </section>
        <section className="home__end">
          <div>
            <h2>{t.principles}</h2>
            <div className="home__principles">
              {t.principleList.map(({ title, text }) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
          <ButtonLink variant="primary" size="lg" href={`/${lang}/getting-started`}>
            {t.start}
            <PlayIcon />
          </ButtonLink>
        </section>
        <p className="home__status">{t.status}</p>
      </div>
    </main>
  );
}
