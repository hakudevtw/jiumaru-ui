'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { say } from '../lib/demo-words';
import { STRINGS, type Lang } from '../lib/i18n';

// their code and CSS wait until the reader is close, so the first screen does not pay for them
const HomeCharts = dynamic(() => import('./home-charts').then((m) => m.HomeCharts), { ssr: false });
const Mermaid = dynamic(() => import('@jiumaru-ui/mermaid').then((m) => m.Mermaid), { ssr: false });

/** A few charts and a diagram on the home page, set down as loosely as the components above. */
export function HomeDrawn({ lang }: { lang: Lang }) {
  const { steps, answers, label } = STRINGS[lang].flow;
  const [near, setNear] = useState(false);
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        watch.disconnect();
      },
      { rootMargin: '600px' },
    );
    watch.observe(section.current!);
    return () => watch.disconnect();
  }, []);
  const [hungry, change, chicken, water, pepper, basil, sit, eat, happy] = steps;
  return (
    <section ref={section} className="home__drawn">
      {near && (
        <>
          <HomeCharts w={say(lang)} />
          <Mermaid
            aria-label={label}
            code={`flowchart LR
  A[${hungry}] --> B{${change}}
  B -->|${answers[0]}| C[${chicken}]
  B -->|${answers[1]}| D[${water}]
  C --> P[${pepper}]
  P --> E[${basil}]
  E --> S[${sit}]
  S --> F[${eat}]
  F ==> G[${happy}]`}
          />
        </>
      )}
    </section>
  );
}
