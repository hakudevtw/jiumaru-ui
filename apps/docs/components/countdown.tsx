'use client';
import { useEffect, useRef, useState } from 'react';
import type { Lang } from '../lib/i18n';
import { LAUNCH } from '../lib/launch';
import { readStored } from '../lib/storage';

const TEXT: Record<Lang, string> = {
  'zh-Hant': '距離正式發布還有',
  en: 'Official launch in',
  ja: '正式公開まであと',
  ko: '정식 출시까지',
};

const two = (n: number) => String(n).padStart(2, '0');

/** Covers the whole site until the launch. It keeps visitors waiting, not secrets: the page is
 * still underneath. */
export function Countdown({ lang }: { lang: Lang }) {
  const cover = useRef<HTMLDivElement>(null);
  // the pages are built ahead of time: the time is only known in the reader's browser
  const [left, setLeft] = useState<number>();
  useEffect(() => {
    // switching language renders a new <html>, so the choice has to be made again
    if (readStored('peek') === '1') document.documentElement.classList.add('open');
    const tick = () => {
      const seconds = Math.max(0, Math.ceil((LAUNCH - Date.now()) / 1000));
      setLeft(seconds);
      if (!seconds) document.documentElement.classList.add('open');
      // the covered page cannot be reached by keyboard either
      const covered = !document.documentElement.classList.contains('open');
      for (const el of document.body.children) {
        if (el !== cover.current && el instanceof HTMLElement) el.inert = covered;
      }
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [lang]);
  const days = Math.floor((left ?? 0) / 86400);
  const clock = [((left ?? 0) / 3600) % 24, ((left ?? 0) / 60) % 60, (left ?? 0) % 60]
    .map((n) => two(Math.floor(n)))
    .join(':');
  return (
    <div ref={cover} className="countdown" role="dialog" aria-modal="true" aria-label={TEXT[lang]}>
      <p className="countdown__name">JIUMARU UI</p>
      <p>{TEXT[lang]}</p>
      <time>{left === undefined ? '' : days ? `${days}d ${clock}` : clock}</time>
    </div>
  );
}
