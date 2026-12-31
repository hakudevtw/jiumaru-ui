import { ExternalLinkIcon } from '@jiumaru-ui/icons';
import { Separator } from '@jiumaru-ui/react';
import Link from 'next/link';
import { BLOCKS } from '../lib/blocks';
import { CHANGELOG } from '../lib/changelog';
import { FOOTER } from '../lib/footer';
import { GUIDE } from '../lib/guide';
import { STRINGS, type Lang } from '../lib/i18n';
import { LICENSE_PAGE } from '../lib/license';
import { REPO_URL } from '../lib/repo';
import { SHOWCASE } from '../lib/showcase';
import { WHEN } from '../lib/when';
import { LanguageMenu } from './language-menu';
import { SponsorButton } from './sponsor-button';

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
        ['examples', BLOCKS[lang].title],
        ['showcase', SHOWCASE[lang].title],
        ['icons', t.icons],
        ['theme', t.theme],
      ],
    ],
    [
      GUIDE[lang].guides,
      [
        ['installation', t.start],
        ['when', WHEN[lang].title],
        ['performance', GUIDE[lang].performance],
        ['changelog', CHANGELOG[lang].title],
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
                    <ExternalLinkIcon className="external" />
                  </a>
                </li>
              )}
            </ul>
          </nav>
        ))}
        <div className="site-footer__support">
          <strong>{f.work}</strong>
          <Separator aria-hidden="true" />
          <span>{f.thanks}</span>
          <SponsorButton label={f.coffee} />
        </div>
      </div>
      <div className="site-footer__end">
        <span>© 2026</span>
        <span>
          {f.drawings} <span lang="en">Jiumaru</span>
        </span>
        <span>
          {f.code} <span lang="en">Maomaru</span>
        </span>
      </div>
    </footer>
  );
}
