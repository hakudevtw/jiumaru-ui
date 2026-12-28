'use client';
import {
  BellIcon,
  BookmarkIcon,
  CalendarIcon,
  CameraIcon,
  CloudIcon,
  FlagIcon,
  FolderIcon,
  GiftIcon,
  GlobeIcon,
  HeartIcon,
  HouseIcon,
  KeyIcon,
  LockIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  MoonIcon,
  MusicIcon,
  PaperclipIcon,
  PencilIcon,
  PigIcon,
  RabbitIcon,
  ShoppingBagIcon,
  SmileIcon,
  SparklesIcon,
  StarIcon,
  SunIcon,
  TagIcon,
  ThumbsUpIcon,
  ZapIcon,
} from '@jiumaru-ui/icons';
import { useEffect, useRef, useState, type ReactNode } from 'react';

// pictures only: arrows and crosses would read as controls
const ICONS = [
  BellIcon,
  BookmarkIcon,
  CalendarIcon,
  CameraIcon,
  CloudIcon,
  FlagIcon,
  FolderIcon,
  GiftIcon,
  GlobeIcon,
  HeartIcon,
  HouseIcon,
  KeyIcon,
  LockIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  MoonIcon,
  MusicIcon,
  PaperclipIcon,
  PencilIcon,
  PigIcon,
  RabbitIcon,
  ShoppingBagIcon,
  SmileIcon,
  SparklesIcon,
  StarIcon,
  SunIcon,
  TagIcon,
  ThumbsUpIcon,
  ZapIcon,
];
/** The icons' own viewBox. */
const BOX = 384;
/** Largest size, next to the pointer, in px. */
const SIZE = 28;
/** Travel between two icons, in px. */
const GAP = 38;
/** How long an icon stays, in ms: the tail catches up with a resting pointer in this time. */
const LIFE = 900;
const OPACITY = 0.45;

type Point = { x: number; y: number };
type Stamp = Point & { icon: number; turn: number; born: number };

/** Random icons follow the pointer like a comet's tail, behind the content. Not on touch or reduced motion. */
export function IconTrail({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const source = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const query = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
    const update = () => setOn(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const area = box.current;
    const board = canvas.current;
    const cursor = dot.current;
    const pen = board?.getContext('2d');
    if (!on || !area || !board || !cursor || !pen) return;
    const paths = [...(source.current?.querySelectorAll('path') ?? [])].map(
      (path) => new Path2D(path.getAttribute('d') ?? ''),
    );
    let ratio = 1;
    let ink = '';
    let sprites: HTMLCanvasElement[] = [];
    let stamps: Stamp[] = [];
    let last: Point | null = null;
    let walked = 0;
    let previous = -1;
    let frame = 0;

    const resize = () => {
      ratio = devicePixelRatio || 1;
      board.width = area.clientWidth * ratio;
      board.height = area.clientHeight * ratio;
      ink = '';
      dirty = null;
    };
    // each icon is filled once per colour, then only copied
    const prepare = () => {
      const color = getComputedStyle(area).color;
      if (color === ink) return;
      ink = color;
      sprites = paths.map((path) => {
        const sprite = document.createElement('canvas');
        const side = Math.ceil(SIZE * ratio);
        sprite.width = side;
        sprite.height = side;
        const brush = sprite.getContext('2d');
        if (brush) {
          brush.scale(side / BOX, side / BOX);
          brush.fillStyle = ink;
          brush.fill(path);
        }
        return sprite;
      });
    };
    // the part of the canvas last drawn on, so the rest of it is left alone
    let dirty: [number, number, number, number] | null = null;
    const draw = () => {
      const now = performance.now();
      stamps = stamps.filter((stamp) => now - stamp.born < LIFE);
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (dirty) pen.clearRect(...dirty);
      dirty = null;
      if (stamps.length) {
        const xs = stamps.map((stamp) => stamp.x);
        const ys = stamps.map((stamp) => stamp.y);
        const left = Math.min(...xs) - SIZE;
        const top = Math.min(...ys) - SIZE;
        dirty = [left, top, Math.max(...xs) + SIZE - left, Math.max(...ys) + SIZE - top];
      }
      for (const { x, y, icon, turn, born } of stamps) {
        const left = 1 - (now - born) / LIFE;
        const side = SIZE * (0.3 + 0.7 * left);
        pen.save();
        pen.globalAlpha = OPACITY * left;
        pen.translate(x, y);
        pen.rotate(turn);
        pen.drawImage(sprites[icon], -side / 2, -side / 2, side, side);
        pen.restore();
      }
      frame = stamps.length ? requestAnimationFrame(draw) : 0;
    };
    // any icon but the one before it
    const pick = () => {
      const next = Math.floor(Math.random() * (paths.length - 1));
      previous = previous >= 0 && next >= previous ? next + 1 : next;
      return previous;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const edge = area.getBoundingClientRect();
      const x = event.clientX - edge.left;
      const y = event.clientY - edge.top;
      cursor.style.translate = `${x}px ${y}px`;
      // things to press keep the hand
      cursor.hidden = event.target instanceof Element && Boolean(event.target.closest('a, button'));
      // reading the colour restyles the page, so only when a new tail starts
      if (!frame) prepare();
      if (last) {
        const far = Math.hypot(x - last.x, y - last.y);
        for (let at = GAP - walked; at <= far; at += GAP) {
          stamps.push({
            x: last.x + ((x - last.x) * at) / far,
            y: last.y + ((y - last.y) * at) / far,
            icon: pick(),
            turn: (Math.random() - 0.5) * 0.7,
            born: performance.now(),
          });
        }
        walked = (walked + far) % GAP;
      }
      last = { x, y };
      if (!frame && stamps.length) frame = requestAnimationFrame(draw);
    };
    const leave = () => {
      last = null;
      cursor.hidden = true;
    };

    const observer = new ResizeObserver(resize);
    observer.observe(area);
    area.addEventListener('pointermove', move);
    area.addEventListener('pointerleave', leave);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      area.removeEventListener('pointermove', move);
      area.removeEventListener('pointerleave', leave);
    };
  }, [on]);

  return (
    <div ref={box} className={`trail${on ? ' trail--on' : ''}`}>
      {on && (
        <>
          <canvas ref={canvas} aria-hidden="true" />
          <div ref={source} hidden>
            {ICONS.map((Icon, i) => (
              <Icon key={i} />
            ))}
          </div>
        </>
      )}
      <div className="trail__content">{children}</div>
      {on && <div ref={dot} className="trail__dot" hidden aria-hidden="true" />}
    </div>
  );
}
