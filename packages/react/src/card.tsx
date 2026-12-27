import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type CardProps = ComponentProps<'div'> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
};

export function Card({ rough, className, ...props }: CardProps) {
  return <div {...props} data-rough={rough} className={cx('sk-card', className)} />;
}

export function CardTitle({ className, ...props }: ComponentProps<'h3'>) {
  return <h3 {...props} className={cx('sk-card__title', className)} />;
}

export function CardDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p {...props} className={cx('sk-card__description', className)} />;
}

/** Title and description, with room for a `CardAction` beside them. */
export function CardHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx('sk-card__header', className)} />;
}

/** A control at the far end of the header. */
export function CardAction({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx('sk-card__action', className)} />;
}

/** The body of the card. */
export function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx('sk-card__content', className)} />;
}

/** A row for buttons under the content, at the right end. Put the primary one last. */
export function CardFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx('sk-card__footer', className)} />;
}
