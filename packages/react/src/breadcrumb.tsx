import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/breadcrumb.css';
import '@jiumaru-ui/core/focus.css';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { ChevronRightIcon, EllipsisIcon } from '@jiumaru-ui/icons';
import type { ComponentProps } from 'react';

const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(' ');

export function Breadcrumb({ className, ...props }: ComponentProps<'nav'>) {
  return <nav aria-label="breadcrumb" {...props} className={cx('sk-breadcrumb', className)} />;
}

export function BreadcrumbList({ className, ...props }: ComponentProps<'ol'>) {
  return <ol {...props} className={cx('sk-breadcrumb__list', className)} />;
}

export function BreadcrumbItem({ className, ...props }: ComponentProps<'li'>) {
  return <li {...props} className={cx('sk-breadcrumb__item', className)} />;
}

export type BreadcrumbLinkProps = useRender.ComponentProps<'a'>;

/** Pass `render={<Link href="…" />}` to use a router link. */
export function BreadcrumbLink({ render, ...props }: BreadcrumbLinkProps) {
  return useRender({
    defaultTagName: 'a',
    render,
    props: mergeProps<'a'>({ className: 'sk-breadcrumb__link' }, props),
  });
}

export function BreadcrumbPage({ className, ...props }: ComponentProps<'span'>) {
  return <span aria-current="page" {...props} className={cx('sk-breadcrumb__page', className)} />;
}

export function BreadcrumbSeparator({ className, children, ...props }: ComponentProps<'li'>) {
  return (
    <li aria-hidden="true" {...props} className={cx('sk-breadcrumb__separator', className)}>
      {children ?? <ChevronRightIcon />}
    </li>
  );
}

export function BreadcrumbEllipsis({
  className,
  label = 'More',
  ...props
}: ComponentProps<'span'> & { label?: string }) {
  return (
    <span {...props} className={cx('sk-breadcrumb__ellipsis', className)}>
      <EllipsisIcon title={label} />
    </span>
  );
}
