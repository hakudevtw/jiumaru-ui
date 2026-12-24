'use client';
import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/avatar.css';
import '@jiumaru-ui/core/selected.css';
import '@jiumaru-ui/core/calendar.css';
import '@jiumaru-ui/core/focus.css';
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from '@jiumaru-ui/icons';
import { useSyncExternalStore, type ComponentProps } from 'react';
import { DayPicker, type DayPickerProps, type DayProps } from 'react-day-picker';
import { Button } from './button';
import { cx } from './cx';

export type { DateRange } from 'react-day-picker';

// `Omit` alone would flatten the union that ties `selected` to `mode`
type Without<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

export type CalendarProps = Without<DayPickerProps, 'locale' | 'classNames' | 'components'> & {
  /** Language of the month and day names, such as `zh-TW`. */
  locale?: string;
  /** Names of the two arrow buttons, for screen readers. */
  previousLabel?: string;
  nextLabel?: string;
};

const Arrow = (props: ComponentProps<'button'>) => (
  <Button {...props} type="button" variant="ghost" size="sm" />
);
const icons = {
  left: ChevronLeftIcon,
  right: ChevronRightIcon,
  up: ChevronDownIcon,
  down: ChevronDownIcon,
};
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
  Chevron: ({ orientation = 'down' }: { orientation?: keyof typeof icons }) => {
    const Icon = icons[orientation];
    return <Icon aria-hidden="true" />;
  },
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
  return (
    <DayPicker
      key={String(inBrowser)}
      showOutsideDays
      {...(props as DayPickerProps)}
      defaultMonth={defaultMonth}
      today={props.today ?? (inBrowser ? undefined : new Date(2000, 0, 1))}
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
        dropdown_root: 'sk-calendar__dropdown',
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
