import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/field.css';
import '@jiumaru-ui/core/input.css';
import '@jiumaru-ui/core/focus.css';
import { Field as Base } from '@base-ui/react/field';
import { Fieldset } from '@base-ui/react/fieldset';
import { Form as BaseForm } from '@base-ui/react/form';
import type { ComponentProps } from 'react';

const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(' ');
type Styled<T> = Omit<T, 'className'> & { className?: string };

/** Collects the fields' validity; `errors` shows messages from a server, keyed by field name. */
export function Form({ className, ...props }: Styled<ComponentProps<typeof BaseForm>>) {
  return <BaseForm {...props} className={cx('sk-form', className)} />;
}

export type FieldProps = Styled<ComponentProps<typeof Base.Root>> & {
  /** Horizontal puts the control beside its label, for checkboxes and switches. */
  orientation?: 'vertical' | 'horizontal';
};

export function Field({ orientation = 'vertical', className, ...props }: FieldProps) {
  return <Base.Root {...props} data-layout={orientation} className={cx('sk-field', className)} />;
}

export function FieldLabel({ className, ...props }: Styled<ComponentProps<typeof Base.Label>>) {
  return <Base.Label {...props} className={cx('sk-label', className)} />;
}

/** One option of a radio or checkbox group, so that its label names it and no other. */
export function FieldItem({ className, ...props }: Styled<ComponentProps<typeof Base.Item>>) {
  return <Base.Item {...props} className={cx('sk-field__item', className)} />;
}

export function FieldContent({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx('sk-field__content', className)} />;
}

export function FieldDescription({
  className,
  ...props
}: Styled<ComponentProps<typeof Base.Description>>) {
  return <Base.Description {...props} className={cx('sk-field__description', className)} />;
}

/** Shows while the field is invalid. `match` narrows it to one reason, or forces it with `true`. */
export function FieldError({ className, ...props }: Styled<ComponentProps<typeof Base.Error>>) {
  return <Base.Error {...props} className={cx('sk-field__error', className)} />;
}

export function FieldGroup({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx('sk-field-group', className)} />;
}

export function FieldSet({ className, ...props }: Styled<ComponentProps<typeof Fieldset.Root>>) {
  return <Fieldset.Root {...props} className={cx('sk-fieldset', className)} />;
}

export function FieldLegend({
  className,
  ...props
}: Styled<ComponentProps<typeof Fieldset.Legend>>) {
  return <Fieldset.Legend {...props} className={cx('sk-fieldset__legend', className)} />;
}
