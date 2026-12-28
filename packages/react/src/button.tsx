import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/button.css';
import '@jiumaru-ui/core/focus.css';
import '@jiumaru-ui/core/spark.css';
import { Button as BaseButton } from '@base-ui/react/button';
import type { ComponentProps } from 'react';
import { Spark } from './spark';
import { cx } from './cx';

export type ButtonProps = Omit<ComponentProps<typeof BaseButton>, 'className'> & {
  /** The look. `outline` is the default. */
  variant?: 'primary' | 'secondary' | 'outline' | 'destructive' | 'ghost' | 'link';
  /** Height and text size. */
  size?: 'sm' | 'default' | 'lg';
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  /** Shows a spinner in place of the label, at the same width, and blocks presses while staying focusable. */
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
      className={cx(
        'sk-btn',
        `sk-btn--${variant}`,
        size !== 'default' && `sk-btn--${size}`,
        className,
      )}
    >
      <span className="sk-btn__ring" aria-hidden="true" />
      {loading ? (
        <>
          <span className="sk-btn__spinner" aria-hidden="true" />
          <span className="sk-btn__label">{children}</span>
        </>
      ) : (
        <>
          <Spark />
          {children}
        </>
      )}
    </BaseButton>
  );
}
