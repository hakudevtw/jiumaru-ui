import { CoffeeIcon, MailIcon } from '@jiumaru-ui/icons';
import { Separator, StickyNote, Tape } from '@jiumaru-ui/react';
import Link from 'next/link';
import { FOOTER } from '../lib/footer';
import { GUIDE } from '../lib/guide';
import { STRINGS, type Lang } from '../lib/i18n';
import { CONTACT, LICENSE_PAGE } from '../lib/license';
import { REPO_URL, SPONSOR_URL } from '../lib/repo';
import { ButtonLink } from './button-link';
import { LanguageMenu } from './language-menu';

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const f = FOOTER[lang];
  // plain links on every page: the header keeps the charts in a menu, which is not in the HTML
  // until it opens, so a search engine would not find them there
  const lists: [string, [string, string][]][] = [
    [
      f.explore,
      [
        ['components', t.components],
        ['charts', t.dataCharts],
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
  return (
    <footer className="site-footer">
      <div className="site-footer__edge">
        <span className="site-footer__chicks" aria-hidden="true">
          {[2, 3, 4].map((n) => (
            <i key={n} />
          ))}
        </span>
        <Separator />
      </div>
      <div className="site-footer__body">
        <div className="site-footer__brand">
          <strong className="site-footer__name">
            <i aria-hidden="true" />
            JIUMARU UI
          </strong>
          <span>{f.intro}</span>
          <LanguageMenu lang={lang} named />
        </div>
        {lists.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <strong aria-hidden="true">{title}</strong>
            <Separator aria-hidden="true" />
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
        <StickyNote className="site-footer__work" rough={1}>
          <Tape position="top" />
          <strong>{f.work}</strong>
          <p>{f.workText}</p>
          <div className="site-footer__buttons">
            <ButtonLink variant="outline" size="sm" href={`mailto:${CONTACT}`}>
              <MailIcon />
              {LICENSE_PAGE[lang].write}
            </ButtonLink>
            <ButtonLink
              variant="outline"
              size="sm"
              className="site-footer__sponsor"
              href={SPONSOR_URL}
              newTab
            >
              <CoffeeIcon />
              {f.coffee}
            </ButtonLink>
          </div>
        </StickyNote>
      </div>
      <div className="site-footer__end">
        <span>© 2026</span>
        <span>
          {f.drawings} <span lang="en">jiumaru</span>
        </span>
        <span>
          {f.code} <span lang="en">maomaru</span>
        </span>
      </div>
    </footer>
  );
}
