import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/tooltip.css';
import { Separator } from '@jiumaru-ui/react';
import type { ReactNode } from 'react';

/** The mascot behind its line, saying something. */
export function MascotSays({
  title,
  text,
  as: Title = 'p',
}: {
  title: string;
  text: string;
  as?: 'h1' | 'p';
}) {
  return (
    <div className="lost__stage">
      <div className="sk-tooltip hero__hello lost__says" data-rough="2">
        <Title className="lost__title">{title}</Title>
        <p>{text}</p>
        {/* turned by the CSS: it points down on a narrow screen, where the bubble is above */}
        <span className="sk-tooltip__arrow lost__tail" data-side="left" aria-hidden="true" />
        <span className="sk-tooltip__arrow lost__tail" data-side="top" aria-hidden="true" />
      </div>
      <span className="lost__mascot" aria-hidden="true" />
      <Separator className="lost__edge" />
    </div>
  );
}

/** A whole page of it, for what went wrong; `children` hold the way on. */
export function Lost({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <main className="lost">
      <MascotSays as="h1" title={title} text={text} />
      {children}
    </main>
  );
}
