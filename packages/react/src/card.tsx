import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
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

/** Title and description, with room for a `CardAction` beside them. */
export function CardHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={['sk-card__header', className].filter(Boolean).join(' ')} />;
}

/** A control at the far end of the header. */
export function CardAction({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={['sk-card__action', className].filter(Boolean).join(' ')} />;
}

/** The body of the card. */
export function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={['sk-card__content', className].filter(Boolean).join(' ')} />;
}

/** A row for buttons under the content. */
export function CardFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={['sk-card__footer', className].filter(Boolean).join(' ')} />;
}
