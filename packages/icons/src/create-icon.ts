import { createElement, type SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement> & {
  /** Accessible name. Without it (or aria-label) the icon is hidden from screen readers. */
  title?: string;
};

export function createIcon(d: string) {
  return function Icon({ title, ...props }: IconProps) {
    const named = Boolean(title || props['aria-label']);
    return createElement(
      'svg',
      {
        viewBox: '0 0 384 384',
        width: '1em',
        height: '1em',
        fill: 'currentColor',
        role: named ? 'img' : undefined,
        'aria-hidden': named ? undefined : true,
        ...props,
      },
      title ? createElement('title', null, title) : null,
      createElement('path', { d }),
    );
  };
}
