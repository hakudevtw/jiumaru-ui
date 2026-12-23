import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/empty.css';
import type { ComponentProps, ReactNode } from 'react';
import { cx } from './cx';

export type EmptyProps = Omit<ComponentProps<'div'>, 'title'> & {
  /** Usually an icon from @jiumaru-ui/icons. */
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
};

/** What a list or a search shows when it has nothing. `children` hold the next step. */
export function Empty({ icon, title, description, className, children, ...props }: EmptyProps) {
  return (
    <div {...props} className={cx('sk-empty', className)}>
      {icon ? (
        <span className="sk-empty__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <p className="sk-empty__title">{title}</p>
      {description ? <p className="sk-empty__description">{description}</p> : null}
      {children}
    </div>
  );
}
