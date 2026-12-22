import '@tegaki-ui/core/tokens.css';
import '@tegaki-ui/core/card.css';
import type { ComponentProps } from 'react';

export type CardProps = ComponentProps<'div'> & { rough?: 1 | 2 | 3 };

export function Card({ rough, className, ...props }: CardProps) {
  return (
    <div
      {...props}
      data-rough={rough}
      className={['sk-card', className].filter(Boolean).join(' ')}
    />
  );
}

export function CardTitle({ className, ...props }: ComponentProps<'h3'>) {
  return <h3 {...props} className={['sk-card__title', className].filter(Boolean).join(' ')} />;
}

export function CardDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p {...props} className={['sk-card__description', className].filter(Boolean).join(' ')} />;
}
