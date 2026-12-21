import type { ComponentProps } from 'react';

export type TextareaProps = Omit<ComponentProps<'textarea'>, 'className'> & {
  rough?: 1 | 2 | 3;
  /** Applied to the wrapper that draws the ruled lines. */
  className?: string;
};

export function Textarea({ rough, className, ...props }: TextareaProps) {
  return (
    <span className={['sk-textarea', className].filter(Boolean).join(' ')} data-rough={rough}>
      <textarea {...props} className="sk-textarea__control" />
    </span>
  );
}
