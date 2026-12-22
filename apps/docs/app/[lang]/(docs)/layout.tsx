import { notFound } from 'next/navigation';
import { Sidebar } from '../../../components/sidebar';
import { isLang } from '../../../lib/i18n';

export default async function DocsLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <div className="shell">
      <Sidebar lang={lang} />
      <main>{children}</main>
    </div>
  );
}
