import { PlayIcon } from '@jiumaru-ui/icons';
import { Separator } from '@jiumaru-ui/react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ButtonLink } from '../../components/button-link';
import { HomeIcons } from '../../components/home-icons';
import { HomeDrawn } from '../../components/home-drawn';
import { HomeTry } from '../../components/home-try';
import { IconParade } from '../../components/icon-parade';
import { IconTrail } from '../../components/icon-trail';
import { MascotHello } from '../../components/mascot-hello';
import { ScrollHint } from '../../components/scroll-hint';
import { REPO_URL } from '../../lib/repo';
import { SITE_URL } from '../../lib/site';
import { JsonLd } from '../../components/json-ld';
import { isLang, STRINGS } from '../../lib/i18n';
import { pageMetadata } from '../../lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '', STRINGS[lang].seoHomeTitle, STRINGS[lang].seoHome);
}

export default async function Page({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = STRINGS[lang];
  const [beforeLink, afterLink] = t.status.split(t.statusLink);
  return (
    <main className="home">
      <JsonLd
        data={{
          '@type': 'SoftwareSourceCode',
          name: 'JIUMARU UI',
          description: t.seoHome,
          url: `${SITE_URL}/${lang}`,
          codeRepository: REPO_URL,
          programmingLanguage: 'TypeScript',
          runtimePlatform: 'React',
          license: `${SITE_URL}/${lang}/license`,
          author: [
            { '@type': 'Person', name: 'Jiumaru' },
            { '@type': 'Person', name: 'Maomaru' },
          ],
        }}
      />
      {/* a mask in the CSS, so the browser would only ask for it once the CSS is in. A mask is
          fetched with CORS, and the preload has to match or it is downloaded twice */}
      <link
        rel="preload"
        as="image"
        href="/mascot-body.svg"
        crossOrigin="anonymous"
        fetchPriority="high"
      />
      <IconTrail>
        <div className="hero">
          <IconParade />
          <MascotHello intros={t.mascotIntros}>
            <h1>JIUMARU UI</h1>
            <p className="lead">{t.tagline}</p>
            <div className="home__actions">
              <ButtonLink variant="outline" href={`/${lang}/components`}>
                {t.components}
              </ButtonLink>
              <ButtonLink variant="primary" href={`/${lang}/installation`}>
                {t.start}
                <PlayIcon />
              </ButtonLink>
            </div>
          </MascotHello>
          <Separator className="hero__edge" />
          <ScrollHint href="#play" />
        </div>
      </IconTrail>
      <div className="home__body">
        <section id="play" className="home__play">
          <HomeTry lang={lang} />
          <HomeIcons />
        </section>
        <HomeDrawn lang={lang} />
        <Separator />
        <section className="home__end">
          <h2>{t.principles}</h2>
          <div>
            <p className="home__principles">{t.principlesText}</p>
            <p className="home__status">
              {beforeLink}
              <Link href={`/${lang}/license`}>{t.statusLink}</Link>
              {afterLink}
            </p>
          </div>
          <ButtonLink variant="primary" size="lg" href={`/${lang}/installation`}>
            {t.start}
            <PlayIcon />
          </ButtonLink>
        </section>
      </div>
    </main>
  );
}
