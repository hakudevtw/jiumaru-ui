'use client';
import { HeartIcon, SparklesIcon, StarIcon } from '@jiumaru-ui/icons';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { STRINGS, type Lang } from '../lib/i18n';
import wand from '../lib/wand.json';

/** All in ms from the press. By GO the paper hides the home page, so the next one can go under it. */
const GO = 1500;
/** The first stars have landed; as `--fly-at` and the flight in globals.css. */
const OPEN = 3000;
/** How long a hole takes to clear the whole screen. */
const GROW = 1700;
/** The words go first, so they are not read through the page. */
const CLEAR = 350;
/** After a skip the rest only fades, as `.magic--skipped` in globals.css. */
const FADE = 300;
/** Set once it has played, so it plays once per visit (per tab). */
const SEEN = 'magic';

/** Her star with the highlighter's yellow in it. */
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

/** Between two stars, in ms; as in globals.css. */
const BEAT = 75;
/** Sprayed out of the wand's star, one after another: how far to the side, up, and down to where it lands (px). */
const SPRAY = Array.from({ length: 26 }, (_, i) => ({
  Icon: [YellowStar, SparklesIcon, YellowStar, HeartIcon][i % 4],
  // jumps from side to side, so neighbours in time are not neighbours on the screen
  side: (((i * 11) % 26) - 12.5) * 11,
  up: 34 + ((i * 7) % 10) * 7,
  down: 50 + ((i * 5) % 7) * 24,
  size: 10 + ((i * 3) % 4) * 2,
  turn: ((i * 13) % 9) * 40 - 160,
}));

/** A soft round hole, to be drawn at any size. */
function softHole() {
  const hole = document.createElement('canvas');
  hole.width = hole.height = 256;
  const pen = hole.getContext('2d')!;
  const fade = pen.createRadialGradient(128, 128, 0, 128, 128, 128);
  fade.addColorStop(0, '#000');
  fade.addColorStop(0.35, 'rgb(0 0 0 / 0.75)');
  fade.addColorStop(1, 'rgb(0 0 0 / 0)');
  pen.fillStyle = fade;
  pen.fillRect(0, 0, 256, 256);
  return hole;
}

/** Wears the paper away where each star landed, until the page under it is all there. */
function wearAway(paper: HTMLCanvasElement, from: DOMRect, end: () => void) {
  const pen = paper.getContext('2d')!;
  const hole = softHole();
  const shrink = paper.width / innerWidth;
  const x = from.left + from.width / 2;
  const y = from.top + from.width / 2;
  const reach = Math.hypot(innerWidth, innerHeight);
  const start = performance.now();
  let frame = requestAnimationFrame(function draw(now) {
    const past = now - start;
    pen.globalCompositeOperation = 'source-over';
    pen.globalAlpha = 1;
    pen.fillRect(0, 0, paper.width, paper.height);
    pen.globalCompositeOperation = 'destination-out';
    SPRAY.forEach(({ side, down }, i) => {
      // when this star lands; those that are down already wait for the words to go
      const grown = Math.min(1, (past - Math.max(CLEAR, i * BEAT - 200)) / GROW);
      if (grown <= 0) return;
      // each opens gently; only the later part of it runs over the screen
      const r = (40 * Math.min(1, grown * 4) + reach * grown ** 2.6) * shrink;
      pen.globalAlpha = Math.min(1, grown * 5);
      pen.drawImage(hole, (x + side) * shrink - r, (y + down) * shrink - r, r * 2, r * 2);
    });
    if (past < CLEAR + GROW) frame = requestAnimationFrame(draw);
    else end();
  });
  return () => cancelAnimationFrame(frame);
}

/**
 * The first big button pressed on the home page starts a little magic: a small wand comes up in the
 * middle of the screen, paper fades in behind it, and it sprays stars while the words say what is
 * coming. Where the stars land, the paper turns into the next page.
 * It sits in the layout because it has to outlive the home page. A press or Esc skips it.
 */
export function Magic({ lang }: { lang: Lang }) {
  const router = useRouter();
  const path = usePathname();
  const home = path === `/${lang}`;
  const [href, setHref] = useState<string | null>(null);
  // 'open': the stars have landed, the next page may show
  const [stage, setStage] = useState<'play' | 'open' | 'skipped'>('play');
  const box = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLCanvasElement>(null);
  const star = useRef<HTMLDivElement>(null);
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
      setStage('play');
      setHref(to);
    };
    document.addEventListener('click', press, true);
    return () => document.removeEventListener('click', press, true);
  }, [home, router]);

  const skip = useCallback(() => {
    if (!href || stage !== 'play') return;
    setStage('skipped');
    if (home) router.push(href);
  }, [href, stage, home, router]);

  useEffect(() => {
    if (!href) return;
    // soft shapes only, so a quarter of the pixels will do
    const sheet = paper.current!;
    sheet.width = innerWidth / 2;
    sheet.height = innerHeight / 2;
    const pen = sheet.getContext('2d')!;
    pen.fillStyle = getComputedStyle(sheet).color;
    pen.fillRect(0, 0, sheet.width, sheet.height);
  }, [href]);

  useEffect(() => {
    if (!href || stage !== 'play') return;
    const timers = [
      setTimeout(() => router.push(href), GO),
      setTimeout(() => setStage('open'), OPEN),
    ];
    return () => timers.forEach(clearTimeout);
  }, [href, stage, router]);

  useEffect(() => {
    if (!href || stage !== 'play') return;
    const key = (event: KeyboardEvent) => {
      if (!['Escape', 'Enter', ' '].includes(event.key)) return;
      event.preventDefault();
      skip();
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [href, stage, skip]);

  // however slow the page is, the paper stays until it is there
  const leaving = Boolean(href && stage !== 'play' && !home);
  useEffect(() => {
    if (!leaving) return;
    const end = () => setHref(null);
    if (stage === 'open')
      return wearAway(paper.current!, star.current!.getBoundingClientRect(), end);
    const timer = setTimeout(end, FADE);
    return () => clearTimeout(timer);
  }, [leaving, stage]);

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
      className={`magic${href ? ' magic--on' : ''}${leaving ? ` magic--${stage}` : ''}`}
      // the second half of a double click is not a wish to skip
      onClick={(event) => event.detail < 2 && skip()}
    >
      <p className="magic__status" role="status">
        {href && `${first}${lang === 'zh-Hant' || lang === 'ja' ? '' : ' '}${second}`}
      </p>
      {href && <canvas ref={paper} className="magic__paper" aria-hidden="true" />}
      {href && (
        <div className="magic__stage" aria-hidden="true">
          <div ref={star} className="magic__wand">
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
                <path className="magic__inside" d={wand.paper + wand.star} />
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
