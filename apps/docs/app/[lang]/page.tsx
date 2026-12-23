import {
  CalendarIcon,
  HeartIcon,
  HouseIcon,
  MailIcon,
  PigIcon,
  RabbitIcon,
  SearchIcon,
  SmileIcon,
  StarIcon,
  ZapIcon,
} from '@tegaki-ui/icons';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { HomeTry } from '../../components/home-try';
import { IconTrail } from '../../components/icon-trail';
import { isLang, STRINGS } from '../../lib/i18n';
import { pageMetadata } from '../../lib/seo';

const ICONS = [
  HeartIcon,
  StarIcon,
  SmileIcon,
  RabbitIcon,
  PigIcon,
  HouseIcon,
  MailIcon,
  CalendarIcon,
  ZapIcon,
  SearchIcon,
];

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
              <Link className="sk-btn sk-btn--primary" href={`/${lang}/getting-started`}>
                {t.start}
              </Link>
              <Link className="sk-btn sk-btn--outline" href={`/${lang}/components`}>
                {t.components}
              </Link>
            </div>
          </div>
          <div className="hero__mascot" aria-hidden="true" />
        </div>
      </IconTrail>
      <div className="home__body">
        <section>
          <HomeTry lang={lang} />
          <Link href={`/${lang}/components`}>{t.allComponents}</Link>
        </section>
        <section>
          <h2>{t.icons}</h2>
          <div className="home__icons" aria-hidden="true">
            {ICONS.map((Icon, i) => (
              <Icon key={i} />
            ))}
          </div>
          <Link href={`/${lang}/icons`}>{t.allIcons}</Link>
        </section>
        <section>
          <h2 data-placeholder="design-principles">{t.principles}</h2>
          <p>{t.principlesTodo}</p>
        </section>
        <p className="home__status">{t.status}</p>
      </div>
    </main>
  );
}
