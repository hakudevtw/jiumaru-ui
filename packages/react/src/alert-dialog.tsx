import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/alert-dialog.css';
import '@jiumaru-ui/core/focus.css';
import { AlertDialog as Base } from '@base-ui/react/alert-dialog';
import type { ComponentProps } from 'react';
import { Scroller } from './scroll-area';
import { cx } from './cx';

export const AlertDialog = Base.Root;
export const AlertDialogTrigger = Base.Trigger;
export const AlertDialogClose = Base.Close;
type Styled<T> = Omit<T, 'className'> & { className?: string };

export type AlertDialogContentProps = Styled<ComponentProps<typeof Base.Popup>> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
};

export function AlertDialogContent({
  rough,
  className,
  children,
  ...props
}: AlertDialogContentProps) {
  return (
    <Base.Portal>
      <Base.Backdrop className="sk-dialog-backdrop" />
      <Base.Viewport className="sk-dialog-viewport">
        <Scroller className="sk-dialog-scroll">
          <Base.Popup
            {...props}
            data-rough={rough}
            className={cx('sk-card', 'sk-dialog', className)}
          >
            <span className="sk-dialog__pin" aria-hidden="true" />
            {children}
          </Base.Popup>
        </Scroller>
      </Base.Viewport>
    </Base.Portal>
  );
}

export function AlertDialogTitle({
  className,
  ...props
}: Styled<ComponentProps<typeof Base.Title>>) {
  return <Base.Title {...props} className={cx('sk-card__title', className)} />;
}

export function AlertDialogDescription({
  className,
  ...props
}: Styled<ComponentProps<typeof Base.Description>>) {
  return <Base.Description {...props} className={cx('sk-card__description', className)} />;
}

export function AlertDialogFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx('sk-dialog__footer', className)} />;
}
