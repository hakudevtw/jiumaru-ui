import type { Metadata } from 'next';
import '../globals.css';
import '../title-font.css';
import { notFound } from 'next/navigation';
import { Countdown } from '../../components/countdown';
import { InlineScript } from '../../components/inline-script';
import { Magic } from '../../components/magic';
import { RouteProgress } from '../../components/route-progress';
import { SiteFooter } from '../../components/site-footer';
import { SiteHeader } from '../../components/site-header';
import { WorkButton } from '../../components/work-button';
import { SiteToaster } from '../../components/site-toaster';
import { BackToTop } from '@jiumaru-ui/react';
import { fontSheet } from '../../lib/fonts';
import { isLang, LANGS, STRINGS } from '../../lib/i18n';
import { OPEN_SCRIPT } from '../../lib/launch';
import { SITE_URL } from '../../lib/site';

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const dynamicParams = false;
const LOCALES = { 'zh-Hant': 'zh_TW', en: 'en_US', ja: 'ja_JP', ko: 'ko_KR' };

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: 'JIUMARU UI', template: '%s · JIUMARU UI' },
    // in public/, so the address is the same one the manifest names
    icons: { icon: { url: '/icon.svg', type: 'image/svg+xml' }, apple: '/apple-icon.png' },
    // here, beside opengraph-image.png: a page that sets openGraph itself loses the image
    openGraph: { type: 'website', siteName: 'JIUMARU UI', locale: LOCALES[lang] },
  };
}

// the same choice as site-header.tsx, made before the first paint so a dark page never flashes white
const THEME = `try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark',t==='dark')}catch(e){}`;

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <InlineScript html={THEME} />
        <InlineScript html={OPEN_SCRIPT} />
        {/* by hand, to send cookies: the site is behind Cloudflare Access until launch */}
        <link rel="manifest" href="/manifest.webmanifest" crossOrigin="use-credentials" />
        {/* the site's choice of faces; the library itself loads no font */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={fontSheet(lang)} />
      </head>
      <body>
        <Countdown lang={lang} />
        <SiteHeader lang={lang} />
        <RouteProgress lang={lang} />
        {children}
        <SiteFooter lang={lang} />
        <Magic lang={lang} />
        <WorkButton lang={lang} />
        <BackToTop className="to-top" label={STRINGS[lang].toTop} />
        <SiteToaster />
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
