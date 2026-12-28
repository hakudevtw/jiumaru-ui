'use client';
import { ArrowRightIcon } from '@jiumaru-ui/icons';
import { Button, Card, Checkbox, Input, Slider, Switch } from '@jiumaru-ui/react';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { COMPONENTS } from '../lib/components';
import { say, type Say } from '../lib/demo-words';
import { STRINGS, type Lang } from '../lib/i18n';
import { ButtonLink } from './button-link';

// their code and CSS wait until the reader is close, so the first screen does not pay for them
const HomeCups = dynamic(() => import('./home-cups').then((m) => m.HomeCups), { ssr: false });
const Mermaid = dynamic(() => import('@jiumaru-ui/mermaid').then((m) => m.Mermaid), { ssr: false });

function Parts({ w }: { w: Say }) {
  return (
    <div className="home__parts">
      <Input aria-label={w('Email')} placeholder="you@example.com" />
      <div>
        <label className="home__choice">
          <Switch defaultChecked /> {w('Notifications')}
        </label>
        <label className="home__choice">
          <Checkbox defaultChecked /> {w('Remind me')}
        </label>
      </div>
      <Slider defaultValue={60} aria-label={w('Volume')} />
      <div className="home__parts-end">
        <Button>{w('Later')}</Button>
        <Button variant="primary">{w('Join')}</Button>
      </div>
    </div>
  );
}

/** Components, charts and Mermaid side by side: something to look at, a line, and the way there. */
export function HomeIntro({ lang }: { lang: Lang }) {
  const w = say(lang);
  const { components, charts, intro, see } = STRINGS[lang];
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

  const [a, b, c] = intro.flow;
  const parts: [name: string, text: string, href: string, demo: ReactNode][] = [
    [components, intro.components(COMPONENTS.length), 'components', <Parts key="parts" w={w} />],
    [charts, intro.charts, 'charts', near && <HomeCups key="chart" w={w} />],
    [
      'Mermaid',
      intro.mermaid,
      'mermaid',
      near && (
        <Mermaid
          key="flow"
          aria-label={intro.flowLabel}
          code={`flowchart TD\n  A[${a}] --> B[${b}]\n  B --> C[${c}]`}
        />
      ),
    ],
  ];
  return (
    <section ref={section} className="home__intro">
      {parts.map(([name, text, href, demo]) => (
        <div key={href}>
          <Card>{demo}</Card>
          <h2>{name}</h2>
          <p>{text}</p>
          <ButtonLink variant="outline" href={`/${lang}/${href}`}>
            {see(name)}
            <ArrowRightIcon />
          </ButtonLink>
        </div>
      ))}
    </section>
  );
}
