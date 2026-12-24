'use client';
import { HeartIcon, SparklesIcon, StarIcon } from '@jiumaru-ui/icons';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { STRINGS, type Lang } from '../lib/i18n';
import wand from '../lib/wand.json';

/** Until the words have been read and the page behind may show, in ms. */
const SHOW = 2300;
/** Fading out, in ms; as long as the `.magic--leaving` transition in globals.css. */
const LEAVE = 350;
/** Set once it has played, so it plays once per visit (per tab). */
const SEEN = 'magic';

/** Her star with the highlighter's yellow in it, like the one on the wand. */
function YellowStar() {
  return (
    <>
      <svg className="magic__yellow" viewBox="144 16 480 480">
        <path transform="translate(0 1152) scale(.1 -.1)" d={wand.star} />
      </svg>
      <StarIcon />
    </>
  );
}

/** Sprayed out of the wand's star, one after another: how far to the side, up, and down again (px). */
const SPRAY = Array.from({ length: 26 }, (_, i) => ({
  Icon: [YellowStar, SparklesIcon, YellowStar, HeartIcon][i % 4],
  // jumps from side to side, so neighbours in time are not neighbours on the screen
  side: (((i * 11) % 26) - 12.5) * 8,
  up: 26 + ((i * 7) % 10) * 6,
  down: 24 + ((i * 5) % 7) * 7,
  size: 10 + ((i * 3) % 4) * 2,
  turn: ((i * 13) % 9) * 40 - 160,
}));

/**
 * The first big button pressed on the home page starts a little magic: a small wand in the middle
 * of the screen sprays stars, the words under it say what is coming, and the page is there.
 * It sits in the layout because it has to outlive the home page. A press or Esc skips it.
 */
export function Magic({ lang }: { lang: Lang }) {
  const router = useRouter();
  const path = usePathname();
  const home = path === `/${lang}`;
  const [href, setHref] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const [first, second] = STRINGS[lang].magic;

  // fetch the letters before they are needed
  useEffect(() => {
    if (!home || !box.current) return;
    const { fontFamily, fontWeight } = getComputedStyle(box.current);
    void document.fonts.load(`${fontWeight} 40px ${fontFamily}`, first + second).catch(() => {});
  }, [home, first, second]);

  useEffect(() => {
    if (!home) return;
    // before React's own listener, so the link sees that its press is taken
    const press = (event: MouseEvent) => {
      const link =
        event.target instanceof Element &&
        event.target.closest<HTMLAnchorElement>('.home a.sk-btn[href^="/"]');
      if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      try {
        if (sessionStorage.getItem(SEEN)) return;
        sessionStorage.setItem(SEEN, '1');
      } catch {
        // without storage it would play every time
        return;
      }
      event.preventDefault();
      const to = link.getAttribute('href')!;
      router.prefetch(to);
      setDone(false);
      setHref(to);
    };
    document.addEventListener('click', press, true);
    return () => document.removeEventListener('click', press, true);
  }, [home, router]);

  const finish = useCallback(() => {
    setDone(true);
    if (href) router.push(href);
  }, [href, router]);

  useEffect(() => {
    if (!href || done) return;
    const timer = setTimeout(finish, SHOW);
    const key = (event: KeyboardEvent) => {
      if (!['Escape', 'Enter', ' '].includes(event.key)) return;
      event.preventDefault();
      finish();
    };
    document.addEventListener('keydown', key);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', key);
    };
  }, [href, done, finish]);

  // wait for the page itself, however slow, before the stars leave
  const leaving = Boolean(href && done && !home);
  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => setHref(null), LEAVE);
    return () => clearTimeout(timer);
  }, [leaving]);

  let letter = 0;
  const spell = (text: string) =>
    // whole words stay together where there are words
    text.split(/( )/).map((word, i) => (
      <span key={i} className="magic__word">
        {word.split('').map((char, j) => (
          <span key={j} style={{ '--i': letter++ } as CSSProperties}>
            {char}
          </span>
        ))}
      </span>
    ));

  return (
    <div
      ref={box}
      className={`magic${href ? ' magic--on' : ''}${leaving ? ' magic--leaving' : ''}`}
      // the second half of a double click is not a wish to skip
      onClick={(event) => !done && event.detail < 2 && finish()}
    >
      <p className="magic__status" role="status">
        {href && `${first}${lang === 'zh-Hant' || lang === 'ja' ? '' : ' '}${second}`}
      </p>
      {href && (
        <div className="magic__stage" aria-hidden="true">
          <div className="magic__wand">
            {SPRAY.map(({ Icon, side, up, down, size, turn }, i) => (
              <span
                key={i}
                className="magic__spark"
                style={
                  {
                    fontSize: size,
                    '--i': i,
                    '--side': `${side}px`,
                    '--up': `${-up}px`,
                    '--down': `${down}px`,
                    '--turn': `${turn}deg`,
                  } as CSSProperties
                }
              >
                <span>
                  <Icon />
                </span>
              </span>
            ))}
            {/* her star icon on a stick made in the stroke of the icons, as she asked */}
            <svg className="magic__stick" viewBox="0 0 768 1152">
              <g transform="translate(0 1152) scale(.1 -.1)">
                <path className="magic__paper" d={wand.paper} />
                <path className="magic__paper" d={wand.star} />
                <path className="magic__glow" d={wand.star} />
                <path fill="currentColor" d={wand.ink} />
              </g>
            </svg>
          </div>
          <p className="magic__words">
            <span>{spell(first)}</span>
            <span>{spell(second)}</span>
          </p>
        </div>
      )}
    </div>
  );
}
