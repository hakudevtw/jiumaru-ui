import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/avatar.css';
import { Avatar as BaseAvatar } from '@base-ui/react/avatar';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type AvatarProps = Omit<ComponentProps<typeof BaseAvatar.Root>, 'className' | 'children'> & {
  alt: string;
  src?: string;
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  className?: string;
};

export function Avatar({ alt, src, rough, className, ...props }: AvatarProps) {
  return (
    <BaseAvatar.Root
      {...props}
      role="img"
      aria-label={alt}
      data-rough={rough}
      className={cx('sk-avatar', className)}
    >
      {src && <BaseAvatar.Image src={src} alt="" className="sk-avatar__content" />}
      <BaseAvatar.Fallback className="sk-avatar__content">{Array.from(alt)[0]}</BaseAvatar.Fallback>
    </BaseAvatar.Root>
  );
}
