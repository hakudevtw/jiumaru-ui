import '../globals.css';
import '../title-font.css';
import { notFound } from 'next/navigation';
import { SiteHeader } from '../../components/site-header';
import { fontSheet } from '../../lib/fonts';
import { isLang, LANGS } from '../../lib/i18n';

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const dynamicParams = false;
export const metadata = { title: { default: 'JIUMARU UI', template: '%s · JIUMARU UI' } };

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        {/* the site's choice of faces; the library itself loads no font */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={fontSheet(lang)} />
      </head>
      <body>
        <SiteHeader lang={lang} />
        {children}
      </body>
    </html>
  );
}
