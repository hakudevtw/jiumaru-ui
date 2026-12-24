'use client';
import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/calendar.css';
import '@jiumaru-ui/core/focus.css';
import { Select as Base } from '@base-ui/react/select';
import { ChevronLeftIcon, ChevronRightIcon } from '@jiumaru-ui/icons';
import {
  Children,
  useSyncExternalStore,
  type ChangeEvent,
  type ComponentProps,
  type HTMLAttributes,
} from 'react';
import {
  DayPicker,
  useDayPicker,
  type DayPickerProps,
  type DayProps,
  type DropdownProps,
} from 'react-day-picker';
import { Arrow as Triangle } from './arrow';
import { Button } from './button';
import { cx } from './cx';
import { SelectContent, SelectItem } from './select';

export type { DateRange } from 'react-day-picker';

// `Omit` alone would flatten the union that ties `selected` to `mode`
type Without<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

export type CalendarProps = Without<DayPickerProps, 'locale' | 'classNames' | 'components'> & {
  /** Language of the month and day names, such as `zh-TW`. */
  locale?: string;
  /** Names of the two arrow buttons, for screen readers. */
  previousLabel?: string;
  nextLabel?: string;
  /** Which frame is drawn: 1 plain, 2 hung on rings, 3 a pad with a turned corner. Default 3. */
  rough?: 1 | 2 | 3;
};

const Arrow = (props: ComponentProps<'button'>) => (
  <Button {...props} type="button" variant="ghost" size="sm" />
);
/** The month or the year, opening the same list as a `Select`. */
function Pick({ options = [], value, onChange, disabled, 'aria-label': label }: DropdownProps) {
  const root = useDayPicker().dayPickerProps as { 'data-rough'?: 1 | 2 | 3 };
  return (
    <Base.Root
      items={options}
      value={value as number}
      disabled={disabled}
      // the calendar listens for a <select>, and only reads its value
      onValueChange={(next) =>
        onChange?.({ target: { value: String(next) } } as ChangeEvent<HTMLSelectElement>)
      }
    >
      <Base.Trigger aria-label={label} className="sk-calendar__pick sk-framed">
        <Base.Value />
        <Triangle />
      </Base.Trigger>
      <SelectContent sideOffset={6} rough={root['data-rough']}>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Base.Root>
  );
}
/** Month then year, or the other way round where that is how it is written. */
function Picks({ children, ...props }: HTMLAttributes<HTMLDivElement>) {
  const { lang } = useDayPicker().dayPickerProps;
  const [month, year, ...rest] = Children.toArray(children);
  const parts = new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'long' }).formatToParts();
  const at = (type: string) => parts.findIndex((part) => part.type === type);
  return (
    <div {...props}>
      {at('year') < at('month') ? [year, month] : [month, year]}
      {rest}
    </div>
  );
}
/** Saturdays and Sundays have a color of their own. */
const weekend = (date: Date) => ({ 0: 'sunday', 6: 'saturday' })[date.getDay()];
// made once: a component made while rendering would lose the focus on it each time
const components = {
  Day: ({ day, modifiers: m, ...props }: DayProps) => (
    <td
      {...props}
      data-weekend={weekend(day.date)}
      // a range of one day is an ordinary picked day
      data-range={
        m.range_start && m.range_end
          ? undefined
          : m.range_start
            ? 'start'
            : m.range_end
              ? 'end'
              : m.range_middle
                ? 'middle'
                : undefined
      }
    />
  ),
  PreviousMonthButton: Arrow,
  NextMonthButton: Arrow,
  Chevron: ({ orientation }: { orientation?: string }) => {
    const Icon = orientation === 'left' ? ChevronLeftIcon : ChevronRightIcon;
    return <Icon aria-hidden="true" />;
  },
  Dropdown: Pick,
  DropdownNav: Picks,
};

const never = () => () => {};
/** The first day of whatever is picked, to open on its month. */
const firstPicked = (selected: unknown): Date | undefined =>
  selected instanceof Date
    ? selected
    : Array.isArray(selected)
      ? selected[0]
      : (selected as { from?: Date } | undefined)?.from;

/** Pick one day, several days, or a range, by `mode`. */
export function Calendar({
  locale = 'en-US',
  previousLabel = 'Previous month',
  nextLabel = 'Next month',
  captionLayout = 'dropdown',
  startMonth,
  endMonth,
  rough,
  className,
  formatters,
  labels,
  ...props
}: CalendarProps) {
  const format = (options: Intl.DateTimeFormatOptions) => (date: Date) =>
    new Intl.DateTimeFormat(locale, options).format(date);
  const month = format({ year: 'numeric', month: 'long' });
  const day = format({ dateStyle: 'full' });
  const weekday = formatters?.formatWeekdayName ?? format({ weekday: 'narrow' });
  const field = new Intl.DisplayNames(locale, { type: 'dateTimeField' });
  // the server's today, or a build's, is not the reader's: that part waits for the browser
  const inBrowser = useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
  const defaultMonth =
    props.defaultMonth ?? firstPicked('selected' in props ? props.selected : undefined);
  const today = props.today ?? (inBrowser ? new Date() : new Date(2000, 0, 1));
  // the years to choose from, unless told: enough for a birthday and for a plan
  const years = [today, defaultMonth ?? today].map((date) => date.getFullYear());
  const listed = captionLayout !== 'label';
  return (
    <DayPicker
      key={String(inBrowser)}
      showOutsideDays
      {...(props as DayPickerProps)}
      defaultMonth={defaultMonth}
      today={today}
      captionLayout={captionLayout}
      startMonth={startMonth ?? (listed ? new Date(Math.min(...years) - 100, 0) : undefined)}
      endMonth={endMonth ?? (listed ? new Date(Math.max(...years) + 10, 11) : undefined)}
      data-rough={rough}
      lang={locale}
      className={cx(
        'sk-calendar',
        !inBrowser && !props.month && !defaultMonth && 'sk-calendar--waiting',
        className,
      )}
      formatters={{
        formatCaption: month,
        formatMonthDropdown: format({ month: 'long' }),
        formatYearDropdown: format({ year: 'numeric' }),
        ...formatters,
        // shown as it is, so an element does as well as the string it is typed as
        formatWeekdayName: (date, ...rest) =>
          (<span data-weekend={weekend(date)}>{weekday(date, ...rest)}</span>) as unknown as string,
      }}
      labels={{
        labelPrevious: () => previousLabel,
        labelNext: () => nextLabel,
        labelGrid: month,
        labelWeekday: format({ weekday: 'long' }),
        labelMonthDropdown: () => field.of('month') ?? 'Month',
        labelYearDropdown: () => field.of('year') ?? 'Year',
        labelWeekNumberHeader: () => field.of('weekOfYear') ?? 'Week',
        labelDayButton: day,
        labelGridcell: day,
        ...labels,
      }}
      classNames={{
        months: 'sk-calendar__months',
        month: 'sk-calendar__month',
        nav: 'sk-calendar__nav',
        button_previous: 'sk-calendar__arrow',
        button_next: 'sk-calendar__arrow',
        month_caption: 'sk-calendar__caption',
        dropdowns: 'sk-calendar__dropdowns',
        month_grid: 'sk-calendar__grid',
        day: 'sk-calendar__day',
        day_button: 'sk-calendar__button sk-framed',
        weekday: 'sk-calendar__weekday',
        week_number: 'sk-calendar__weekday',
        footer: 'sk-calendar__footer',
      }}
      components={components}
    />
  );
}
