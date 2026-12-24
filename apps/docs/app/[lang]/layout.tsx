import '../globals.css';
import '../title-font.css';
import { notFound } from 'next/navigation';
import { Magic } from '../../components/magic';
import { SiteHeader } from '../../components/site-header';
import { fontSheet } from '../../lib/fonts';
import { isLang, LANGS } from '../../lib/i18n';
import { SITE_URL } from '../../lib/site';

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const dynamicParams = false;
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'JIUMARU UI', template: '%s · JIUMARU UI' },
};

// the same choice as site-header.tsx, made before the first paint so a dark page never flashes white
const THEME = `try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark',t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches)}catch(e){}`;

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
        {/* the site's choice of faces; the library itself loads no font */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={fontSheet(lang)} />
      </head>
      <body>
        <SiteHeader lang={lang} />
        {children}
        <Magic lang={lang} />
        {/* nobody who reads Korean natively has seen it yet */}
        {lang === 'ko' && (
          <p className="machine-note">
            이 사이트의 한국어는 기계 번역이며 원어민의 검수를 거치지 않았습니다
          </p>
        )}
      </body>
    </html>
  );
}
