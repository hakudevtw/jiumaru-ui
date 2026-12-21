import { Button as BaseButton } from '@base-ui/react/button';
import type { ComponentProps } from 'react';

export type ButtonProps = Omit<ComponentProps<typeof BaseButton>, 'className'> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'destructive' | 'ghost' | 'link';
  size?: 'sm' | 'default' | 'lg';
  rough?: 1 | 2 | 3;
  className?: string;
};

export function Button({
  variant = 'outline',
  size = 'default',
  rough,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <BaseButton
      {...props}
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
      {children}
    </BaseButton>
  );
}
