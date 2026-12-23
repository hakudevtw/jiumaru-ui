import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/alert-dialog.css';
import '@jiumaru-ui/core/dialog.css';
import '@jiumaru-ui/core/close.css';
import '@jiumaru-ui/core/focus.css';
import '@jiumaru-ui/core/spark.css';
import { Dialog as Base } from '@base-ui/react/dialog';
import type { ComponentProps } from 'react';
import { CloseArt } from './close';
import { Scroller } from './scroll-area';
import { cx } from './cx';

export const Dialog = Base.Root;
export const DialogTrigger = Base.Trigger;
export const DialogClose = Base.Close;
export const Sheet = Base.Root;
export const SheetTrigger = Base.Trigger;
export const SheetClose = Base.Close;
type Styled<T> = Omit<T, 'className'> & { className?: string };

export type DialogContentProps = Styled<ComponentProps<typeof Base.Popup>> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  /** The × in the corner. Esc and outside presses still close without it. */
  showClose?: boolean;
  /** The × button’s name, for screen readers. */
  closeLabel?: string;
};

const Close = ({ label }: { label: string }) => (
  <Base.Close className="sk-close sk-framed" aria-label={label}>
    <CloseArt />
  </Base.Close>
);

export function DialogContent({
  rough,
  showClose = true,
  closeLabel = 'Close',
  className,
  children,
  ...props
}: DialogContentProps) {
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
            {showClose && <Close label={closeLabel} />}
            {children}
          </Base.Popup>
        </Scroller>
      </Base.Viewport>
    </Base.Portal>
  );
}

/** Sheet contents. `side` is the edge it slides from. */
export type SheetContentProps = DialogContentProps & { side?: 'left' | 'right' };

export function SheetContent({
  rough,
  side = 'right',
  showClose = true,
  closeLabel = 'Close',
  className,
  children,
  ...props
}: SheetContentProps) {
  return (
    <Base.Portal>
      <Base.Backdrop className="sk-dialog-backdrop" />
      <Base.Popup
        {...props}
        data-rough={rough}
        data-side={side}
        className={cx('sk-card', 'sk-dialog', 'sk-sheet', className)}
      >
        <span className="sk-dialog__pin" aria-hidden="true" />
        {showClose && <Close label={closeLabel} />}
        <Scroller className="sk-sheet__body">{children}</Scroller>
      </Base.Popup>
    </Base.Portal>
  );
}

/** Stays at the top of a sheet while the rest scrolls under it. */
export function SheetHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx('sk-sheet__header', className)} />;
}

/** Stays at the bottom of a sheet, however much or little is above it. */
export function SheetFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx('sk-sheet__footer', className)} />;
}

export function DialogTitle({ className, ...props }: Styled<ComponentProps<typeof Base.Title>>) {
  return <Base.Title {...props} className={cx('sk-card__title', className)} />;
}

export function DialogDescription({
  className,
  ...props
}: Styled<ComponentProps<typeof Base.Description>>) {
  return <Base.Description {...props} className={cx('sk-card__description', className)} />;
}

export function DialogFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx('sk-dialog__footer', className)} />;
}
