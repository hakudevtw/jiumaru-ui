'use client';
import { Progress } from '@jiumaru-ui/react';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Lang } from '../lib/i18n';

const LOADING = { 'zh-Hant': '載入中', en: 'Loading', ja: '読み込み中', ko: '불러오는 중' };
/** A page that comes sooner than this shows nothing. */
const WAIT = 300;

/** A bar under the header while the next page is slow to arrive. */
export function RouteProgress({ lang }: { lang: Lang }) {
  const path = usePathname();
  const shown = useRef(path);
  const [target, setTarget] = useState<string>();
  const [value, setValue] = useState<number>();

  useEffect(() => {
    const start = (event: Event) => {
      const next = (event as CustomEvent<string>).detail;
      // a link to a part of this page brings no new one
      setTarget(next === shown.current ? undefined : next);
    };
    window.addEventListener('route-start', start);
    return () => window.removeEventListener('route-start', start);
  }, []);

  // the page is here
  useEffect(() => {
    shown.current = path;
    setTarget(undefined);
  }, [path]);

  useEffect(() => {
    if (!target) return setValue(undefined);
    let step: ReturnType<typeof setInterval> | undefined;
    const wait = setTimeout(() => {
      setValue(20);
      // nobody knows how long is left: it closes in on the end and waits there
      step = setInterval(() => setValue((now = 20) => now + (90 - now) * 0.15), 400);
    }, WAIT);
    return () => {
      clearTimeout(wait);
      clearInterval(step);
    };
  }, [target]);

  // the chick is there from the start, out of sight: its drawing is fetched with the page, not when
  // the network has already turned out slow
  return (
    <div
      className="route-progress"
      data-waiting={value === undefined ? undefined : ''}
      style={{ '--v': (value ?? 0) / 100 } as CSSProperties}
    >
      <i aria-hidden="true" />
      {value !== undefined && <Progress aria-label={LOADING[lang]} value={value} />}
    </div>
  );
}
