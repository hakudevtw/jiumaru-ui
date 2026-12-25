'use client';
import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/selected.css';
import '@jiumaru-ui/core/dropdown-menu.css';
import '@jiumaru-ui/core/calendar.css';
import '@jiumaru-ui/core/focus.css';
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from '@jiumaru-ui/icons';
import {
  Children,
  isValidElement,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type ComponentProps,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react';
import {
  DayPicker,
  type DayPickerProps,
  type DayProps,
  type DropdownProps,
} from 'react-day-picker';
import { Button } from './button';
import { cx } from './cx';
import { Scroller } from './scroll-area';

export type { DateRange } from 'react-day-picker';

// `Omit` alone would flatten the union that ties `selected` to `mode`
type Without<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

export type CalendarProps = Without<DayPickerProps, 'locale' | 'classNames' | 'components'> & {
  /** Language of the month and day names, such as `zh-TW`. */
  locale?: string;
  /** Names of the two arrow buttons, for screen readers. */
  previousLabel?: string;
  nextLabel?: string;
  /**
   * What a day shows instead of its number, such as the number and a price. It stays inside the
   * day's button, whose name is the date: add to `labels.labelDayButton` what should be read out.
   */
  renderDay?: (date: Date) => ReactNode;
  /** Which frame is drawn: 1 plain, 2 hung on rings, 3 a pad with a turned corner. Default 3. */
  rough?: 1 | 2 | 3;
};

const Arrow = (props: ComponentProps<'button'> & { 'data-spark'?: 'left' }) => (
  <Button {...props} type="button" variant="ghost" size="sm" />
);
const steps: Record<string, number> = { ArrowDown: 1, ArrowUp: -1, Home: -Infinity, End: Infinity };

/** One of the two lists. Tab reaches it once; the arrow keys move inside. */
function Choices({
  options = [],
  value,
  label,
  autoFocus,
  onPick,
}: Pick<DropdownProps, 'options' | 'value'> & {
  label?: string;
  autoFocus?: boolean;
  onPick: (value: number) => void;
}) {
  const current = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const item = current.current;
    const view = item?.closest('.sk-calendar__choices');
    if (!item || !view) return;
    const row = item.offsetHeight;
    view.scrollTop = item.offsetTop - Math.floor(view.clientHeight / row / 2) * row;
    if (autoFocus) item.focus({ preventScroll: true });
    // where it opens; picking something must not move the list under the pointer
  }, [autoFocus]);
  return (
    <Scroller
      className="sk-calendar__choices"
      role="listbox"
      aria-label={label}
      tabIndex={-1}
      onKeyDown={(event) => {
        const step = steps[event.key];
        if (!step) return;
        event.preventDefault();
        const items = [
          ...event.currentTarget.querySelectorAll<HTMLElement>(
            '[role=option]:not([data-disabled])',
          ),
        ];
        const at = items.indexOf(document.activeElement as HTMLElement) + step;
        items[Math.min(items.length - 1, Math.max(0, at))]?.focus();
      }}
    >
      {options.map((option) => {
        const selected = option.value === value;
        const pick = () => !option.disabled && onPick(option.value);
        return (
          <div
            key={option.value}
            ref={selected ? current : undefined}
            role="option"
            tabIndex={selected ? 0 : -1}
            aria-selected={selected}
            aria-disabled={option.disabled || undefined}
            data-disabled={option.disabled ? '' : undefined}
            className="sk-menu__item sk-framed"
            onClick={pick}
            onKeyDown={(event) => {
              if (event.key !== 'Enter' && event.key !== ' ') return;
              event.preventDefault();
              pick();
            }}
          >
            {option.label}
            {selected && <span className="sk-menu__tick" />}
          </div>
        );
      })}
    </Scroller>
  );
}

/** The month and year on a button, which turns the days below into a list of each. */
function Picks({ children, className }: HTMLAttributes<HTMLDivElement>) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  // the calendar hands over a control each for the month and the year, and the two in words
  const parts = Children.toArray(children).filter(isValidElement) as ReactElement<
    DropdownProps & { children?: ReactNode }
  >[];
  const words = parts.at(-1)!;
  // years first: the month is picked last, and closes the lists
  const lists = parts.filter((part) => part.props.options).reverse();
  const close = () => {
    setOpen(false);
    button.current?.focus();
  };
  return (
    <div className={className}>
      <Button
        ref={button}
        type="button"
        size="sm"
        className="sk-calendar__pick"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        disabled={lists.every((list) => list.props.disabled)}
        onClick={() => setOpen(!open)}
      >
        {words.props.children}
        <ChevronDownIcon aria-hidden="true" />
      </Button>
      {words}
      {open && (
        <div
          id={id}
          className="sk-calendar__lists"
          onKeyDown={(event) => {
            if (event.key !== 'Escape') return;
            // only the lists: a popover round the calendar stays
            event.stopPropagation();
            close();
          }}
        >
          {lists.map(({ key, props }, i) => (
            <Choices
              key={key}
              options={props.options}
              value={props.value}
              label={props['aria-label']}
              autoFocus={i === 0}
              onPick={(value) => {
                // the calendar listens for a <select>, and only reads its value
                props.onChange?.({
                  target: { value: String(value) },
                } as ChangeEvent<HTMLSelectElement>);
                if (i === lists.length - 1) close();
              }}
            />
          ))}
        </div>
      )}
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
  PreviousMonthButton: (props: ComponentProps<'button'>) => <Arrow {...props} data-spark="left" />,
  NextMonthButton: Arrow,
  Chevron: ({ orientation }: { orientation?: string }) => {
    const Icon = orientation === 'left' ? ChevronLeftIcon : ChevronRightIcon;
    return <Icon aria-hidden="true" />;
  },
  DropdownNav: Picks,
};

const never = () => () => {};
/** Too narrow for two months side by side. */
const NARROW = '(max-width: 660px)';
const watchWidth = (changed: () => void) => {
  const query = matchMedia(NARROW);
  query.addEventListener('change', changed);
  return () => query.removeEventListener('change', changed);
};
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
  captionLayout,
  startMonth,
  endMonth,
  numberOfMonths = 1,
  renderDay,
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
  const narrow = useSyncExternalStore(
    watchWidth,
    () => matchMedia(NARROW).matches,
    () => false,
  );
  // without the arrows, several months are a list to scroll through, as on a phone
  const list = Boolean(props.hideNavigation) && numberOfMonths > 1;
  // with them, a phone shows one month at a time, rather than one under the other
  const months = narrow && !list ? 1 : numberOfMonths;
  const layout = captionLayout ?? (list ? 'label' : 'dropdown');
  const defaultMonth =
    props.defaultMonth ?? firstPicked('selected' in props ? props.selected : undefined);
  const today = props.today ?? (inBrowser ? new Date() : new Date(2000, 0, 1));
  // the years to choose from, unless told: enough for a birthday and for a plan
  const years = [today, defaultMonth ?? today].map((date) => date.getFullYear());
  const listed = layout !== 'label';
  return (
    <DayPicker
      key={String(inBrowser)}
      // beside each other, the days of one month would show up again in the next
      showOutsideDays={months === 1}
      // six rows in any month, so nothing below moves when the month is turned
      fixedWeeks={!list}
      // a range that is complete is not stretched: the next press starts a new one
      {...(props.mode === 'range' && { resetOnSelect: true })}
      {...(props as DayPickerProps)}
      numberOfMonths={months}
      defaultMonth={defaultMonth}
      today={today}
      captionLayout={layout}
      startMonth={startMonth ?? (listed ? new Date(Math.min(...years) - 100, 0) : undefined)}
      endMonth={endMonth ?? (listed ? new Date(Math.max(...years) + 10, 11) : undefined)}
      data-rough={rough}
      lang={locale}
      className={cx(
        'sk-calendar',
        list && 'sk-calendar--list',
        !inBrowser && !props.month && !defaultMonth && 'sk-calendar--waiting',
        className,
      )}
      formatters={{
        formatCaption: month,
        formatMonthDropdown: format({ month: 'long' }),
        formatYearDropdown: format({ year: 'numeric' }),
        ...formatters,
        // an element does as well as the string it is typed as
        ...(renderDay && { formatDay: (date: Date) => renderDay(date) as string }),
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
