import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/button.css';
import '@jiumaru-ui/core/focus.css';
import '@jiumaru-ui/core/spark.css';
import { Button as BaseButton } from '@base-ui/react/button';
import type { ComponentProps } from 'react';
import { Spark } from './spark';

export type ButtonProps = Omit<ComponentProps<typeof BaseButton>, 'className'> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'destructive' | 'ghost' | 'link';
  size?: 'sm' | 'default' | 'lg';
  rough?: 1 | 2 | 3;
  /** Shows a spinner and blocks presses while staying focusable. */
  loading?: boolean;
  className?: string;
};

export function Button({
  variant = 'outline',
  size = 'default',
  rough,
  className,
  children,
  loading,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <BaseButton
      {...props}
      disabled={disabled || loading}
      focusableWhenDisabled={loading || props.focusableWhenDisabled}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      data-rough={rough}
      className={[
        'sk-btn',
        `sk-btn--${variant}`,
        size !== 'default' && `sk-btn--${size}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="sk-btn__ring" aria-hidden="true" />
      {loading ? (
        <span className="sk-btn__label">
          <span className="sk-btn__spinner" aria-hidden="true" />
          {children}
        </span>
      ) : (
        <>
          <Spark />
          {children}
        </>
      )}
    </BaseButton>
  );
}
