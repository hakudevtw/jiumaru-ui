'use client';
import { HeartIcon, SparklesIcon, StarIcon } from '@jiumaru-ui/icons';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { STRINGS, type Lang } from '../lib/i18n';
import wand from '../lib/wand.json';

/** All in ms from the press. By GO the paper hides the home page, so the next one can go under it. */
const GO = 500;
/** The first stars have landed; as `--fly-at` and the flight in globals.css. */
const OPEN = 2400;
/** The words go first, so they are not read through the page. */
const CLEAR = 300;
/** From one star's landing until its grains are off the whole screen: spreading, and how ragged. */
const SPREAD = 1100;
const RAGGED = 550;
/** A grain of the paper, in px; bigger on a very big screen, to keep it quick. */
const GRAIN = 2;
const MOST = 320_000;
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

type Paper = { lift: Float32Array; grains: ImageData; pen: CanvasRenderingContext2D };

/** Lays the paper, and works out when each grain of it will lift: soonest near where a star lands. */
function layPaper(sheet: HTMLCanvasElement, from: DOMRect): Paper {
  const grain = Math.max(GRAIN, Math.sqrt((innerWidth * innerHeight) / MOST));
  const wide = (sheet.width = Math.ceil(innerWidth / grain));
  const high = (sheet.height = Math.ceil(innerHeight / grain));
  const pen = sheet.getContext('2d')!;
  pen.fillStyle = getComputedStyle(sheet).color;
  pen.fillRect(0, 0, wide, high);

  const reach = Math.hypot(wide, high);
  // how long the edge takes to come this far: slow at first, then running
  const reached = Float32Array.from(
    { length: Math.ceil(reach * 1.5) },
    (_, far) => SPREAD * Math.min(1, (far / reach) ** 0.5),
  );
  const stars = SPRAY.map(({ side, down }, i) => ({
    x: (from.left + from.width / 2 + side) / grain,
    y: (from.top + from.width / 2 + down) / grain,
    at: Math.max(CLEAR, i * BEAT - 100),
  }));
  const lift = new Float32Array(wide * high);
  for (let y = 0, i = 0; y < high; y++) {
    for (let x = 0; x < wide; x++, i++) {
      let first = Infinity;
      for (const star of stars) {
        const far = Math.sqrt((x - star.x) ** 2 + (y - star.y) ** 2);
        first = Math.min(first, star.at + (reached[far | 0] ?? SPREAD));
      }
      lift[i] = first + Math.random() * RAGGED;
    }
  }
  return { lift, grains: pen.getImageData(0, 0, wide, high), pen };
}

/** Lifts the paper off grain by grain, until the page under it is all there. */
function liftPaper({ lift, grains, pen }: Paper, end: () => void) {
  const start = performance.now();
  let frame = requestAnimationFrame(function draw(now) {
    const past = now - start;
    // a grain takes 80ms to go, so it does not flicker
    for (let i = 0; i < lift.length; i++) grains.data[i * 4 + 3] = (lift[i] - past) * 3.2;
    pen.putImageData(grains, 0, 0);
    if (past < CLEAR + SPREAD + RAGGED) frame = requestAnimationFrame(draw);
    else end();
  });
  return () => cancelAnimationFrame(frame);
}

/**
 * The first big button pressed on the home page starts a little magic: a small wand in the middle
 * of the screen sprays stars over the words that say what is coming. Where the stars land, the
 * paper comes off grain by grain, and the next page is under it.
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
  const sheet = useRef<HTMLCanvasElement>(null);
  const paper = useRef<Paper>(null);
  const star = useRef<HTMLDivElement>(null);
  const words = STRINGS[lang].magic;

  // fetch the letters before they are needed
  useEffect(() => {
    if (!home || !box.current) return;
    const { fontFamily, fontWeight } = getComputedStyle(box.current);
    void document.fonts.load(`${fontWeight} 40px ${fontFamily}`, words).catch(() => {});
  }, [home, words]);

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
    paper.current = layPaper(sheet.current!, star.current!.getBoundingClientRect());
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
    if (stage === 'open') return liftPaper(paper.current!, end);
    const timer = setTimeout(end, FADE);
    return () => clearTimeout(timer);
  }, [leaving, stage]);

  return (
    <div
      ref={box}
      className={`magic${href ? ' magic--on' : ''}${leaving ? ` magic--${stage}` : ''}`}
      // the second half of a double click is not a wish to skip
      onClick={(event) => event.detail < 2 && skip()}
    >
      <p className="magic__status" role="status">
        {href && words}
      </p>
      {href && <canvas ref={sheet} className="magic__paper" aria-hidden="true" />}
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
            {words}
            <span className="magic__dots">
              <i>.</i>
              <i>.</i>
              <i>.</i>
            </span>
          </p>
        </div>
      )}
    </div>
  );
}
