'use client';
import { HeartIcon, SparklesIcon, StarIcon } from '@jiumaru-ui/icons';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { STRINGS, type Lang } from '../lib/i18n';
import drawing from '../lib/magic.json';

/** All in ms from the press. By GO the paper hides the home page, so the next one can go under it. */
const GO = 500;
/** The stars are falling; the wand goes, and a heart opens in the paper: two beats, then the whole screen. */
const OPEN = 2690;
const BEATS = 480;
const RUN = 640;
/** After a skip the rest only fades, as `.magic--skipped` in globals.css. */
const FADE = 300;
/** Once per opening of the site: a reload starts it over. */
let played = false;

/** Her star with the highlighter's yellow in it. */
function YellowStar() {
  return (
    <>
      <svg className="magic__yellow" viewBox="144 16 480 480">
        <path transform="translate(0 1152) scale(.1 -.1)" d={drawing.star} />
      </svg>
      <StarIcon />
    </>
  );
}

/** Drawn into the star of the wand before it is waved: from which way (turns) and how far (px). */
const GATHER = Array.from({ length: 12 }, (_, i) => ({
  Icon: i % 3 ? YellowStar : SparklesIcon,
  angle: ((i * 5) % 12) / 12,
  far: 60 + (i % 4) * 14,
}));
/** All thrown out of the star of the wand at once: how far to the side, up, and down again (px). */
const BLAST = Array.from({ length: 42 }, (_, i) => {
  // a fan, a little wider than flat; near and far ones mixed, so it is full and not a ring
  const mixed = (i * 0.618) % 1;
  const angle = (-0.04 + (1.08 * (i + ((i * 7) % 5) * 0.3)) / 42) * Math.PI;
  const far = 90 + 260 * mixed ** 0.7;
  return {
    Icon: [YellowStar, SparklesIcon, YellowStar, HeartIcon][(i * 3) % 4],
    side: -Math.cos(angle) * far,
    up: Math.sin(angle) * far * 0.85,
    down: 60 + ((i * 5) % 7) * 22,
    size: 9 + ((i * 5) % 6) * 2,
    turn: ((i * 13) % 9) * 60 - 240,
  };
});

/** Fills the screen with the site's own background; what is drawn later is cut out of it. */
function layPaper(sheet: HTMLCanvasElement) {
  const ratio = Math.min(devicePixelRatio, 2);
  sheet.width = innerWidth * ratio;
  sheet.height = innerHeight * ratio;
  const pen = sheet.getContext('2d')!;
  pen.fillStyle = getComputedStyle(sheet).backgroundColor;
  pen.fillRect(0, 0, sheet.width, sheet.height);
  sheet.style.background = 'none';
  return pen;
}

/** How big the heart is, as the radius of the circle that fits in it, in px. */
function heartSize(past: number, whole: number) {
  const beat = 46;
  if (past < BEATS) {
    // comes out with a bounce, then draws in a little before it runs
    const t = past / BEATS;
    return (
      beat *
      (t < 0.35
        ? 1.25 * Math.sin((t / 0.35) * (Math.PI / 2))
        : 1.25 - 0.45 * Math.sin(((t - 0.35) / 0.65) * (Math.PI / 2)))
    );
  }
  const t = Math.min(1, (past - BEATS) / RUN);
  return beat * 0.8 + (whole - beat * 0.8) * t ** 2.6;
}

/** Her heart opens in the paper, soft inside its line, until it is bigger than the screen. */
function openHeart(pen: CanvasRenderingContext2D, end: () => void) {
  const { width, height } = pen.canvas;
  const ratio = width / innerWidth;
  const heart = new Path2D(drawing.heart);
  const ink = getComputedStyle(pen.canvas).color;
  const soft = 90;
  const whole = Math.hypot(innerWidth, innerHeight) / 2 + soft;
  const start = performance.now();
  let frame = requestAnimationFrame(function draw(now) {
    const past = Math.max(0, now - start);
    const size = heartSize(past, whole);
    const at = (scale: number) =>
      pen.setTransform(scale * ratio, 0, 0, scale * ratio, width / 2, height / 2);
    pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.globalCompositeOperation = 'source-over';
    pen.fillRect(0, 0, width, height);
    // smaller and smaller hearts, each wearing off a little more of the paper
    pen.globalCompositeOperation = 'destination-out';
    const band = Math.min(soft, size * 0.45);
    for (let i = 0; i < 12; i++) {
      at(size - (band * i) / 11);
      pen.globalAlpha = i === 11 ? 1 : 0.22;
      pen.fill(heart);
    }
    // the line stays as heavy as every other line, however big the heart
    pen.globalCompositeOperation = 'source-over';
    pen.globalAlpha = 1;
    at(size);
    pen.strokeStyle = ink;
    pen.lineJoin = 'round';
    pen.lineWidth = 2.5 / size;
    pen.stroke(heart);
    if (past < BEATS + RUN) frame = requestAnimationFrame(draw);
    else end();
  });
  return () => cancelAnimationFrame(frame);
}

/**
 * The first link followed from the home page into the site, in the header and the footer too,
 * starts a little magic: over the words that say what is coming, a small wand draws in stars, is
 * waved and throws them out, and the next page opens in a heart. Not for another language, GitHub
 * or a search result, which is wanted at once.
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
  const paper = useRef<CanvasRenderingContext2D>(null);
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
      // a language is `/ja` alone, GitHub is another site, and a search result is not a link
      const link =
        event.target instanceof Element &&
        event.target.closest<HTMLAnchorElement>(`a[href^="/${lang}/"]:not([target])`);
      if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      if (played) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      event.preventDefault();
      played = true;
      const to = link.getAttribute('href')!;
      router.prefetch(to);
      setStage('play');
      setHref(to);
    };
    document.addEventListener('click', press, true);
    return () => document.removeEventListener('click', press, true);
  }, [home, lang, router]);

  const skip = useCallback(() => {
    if (!href || stage !== 'play') return;
    setStage('skipped');
    if (home) router.push(href);
  }, [href, stage, home, router]);

  // back home before the curtain went: put it away, or it lies over the page and takes its presses
  const left = useRef(false);
  useEffect(() => {
    if (!href) left.current = false;
    else if (!home) left.current = true;
    else if (left.current) setHref(null);
  }, [href, home]);

  useEffect(() => {
    if (!href) return;
    paper.current = layPaper(sheet.current!);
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
    if (stage === 'open') return openHeart(paper.current!, end);
    const timer = setTimeout(end, FADE);
    return () => clearTimeout(timer);
  }, [leaving, stage]);

  return (
    <>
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
            <div className="magic__wand">
              {GATHER.map(({ Icon, angle, far }, i) => (
                <span
                  key={i}
                  className="magic__gather"
                  style={
                    {
                      '--i': i,
                      '--side': `${Math.cos(angle * 2 * Math.PI) * far}px`,
                      // from below only from near by: the words are there
                      '--up': `${Math.sin(angle * 2 * Math.PI) * far * (angle < 0.5 ? 0.4 : 1)}px`,
                    } as CSSProperties
                  }
                >
                  <Icon />
                </span>
              ))}
              {BLAST.map(({ Icon, side, up, down, size, turn }, i) => (
                <span
                  key={i}
                  className="magic__spark"
                  style={
                    {
                      fontSize: size,
                      '--side': side,
                      '--up': -up,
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
                  <path className="magic__inside" d={drawing.paper + drawing.star} />
                  <path fill="currentColor" d={drawing.ink} />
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
      {leaving && stage === 'open' && (
        <div className="magic__under" style={{ top: scrollY + innerHeight }} aria-hidden="true" />
      )}
    </>
  );
}
