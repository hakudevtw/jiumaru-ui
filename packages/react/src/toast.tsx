import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/toast.css';
import '@jiumaru-ui/core/button.css';
import '@jiumaru-ui/core/close.css';
import '@jiumaru-ui/core/focus.css';
import '@jiumaru-ui/core/spark.css';
import { Toast as Base } from '@base-ui/react/toast';
import { CircleCheckIcon, CircleXIcon, InfoIcon, TriangleAlertIcon } from '@jiumaru-ui/icons';
import { Button } from './button';
import { CloseArt } from './close';
import { cx } from './cx';

export const ToastProvider = Base.Provider;
export const useToast = Base.useToastManager;
export const createToastManager = Base.createToastManager;

const icons: Record<string, typeof InfoIcon | undefined> = {
  success: CircleCheckIcon,
  error: CircleXIcon,
  warning: TriangleAlertIcon,
  info: InfoIcon,
};

export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export type ToasterProps = {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  /** Where the toasts appear. */
  position?: ToastPosition;
  /** Keeps every toast spread out instead of stacking until hover or focus. */
  expand?: boolean;
  /** Page-coloured toasts with the frame and icon coloured by type. Otherwise light words on black, and only an error's icon is red. */
  rich?: boolean;
  /** Adds a × to every toast. */
  closeButton?: boolean;
  closeLabel?: string;
  className?: string;
};

/** Renders the toasts of the surrounding ToastProvider. Swipe towards the edge to dismiss. */
export function Toaster({
  rough,
  position = 'top-center',
  expand,
  rich,
  closeButton,
  closeLabel = 'Close',
  className,
}: ToasterProps) {
  const { toasts } = Base.useToastManager();
  const [edge, side] = position.split('-') as ['top' | 'bottom', 'left' | 'center' | 'right'];
  const vertical = edge === 'top' ? 'up' : 'down';
  return (
    <Base.Portal>
      <Base.Viewport
        data-rough={rough}
        data-position={position}
        data-expand={expand || undefined}
        className={cx('sk-toast-viewport', className)}
      >
        {toasts.map((toast) => {
          const Icon = icons[toast.type ?? ''];
          return (
            <Base.Root
              key={toast.id}
              toast={toast}
              swipeDirection={side === 'center' ? vertical : [vertical, side]}
              data-type={toast.type}
              className={cx(
                'sk-card',
                'sk-toast',
                Icon && 'sk-toast--icon',
                rich && 'sk-toast--rich',
                closeButton && 'sk-toast--closable',
              )}
            >
              <Base.Content className="sk-toast__content">
                {Icon && <Icon className="sk-toast__icon" />}
                <Base.Title className="sk-card__title" />
                <Base.Description className="sk-card__description" />
                {toast.actionProps && (
                  <Base.Action className="sk-toast__action" render={<Button size="sm" />} />
                )}
                {closeButton && (
                  <Base.Close className="sk-close sk-framed" aria-label={closeLabel}>
                    <CloseArt />
                  </Base.Close>
                )}
              </Base.Content>
            </Base.Root>
          );
        })}
      </Base.Viewport>
    </Base.Portal>
  );
}
