import '../globals.css';
import { notFound } from 'next/navigation';
import { SiteHeader } from '../../components/site-header';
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
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=LXGW+WenKai+Mono+TC:wght@400;700&family=LXGW+WenKai+TC:wght@400;700&family=Klee+One:wght@400;600&family=Shantell+Sans:wght@400;700&family=Gaegu:wght@400;700&family=Gamja+Flower&family=Gowun+Dodum&display=swap"
        />
      </head>
      <body>
        <SiteHeader lang={lang} />
        {children}
      </body>
    </html>
  );
}
