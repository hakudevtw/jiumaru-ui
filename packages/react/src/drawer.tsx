import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/alert-dialog.css';
import '@jiumaru-ui/core/dialog.css';
import '@jiumaru-ui/core/drawer.css';
import '@jiumaru-ui/core/close.css';
import '@jiumaru-ui/core/focus.css';
import '@jiumaru-ui/core/spark.css';
import { Drawer as Base } from '@base-ui/react/drawer';
import type { ComponentProps } from 'react';
import { CloseArt } from './close';
import { Scroller } from './scroll-area';

export const Drawer = Base.Root;
export const DrawerTrigger = Base.Trigger;
export const DrawerClose = Base.Close;

const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(' ');
type Styled<T> = Omit<T, 'className'> & { className?: string };

export type DrawerContentProps = Styled<ComponentProps<typeof Base.Popup>> & {
  rough?: 1 | 2 | 3;
  /** The bar at the top that says it can be dragged; only on a drawer from the bottom. */
  showHandle?: boolean;
  showClose?: boolean;
  closeLabel?: string;
};

/** Stuck to the edge `Drawer` names in `swipeDirection` (the bottom by default); drag it back to dismiss. */
export function DrawerContent({
  rough,
  showHandle = true,
  showClose = true,
  closeLabel = 'Close',
  className,
  children,
  ...props
}: DrawerContentProps) {
  return (
    <Base.Portal>
      <Base.Backdrop className="sk-dialog-backdrop" />
      <Base.Viewport className="sk-drawer-viewport">
        <Base.Popup
          {...props}
          data-rough={rough}
          className={cx('sk-card', 'sk-dialog', 'sk-drawer', className)}
        >
          <span className="sk-dialog__pin" aria-hidden="true" />
          {showHandle && <span className="sk-drawer__handle" aria-hidden="true" />}
          {showClose && (
            <Base.Close className="sk-close sk-framed" aria-label={closeLabel}>
              <CloseArt />
            </Base.Close>
          )}
          <Base.Content className="sk-drawer__content">
            <Scroller className="sk-drawer__body">{children}</Scroller>
          </Base.Content>
        </Base.Popup>
      </Base.Viewport>
    </Base.Portal>
  );
}

export function DrawerTitle({ className, ...props }: Styled<ComponentProps<typeof Base.Title>>) {
  return <Base.Title {...props} className={cx('sk-card__title', className)} />;
}

export function DrawerDescription({
  className,
  ...props
}: Styled<ComponentProps<typeof Base.Description>>) {
  return <Base.Description {...props} className={cx('sk-card__description', className)} />;
}

/** Stays at the top of a drawer while the rest scrolls under it. */
export function DrawerHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={['sk-drawer__header', className].filter(Boolean).join(' ')} />;
}

/** Stays at the bottom of a drawer while the rest scrolls above it. */
export function DrawerFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={['sk-drawer__footer', className].filter(Boolean).join(' ')} />;
}
