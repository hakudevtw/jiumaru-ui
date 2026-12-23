import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/button.css';
import '@jiumaru-ui/core/toggle.css';
import '@jiumaru-ui/core/focus.css';
import { Toggle as Base } from '@base-ui/react/toggle';
import { ToggleGroup as BaseGroup } from '@base-ui/react/toggle-group';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type ToggleProps = Omit<ComponentProps<typeof Base>, 'className' | 'children'> & {
  size?: 'sm' | 'default' | 'lg';
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  className?: string;
  children?: React.ReactNode;
};

export function Toggle({ size = 'default', rough, className, children, ...props }: ToggleProps) {
  return (
    <Base
      {...props}
      data-rough={rough}
      className={(state) =>
        cx(
          'sk-btn',
          'sk-toggle',
          state.pressed ? 'sk-btn--secondary' : 'sk-btn--outline',
          size !== 'default' && `sk-btn--${size}`,
          className,
        )
      }
    >
      <span className="sk-btn__ring" aria-hidden="true" />
      {children}
    </Base>
  );
}

export type ToggleGroupProps = Omit<ComponentProps<typeof BaseGroup>, 'className'> & {
  className?: string;
};

export function ToggleGroup({ className, ...props }: ToggleGroupProps) {
  return <BaseGroup {...props} className={cx('sk-toggle-group', className)} />;
}
