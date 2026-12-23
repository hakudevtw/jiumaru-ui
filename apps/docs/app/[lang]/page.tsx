import { PlayIcon } from '@jiumaru-ui/icons';
import { Separator } from '@jiumaru-ui/react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ButtonLink } from '../../components/button-link';
import { HomeIcons } from '../../components/home-icons';
import { HomeTry } from '../../components/home-try';
import { IconParade } from '../../components/icon-parade';
import { IconTrail } from '../../components/icon-trail';
import { Mascot } from '../../components/mascot';
import { ScrollHint } from '../../components/scroll-hint';
import { isLang, STRINGS } from '../../lib/i18n';
import { pageMetadata } from '../../lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '', 'JIUMARU UI', STRINGS[lang].seoHome);
}

export default async function Page({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = STRINGS[lang];
  return (
    <main className="home">
      <IconTrail>
        <div className="hero">
          <IconParade />
          <div className="hero__stage">
            <Mascot />
            <div className="hero__words">
              <h1>JIUMARU UI</h1>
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
          </div>
          <Separator className="hero__edge" />
          <ScrollHint href="#play" />
        </div>
      </IconTrail>
      <div className="home__body">
        <section id="play" className="home__play">
          <HomeTry lang={lang} />
          <HomeIcons />
        </section>
        <Separator />
        <section className="home__end">
          <h2>{t.principles}</h2>
          <p className="home__principles">{t.principlesText}</p>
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
