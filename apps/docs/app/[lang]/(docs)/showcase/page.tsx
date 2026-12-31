import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ButtonLink } from '../../../../components/button-link';
import { MascotSays } from '../../../../components/lost';
import { isLang } from '../../../../lib/i18n';
import { REPO_URL } from '../../../../lib/repo';
import { pageMetadata } from '../../../../lib/seo';
import { SHOWCASE } from '../../../../lib/showcase';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/showcase'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '/showcase', SHOWCASE[lang].title, SHOWCASE[lang].intro);
}

export default async function Page({ params }: PageProps<'/[lang]/showcase'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = SHOWCASE[lang];
  return (
    <div className="doc">
      <article className="page showcase">
        <h1>{t.title}</h1>
        <p className="lead">{t.intro}</p>
        <MascotSays title={t.waiting} text={t.waitingText} />
        <p className="showcase__send">
          <ButtonLink
            variant="primary"
            href={`${REPO_URL}/issues/new?template=showcase.yml`}
            newTab
          >
            {t.send}
          </ButtonLink>
        </p>
        <p className="showcase__send">{t.note}</p>
      </article>
    </div>
  );
}
