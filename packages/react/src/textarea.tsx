import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/input.css';
import '@jiumaru-ui/core/focus.css';
import { Field } from '@base-ui/react/field';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type TextareaProps = Omit<ComponentProps<'textarea'>, 'className'> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  /** Applied to the wrapper that draws the ruled lines. */
  className?: string;
};

export function Textarea({ rough, className, ...props }: TextareaProps) {
  return (
    <span className={cx('sk-textarea', className)} data-rough={rough}>
      {/* Field.Control wires it to a surrounding Field, as Input already does */}
      <Field.Control
        {...(props as ComponentProps<typeof Field.Control>)}
        render={<textarea />}
        className="sk-textarea__control"
        // field-sizing ignores rows, so they set the smallest height; one ruled line is 32px
        style={props.rows ? { minHeight: props.rows * 32, ...props.style } : props.style}
      />
    </span>
  );
}
