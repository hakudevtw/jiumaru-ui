import { ExternalLinkIcon } from '@jiumaru-ui/icons';
import { Fragment } from 'react';
import { GUIDE } from '../lib/guide';
import { STRINGS, type Lang } from '../lib/i18n';
import { ButtonLink } from './button-link';
import { CodeBlock } from './code-block';
import { Heading } from './heading';
import { InlineCode } from './inline-code';

// what every framework needs after installing: fonts, theme and the file for assistants

const FONTS = [
  ['中文', 'LXGW WenKai Mono TC + ChenYuluoyan'],
  ['English', 'Shantell Sans'],
  ['日本語', 'Klee One + Yusei Magic'],
  ['한국어', 'Gowun Dodum + Gamja Flower'],
];

// ChenYuluoyan is the one font that is not on Google Fonts
const fontPage = (name: string) =>
  name === 'ChenYuluoyan'
    ? 'https://github.com/Chenyu-otf/chenyuluoyan_thin'
    : `https://fonts.google.com/specimen/${name.replaceAll(' ', '+')}`;

const FONT_LINKS = `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=LXGW+WenKai+Mono+TC:wght@400;700&family=Shantell+Sans:wght@400;700&family=Klee+One:wght@400;600&family=Yusei+Magic&family=Gowun+Dodum&family=Gamja+Flower&display=swap"
/>`;

const FONT_LINKS_JSX = `<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=LXGW+WenKai+Mono+TC:wght@400;700&family=Shantell+Sans:wght@400;700&family=Klee+One:wght@400;600&family=Yusei+Magic&family=Gowun+Dodum&family=Gamja+Flower&display=swap"
/>`;

const FONT_FACES = `@font-face {
  font-family: 'ChenYuluoyan';
  font-display: swap;
  src: url('https://cdn.jsdelivr.net/gh/Chenyu-otf/chenyuluoyan_thin@main/ChenYuluoyan-2.0-Thin.ttf');
}`;

// a selector stronger than the :where() in tokens.css
const CHANGE_FONTS = `[lang|='zh'] {
  --sk-font: 'Noto Sans TC', sans-serif;
  --sk-letter-spacing: 0.02em;
}`;

export function SetupNotes({ lang, head }: { lang: Lang; head: string }) {
  const t = STRINGS[lang];
  const code = (text: string, label?: string) => (
    <CodeBlock code={text} label={label} copy={t.copy} copied={t.copied} />
  );
  return (
    <>
      <Heading id="fonts">{t.fonts}</Heading>
      <p>{t.fontsText}</p>
      <div className="props">
        <table>
          <thead>
            <tr>
              <th>{t.fontsLang}</th>
              <th>{t.fontsName}</th>
            </tr>
          </thead>
          <tbody>
            {FONTS.map(([language, font]) => (
              <tr key={font}>
                <td>{language}</td>
                <td>
                  {font.split(' + ').map((name, i) => (
                    <Fragment key={name}>
                      {i > 0 && ' + '}
                      <a href={fontPage(name)} target="_blank" rel="noreferrer">
                        {name}
                        <ExternalLinkIcon className="external" />
                      </a>
                    </Fragment>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ol className="steps">
        <li>
          <strong>
            <InlineCode text={t.fontsLoad} />
          </strong>
          {code(head.endsWith('x') ? FONT_LINKS_JSX : FONT_LINKS, head)}
          {code(FONT_FACES, 'css')}
        </li>
        <li>
          <strong>{t.fontsChange}</strong>
          {code(CHANGE_FONTS, 'css')}
        </li>
      </ol>
      <Heading id="theme">{GUIDE[lang].customize}</Heading>
      <p>
        <InlineCode text={GUIDE[lang].customizeText} />
      </p>
      <p>
        <ButtonLink variant="outline" href={`/${lang}/theme`}>
          {t.themeOpen}
        </ButtonLink>
      </p>
      <Heading id="ai">{t.ai}</Heading>
      <p>
        {t.aiText}{' '}
        <a href="/llms.txt" target="_blank" rel="noreferrer">
          /llms.txt
          <ExternalLinkIcon className="external" />
        </a>
      </p>
    </>
  );
}
