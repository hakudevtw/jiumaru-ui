'use client';
import { HeartIcon, MoonIcon, MusicIcon, SparklesIcon, StarIcon } from '@jiumaru-ui/icons';
import {
  HeartIcon as ThinHeart,
  MoonIcon as ThinMoon,
  SparklesIcon as ThinSparkles,
  StarIcon as ThinStar,
} from '@jiumaru-ui/icons/thin';
import { usePathname, useRouter } from 'next/navigation';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
} from 'react';
import { STRINGS, type Lang } from '../lib/i18n';
import wand from '../lib/wand.json';
import { Mascot } from './mascot';

/** Until the words have been read and the page behind may show, in ms. */
const SHOW = 2500;
/** The stars flying off, in ms; as long as the longest `magic-` exit in globals.css. */
const LEAVE = 550;
/** Set once it has played, so it plays once per visit (per tab). */
const SEEN = 'magic';

type Icon = ComponentType;
type Star = { Icon: Icon; x: number; y: number; size: number; turn: number };

// big ones are the thin drawings, so every line on the screen is about as heavy
const SMALL: Icon[] = [
  YellowStar,
  SparklesIcon,
  HeartIcon,
  YellowStar,
  MusicIcon,
  SparklesIcon,
  MoonIcon,
];
const BIG: Icon[] = [ThinStar, ThinSparkles, ThinHeart, ThinStar, ThinMoon];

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

/** One in every cell of a 9 × 7 grid, a little off its middle; none where the mascot and the words are. */
const SKY: Star[] = Array.from({ length: 63 }, (_, i) => {
  const shift = (step: number) => ((i * step) % 11) - 5;
  const big = i % 3 === 0;
  const icons = big ? BIG : SMALL;
  return {
    Icon: icons[Math.floor(i / (big ? 3 : 1)) % icons.length],
    x: ((i % 9) + 0.5) * 11.1 + shift(7) * 0.6,
    y: (Math.floor(i / 9) + 0.5) * 14.3 + shift(4) * 0.8,
    size: big ? 40 + (i % 4) * 4 : 20 + (i % 5) * 2,
    turn: shift(3) * 5,
  };
}).filter(({ x, y }) => Math.abs(x - 50) > 29 || Math.abs(y - 50) > 37);

/** Thrown out of the button: which way (in turns of a circle) and how far (px). */
const BURST = Array.from({ length: 10 }, (_, i) => ({
  Icon: SMALL[i % 4],
  angle: i / 10 + (i % 3) * 0.02,
  far: 70 + (i % 3) * 34,
}));

/** The chime from the tip of the wand, one after another. */
const CHIME = [
  { x: -6, y: -30 },
  { x: 14, y: -38 },
  { x: 34, y: -32 },
  { x: 47, y: -14 },
  { x: 50, y: 8 },
];

type Show = { x: number; y: number; href: string; reach: number };

/**
 * The first big button pressed on the home page starts a little magic: stars burst out of it and
 * fill the screen, the mascot waves its wand and says what is coming, and the page is there.
 * It sits in the layout because it has to outlive the home page. A press or Esc skips it.
 */
export function Magic({ lang }: { lang: Lang }) {
  const router = useRouter();
  const path = usePathname();
  const home = path === `/${lang}`;
  const [show, setShow] = useState<Show | null>(null);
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
      const href = link.getAttribute('href')!;
      const edge = link.getBoundingClientRect();
      // a key press has no place of its own
      const x = event.detail ? event.clientX : edge.left + edge.width / 2;
      const y = event.detail ? event.clientY : edge.top + edge.height / 2;
      const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      router.prefetch(href);
      setDone(false);
      setShow({ x, y, href, reach });
    };
    document.addEventListener('click', press, true);
    return () => document.removeEventListener('click', press, true);
  }, [home, router]);

  const href = show?.href;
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
  const leaving = Boolean(show && done && !home);
  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => setShow(null), LEAVE);
    return () => clearTimeout(timer);
  }, [leaving]);

  // a phone has room for half of them, and none beside the words
  const sky =
    show && innerWidth < 600 ? SKY.filter(({ y }, i) => i % 2 && (y < 52 || y > 80)) : SKY;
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
      className={`magic${show ? ' magic--on' : ''}${leaving ? ' magic--leaving' : ''}`}
      style={show ? ({ '--x': `${show.x}px`, '--y': `${show.y}px` } as CSSProperties) : undefined}
      // the second half of a double click is not a wish to skip
      onClick={(event) => !done && event.detail < 2 && finish()}
    >
      <p className="magic__status" role="status">
        {show && `${first}${lang === 'zh-Hant' || lang === 'ja' ? '' : ' '}${second}`}
      </p>
      {show && (
        <div aria-hidden="true">
          <div className="magic__paper" style={{ '--reach': `${show.reach}px` } as CSSProperties} />
          {sky.map(({ Icon, x, y, size, turn }, i) => {
            const dx = (x * innerWidth) / 100 - show.x;
            const dy = (y * innerHeight) / 100 - show.y;
            return (
              <span
                key={i}
                className="magic__star"
                style={
                  {
                    left: `${x}%`,
                    top: `${y}%`,
                    fontSize: size,
                    '--turn': `${turn}deg`,
                    // the nearest to the button first
                    '--wait': `${(Math.hypot(dx, dy) / show.reach) * 0.9 + 0.1}s`,
                    '--off-x': `${(x - 50) * 1.2}vw`,
                    '--off-y': `${(y - 50) * 1.2}vh`,
                  } as CSSProperties
                }
              >
                <span>
                  <Icon />
                </span>
              </span>
            );
          })}
          {BURST.map(({ Icon, angle, far }, i) => (
            <span
              key={i}
              className="magic__burst"
              style={
                {
                  '--to-x': `${Math.cos(angle * 2 * Math.PI) * far}px`,
                  '--to-y': `${Math.sin(angle * 2 * Math.PI) * far}px`,
                } as CSSProperties
              }
            >
              <Icon />
            </span>
          ))}
          <div className="magic__stage">
            <div className="magic__mascot">
              <Mascot />
              {/* her star icon on a stick made in the stroke of the icons, as she asked */}
              <div className="magic__wand">
                <svg viewBox="0 0 768 1152">
                  <g transform="translate(0 1152) scale(.1 -.1)">
                    <path className="magic__wand-paper" d={wand.paper} />
                    <path className="magic__wand-paper" d={wand.star} />
                    <path className="magic__wand-star" d={wand.star} />
                    <path fill="currentColor" d={wand.ink} />
                  </g>
                </svg>
                {CHIME.map(({ x, y }, i) => (
                  <span
                    key={i}
                    className="magic__chime"
                    style={{ '--i': i, left: `${50 + x}%`, top: `${20 + y}%` } as CSSProperties}
                  >
                    <span>{i % 2 ? <SparklesIcon /> : <YellowStar />}</span>
                  </span>
                ))}
              </div>
            </div>
            <p className="magic__words">
              <span>{spell(first)}</span>
              <span>{spell(second)}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
