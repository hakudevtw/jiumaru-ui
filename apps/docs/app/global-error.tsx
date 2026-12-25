'use client';
import './globals.css';
import './title-font.css';
import { Broken } from '../components/broken';
import { fontSheet } from '../lib/fonts';
import { isLang } from '../lib/i18n';

/** For a crash in the layout itself, so it brings its own <html>. */
export default function GlobalError() {
  const inBrowser = typeof window !== 'undefined';
  const first = inBrowser ? window.location.pathname.split('/')[1] : '';
  const lang = isLang(first) ? first : 'en';
  const dark = inBrowser && document.documentElement.classList.contains('dark');
  return (
    <html lang={lang} className={dark ? 'dark' : undefined} suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href={fontSheet(lang)} />
      </head>
      <body suppressHydrationWarning>
        <Broken lang={lang} />
      </body>
    </html>
  );
}
