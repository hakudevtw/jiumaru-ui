import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/button.css';
import '@jiumaru-ui/core/pagination.css';
import '@jiumaru-ui/core/focus.css';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { ChevronLeftIcon, ChevronRightIcon, EllipsisIcon } from '@jiumaru-ui/icons';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export function Pagination({ className, ...props }: ComponentProps<'nav'>) {
  return <nav aria-label="pagination" {...props} className={cx('sk-pagination', className)} />;
}

export function PaginationContent({ className, ...props }: ComponentProps<'ul'>) {
  return <ul {...props} className={cx('sk-pagination__list', className)} />;
}

export function PaginationItem(props: ComponentProps<'li'>) {
  return <li {...props} />;
}

export type PaginationLinkProps = useRender.ComponentProps<'a'> & {
  isActive?: boolean;
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  disabled?: boolean;
};

/** A link drawn as a button. Pass `render` for a router link, or `<button />` for local state. */
export function PaginationLink({
  isActive,
  rough,
  render,
  children,
  disabled,
  ...props
}: PaginationLinkProps) {
  return useRender({
    defaultTagName: 'a',
    render,
    props: mergeProps<'a'>(
      {
        className: `sk-btn sk-btn--${isActive ? 'outline' : 'ghost'} sk-pagination__link`,
        'aria-current': isActive ? 'page' : undefined,
        // @ts-expect-error data attributes are not part of the anchor prop types
        'data-rough': rough,
        children: (
          <>
            <span className="sk-btn__ring" aria-hidden="true" />
            {children}
          </>
        ),
      },
      // an anchor has no disabled state, so take away what makes it work
      disabled
        ? {
            ...props,
            disabled,
            'aria-disabled': true,
            // without an href an anchor loses its role, and then may not carry a label
            ...(!render && { role: 'link' }),
            href: undefined,
            onClick: undefined,
          }
        : props,
    ),
  });
}

export function PaginationPrevious(props: PaginationLinkProps) {
  return (
    <PaginationLink aria-label="Previous page" {...props}>
      {props.children ?? <ChevronLeftIcon />}
    </PaginationLink>
  );
}

export function PaginationNext(props: PaginationLinkProps) {
  return (
    <PaginationLink aria-label="Next page" {...props}>
      {props.children ?? <ChevronRightIcon />}
    </PaginationLink>
  );
}

export function PaginationEllipsis({
  className,
  label = 'More pages',
  ...props
}: ComponentProps<'span'> & { label?: string }) {
  return (
    <span {...props} className={cx('sk-pagination__ellipsis', className)}>
      <EllipsisIcon title={label} />
    </span>
  );
}
