'use client';
import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/input.css';
import '@jiumaru-ui/core/focus.css';
import '@jiumaru-ui/core/date-picker.css';
import { CalendarIcon } from '@jiumaru-ui/icons';
import { useId, useState, type ComponentProps } from 'react';
import type { DayPickerProps } from 'react-day-picker';
import { Calendar } from './calendar';
import { cx } from './cx';
import { Popover, PopoverContent, PopoverTrigger, type PopoverContentProps } from './popover';

export type DatePickerProps = Omit<
  ComponentProps<typeof PopoverTrigger>,
  'className' | 'value' | 'defaultValue' | 'children' | 'render' | 'handle' | 'payload'
> & {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (value: Date | null) => void;
  /** Shown until a day is picked. */
  placeholder?: string;
  /** Language of the dates, such as `zh-TW`. */
  locale?: string;
  /** Days that cannot be picked: a date, a range such as `{ before: new Date() }`, or a function. */
  disabledDays?: DayPickerProps['disabled'];
  /** `label` shows the month and year as text, to turn with the arrows only. Default `dropdown`. */
  captionLayout?: DayPickerProps['captionLayout'];
  /** The first and last month that can be shown. */
  startMonth?: Date;
  endMonth?: Date;
  /** Where the calendar lines up with a field that is wider or narrower. Default `center`. */
  align?: PopoverContentProps['align'];
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  /** Names of the calendar's two arrow buttons, for screen readers. */
  previousLabel?: string;
  nextLabel?: string;
  className?: string;
};

/** A field that opens a calendar. For a range, put a `Calendar` in a `Popover`. */
export function DatePicker({
  value: controlled,
  defaultValue = null,
  onValueChange,
  placeholder = 'Pick a date',
  locale = 'en-US',
  disabledDays,
  captionLayout,
  startMonth,
  endMonth,
  align,
  rough,
  previousLabel,
  nextLabel,
  className,
  ...props
}: DatePickerProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [inner, setInner] = useState(defaultValue);
  const value = controlled === undefined ? inner : controlled;
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        // a label names the field, so the day itself has to be read as its description
        aria-describedby={id}
        {...props}
        data-rough={rough}
        data-placeholder={value ? undefined : ''}
        className={cx('sk-input', 'sk-date', className)}
      >
        <CalendarIcon aria-hidden="true" />
        <span id={id} className="sk-date__value">
          {value
            ? new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(value)
            : placeholder}
        </span>
      </PopoverTrigger>
      <PopoverContent
        align={align}
        sideOffset={10}
        // the calendar is tall: keeping the top clear of a sticky header also makes it open
        // downwards when it fits on neither side of a phone
        collisionPadding={{ top: 64, right: 5, bottom: 5, left: 5 }}
        rough={rough}
        className="sk-date-popover"
      >
        <Calendar
          {...{ captionLayout, startMonth, endMonth }}
          mode="single"
          autoFocus
          locale={locale}
          previousLabel={previousLabel}
          nextLabel={nextLabel}
          disabled={disabledDays}
          defaultMonth={value ?? undefined}
          selected={value ?? undefined}
          onSelect={(date) => {
            setInner(date ?? null);
            onValueChange?.(date ?? null);
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
