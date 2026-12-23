import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/alert.css';
import { CircleCheckIcon, CircleXIcon, InfoIcon, TriangleAlertIcon } from '@jiumaru-ui/icons';
import type { ComponentProps } from 'react';
import { cx } from './cx';
const ICONS = {
  info: InfoIcon,
  success: CircleCheckIcon,
  warning: TriangleAlertIcon,
  error: CircleXIcon,
};

export type AlertProps = ComponentProps<'div'> & {
  /** Picks the icon, and the colour when `rich`. */
  type?: keyof typeof ICONS;
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  /** Colours the frame and text by `type`. */
  rich?: boolean;
};

/** A message that stays on the page. Add `role="alert"` when it appears after an action. */
export function Alert({ type = 'info', rough, rich, className, children, ...props }: AlertProps) {
  const Icon = ICONS[type];
  return (
    <div
      {...props}
      data-rough={rough}
      data-type={type}
      className={cx('sk-card', 'sk-alert', rich && 'sk-alert--rich', className)}
    >
      <Icon className="sk-alert__icon" aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}

export function AlertTitle({ className, ...props }: ComponentProps<'p'>) {
  return <p {...props} className={cx('sk-alert__title', className)} />;
}

export function AlertDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p {...props} className={cx('sk-alert__description', className)} />;
}
