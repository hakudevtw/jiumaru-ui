import type { Metadata } from 'next';
import { LANGS } from '../lib/i18n';

export const metadata: Metadata = { title: '404 · JIUMARU UI', robots: { index: false } };

// the language in the address, else as public/index.html picks it
const GO = `var have={zh:'zh-Hant',en:'en',ja:'ja',ko:'ko'},all=Object.values(have),lang=location.pathname.split('/')[1];
if(!all.includes(lang))try{lang=localStorage.getItem('lang')}catch(e){}
if(!all.includes(lang))lang=navigator.languages.map(function(l){return have[l.split('-')[0]]}).find(Boolean)||'en';
location.replace('/'+lang+'/404')`;

/** An address without a language has no layout to show a page in, so this only sends on to [lang]/404. */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: GO }} />
      </head>
      <body>
        <noscript>
          <p>404</p>
          {LANGS.map((lang) => (
            <p key={lang}>
              <a href={`/${lang}`}>{lang}</a>
            </p>
          ))}
        </noscript>
      </body>
    </html>
  );
}
