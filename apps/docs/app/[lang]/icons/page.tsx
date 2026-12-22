import { notFound } from 'next/navigation';
import { IconBrowser } from '../../../components/icon-browser';
import { isLang } from '../../../lib/i18n';

export const metadata = { title: 'icons · tegaki-ui' };

export default async function Page({ params }: PageProps<'/[lang]/icons'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <div className="icons-page">
      <IconBrowser lang={lang} />
    </div>
  );
}
