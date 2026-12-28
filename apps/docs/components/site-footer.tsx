'use client';
import { MailIcon } from '@jiumaru-ui/icons';
import { Separator, StickyNote, Tape } from '@jiumaru-ui/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FOOTER } from '../lib/footer';
import { GUIDE } from '../lib/guide';
import { LANG_NAMES, LANGS, STRINGS, type Lang } from '../lib/i18n';
import { CONTACT, LICENSE_PAGE } from '../lib/license';
import { REPO_URL } from '../lib/repo';
import { store } from '../lib/storage';
import { ButtonLink } from './button-link';
import { MascotSays } from './lost';

export type FooterLayout = 'peek' | 'says' | 'note';

export function SiteFooter({ lang, layout = 'peek' }: { lang: Lang; layout?: FooterLayout }) {
  const t = STRINGS[lang];
  const f = FOOTER[lang];
  const path = usePathname();
  // plain links on every page: the header keeps the charts and the languages in menus, which are
  // not in the HTML until they open, so a search engine would not find them there
  const lists: [string, [string, string][]][] = [
    [
      f.explore,
      [
        ['components', t.components],
        ['charts', t.charts],
        ['mermaid', 'Mermaid'],
        ['icons', t.icons],
        ['theme', t.theme],
      ],
    ],
    [
      GUIDE[lang].guides,
      [
        ['installation', t.start],
        ['performance', GUIDE[lang].performance],
        ['license', LICENSE_PAGE[lang].title],
      ],
    ],
  ];
  const mail = (
    <ButtonLink variant="outline" size="sm" href={`mailto:${CONTACT}`}>
      <MailIcon />
      {LICENSE_PAGE[lang].write}
    </ButtonLink>
  );
  return (
    <footer className={`site-footer site-footer--${layout}`}>
      {layout === 'says' ? (
        <div className="site-footer__says">
          <MascotSays title={f.work} text={f.workText} />
          {mail}
        </div>
      ) : (
        <div className="site-footer__edge">
          <span className="site-footer__chicks" aria-hidden="true">
            {(layout === 'note' ? [1, 2, 3, 4] : [1]).map((n) => (
              <i key={n} />
            ))}
          </span>
          <Separator />
        </div>
      )}
      <div className="site-footer__body">
        <div className="site-footer__brand">
          <strong>JIUMARU UI</strong>
          <span>{f.intro}</span>
        </div>
        {lists.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <strong aria-hidden="true">{title}</strong>
            <ul>
              {links.map(([page, label]) => (
                <li key={page}>
                  <Link href={`/${lang}/${page}`}>{label}</Link>
                </li>
              ))}
              {title === GUIDE[lang].guides && (
                <li>
                  <a href={REPO_URL} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </li>
              )}
            </ul>
          </nav>
        ))}
        {layout === 'peek' && (
          <div className="site-footer__work">
            <strong>{f.work}</strong>
            <span>{f.workText}</span>
            {mail}
          </div>
        )}
        {layout === 'note' && (
          <StickyNote className="site-footer__work" rough={1}>
            <Tape position="top" />
            <strong>{f.work}</strong>
            <span>{f.workText}</span>
            {mail}
          </StickyNote>
        )}
      </div>
      <div className="site-footer__end">
        <span>
          <span>© 2026</span>
          <span>
            {f.drawings} <span lang="en">jiumaru</span>
          </span>
          <span>
            {f.code} <span lang="en">maomaru</span>
          </span>
        </span>
        <nav aria-label={t.language}>
          <ul>
            {LANGS.map((other) => (
              <li key={other}>
                <Link
                  href={path.replace(`/${lang}`, `/${other}`)}
                  hrefLang={other}
                  lang={other}
                  aria-current={other === lang ? 'true' : undefined}
                  // public/index.html reads it: a choice made here beats the browser's language
                  onClick={() => store('lang', other)}
                >
                  {LANG_NAMES[other]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
