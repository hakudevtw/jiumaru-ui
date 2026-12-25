import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/tooltip.css';
import { Separator } from '@jiumaru-ui/react';
import type { ReactNode } from 'react';

/** A whole page of the mascot saying what went wrong; `children` hold the way on. */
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
      <div className="lost__stage">
        <div className="sk-tooltip hero__hello lost__says" data-rough="2">
          <h1>{title}</h1>
          <p>{text}</p>
          {/* turned by the CSS: it points down on a narrow screen, where the bubble is above */}
          <span className="sk-tooltip__arrow lost__tail" data-side="left" aria-hidden="true" />
          <span className="sk-tooltip__arrow lost__tail" data-side="top" aria-hidden="true" />
        </div>
        <span className="lost__mascot" aria-hidden="true" />
        <Separator className="lost__edge" />
      </div>
      {children}
    </main>
  );
}
