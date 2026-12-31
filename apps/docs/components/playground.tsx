'use client';
import {
  CalendarIcon,
  CopyIcon,
  InboxIcon,
  PencilIcon,
  SaveIcon,
  SettingsIcon,
  Trash2Icon,
  UserIcon,
} from '@jiumaru-ui/icons';
import { AreaChart, BarChart, RadialChart } from '@jiumaru-ui/chart';
import * as ui from '@jiumaru-ui/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Lang } from '../lib/i18n';
import { say, type Say } from '../lib/demo-words';
import { PROP_TEXT } from '../lib/props';
import { CodeBlock } from './code-block';

type Value = string | number | boolean;
type Control = { name: string; options: readonly Value[]; initial: Value };
type Demo = {
  controls: Control[];
  render: (v: Record<string, any>, t: Say) => ReactNode;
  /** The usage to copy, with the chosen props; imports are read from its tags. */
  code: (props: string, t: Say, only: (...names: string[]) => string) => string;
};

// each control starts at the component's own default, so the snippet only lists what was changed
const rough: Control = { name: 'rough', options: [1, 2, 3], initial: 3 };
const flag = (name: string, initial = false): Control => ({
  name,
  options: [false, true],
  initial,
});
const pick = (name: string, ...options: string[]): Control => ({
  name,
  options,
  initial: options[0],
});
const side = (first: string) =>
  pick('side', first, ...['top', 'right', 'bottom', 'left'].filter((s) => s !== first));
const align = pick('align', 'center', 'start', 'end');
const narrow = (children: ReactNode) => <div style={{ width: 'min(320px, 100%)' }}>{children}</div>;
const beside = { display: 'flex', alignItems: 'center', gap: 8 } as const;
const BESIDE = "style={{ display: 'flex', alignItems: 'center', gap: 8 }}";
const end = { display: 'flex', justifyContent: 'flex-end' } as const;
const END = "style={{ display: 'flex', justifyContent: 'flex-end' }}";
const MONTHS: [month: string, tea: number][] = [
  ['Jan', 120],
  ['Feb', 180],
  ['Mar', 160],
  ['Apr', 230],
  ['May', 260],
  ['Jun', 310],
];
const PLANS = [
  ['free', 'Free'],
  ['plus', 'Plus'],
  ['team', 'Team'],
];
const PRODUCTS: [id: string, name: string, stock: number, price: number][] = [
  ['a1', 'Postcards', 48, 2],
  ['a2', 'Stickers', 120, 1],
  ['a3', 'Used books', 17, 6],
  ['a4', 'Tote bag', 9, 12],
  ['a5', 'Enamel pin', 34, 5],
];
function LongList({ t, ...props }: Partial<ui.BackToTopProps> & { t: Say }) {
  const list = useRef<HTMLDivElement>(null);
  // a little way down already, so there is a button to look at
  useEffect(() => {
    list.current!.scrollTop = 200;
  }, []);
  return (
    <div style={{ position: 'relative', width: 280, maxWidth: '100%' }}>
      <div
        ref={list}
        tabIndex={0}
        role="region"
        aria-label={t('Orders')}
        style={{ height: 220, overflow: 'auto' }}
      >
        {Array.from({ length: 30 }, (_, i) => (
          <p key={i}>
            {t('Order no.')} {i + 1}
          </p>
        ))}
      </div>
      <ui.BackToTop target={list} after={80} label={t('Back to top')} {...props} />
    </div>
  );
}
function PickDay(props: Partial<ui.CalendarProps>) {
  const [day, setDay] = useState<Date>();
  return <ui.Calendar {...props} mode="single" selected={day} onSelect={setDay} />;
}
const SEASONS: [name: string, tea: number, coffee: number][] = [
  ['Spring', 86, 64],
  ['Summer', 132, 48],
  ['Autumn', 74, 91],
  ['Winter', 58, 120],
];
const FRUITS = ['Apple', 'Banana', 'Grape', 'Mango', 'Pineapple'];
const CITIES = ['Kaohsiung', 'Taichung', 'Tainan', 'Taipei'];
const FAQ = ['When does it ship?', 'Can I return it?'];

function Pages({ t, ...v }: Record<string, any> & { t: Say }) {
  const [page, setPage] = useState(1);
  const go = (to: number) => ({
    ...v,
    render: <button type="button" />,
    onClick: () => setPage(to),
  });
  return (
    <ui.Pagination>
      <ui.PaginationContent>
        <ui.PaginationItem>
          <ui.PaginationPrevious
            {...go(page - 1)}
            disabled={v.disabled || page === 1}
            aria-label={t('Previous page')}
          />
        </ui.PaginationItem>
        {[1, 2, 3].map((n) => (
          <ui.PaginationItem key={n}>
            <ui.PaginationLink {...go(n)} isActive={n === page}>
              {n}
            </ui.PaginationLink>
          </ui.PaginationItem>
        ))}
        <ui.PaginationItem>
          <ui.PaginationNext
            {...go(page + 1)}
            disabled={v.disabled || page === 3}
            aria-label={t('Next page')}
          />
        </ui.PaginationItem>
      </ui.PaginationContent>
    </ui.Pagination>
  );
}

function ShopNav({ t, ...v }: Record<string, any> & { t: Say }) {
  const [page, setPage] = useState('about');
  const link = (name: string) => ({
    href: `#${name}`,
    active: page === name,
    closeOnClick: true,
    onClick: () => setPage(name),
  });
  return (
    <ui.NavigationMenu aria-label={t('Shop')} {...v}>
      <ui.NavigationMenuItem>
        <ui.NavigationMenuTrigger active={page !== 'about'}>{t('Goods')}</ui.NavigationMenuTrigger>
        <ui.NavigationMenuContent>
          <ui.NavigationMenuLink {...link('stickers')}>{t('Stickers')}</ui.NavigationMenuLink>
          <ui.NavigationMenuLink {...link('postcards')}>{t('Postcards')}</ui.NavigationMenuLink>
        </ui.NavigationMenuContent>
      </ui.NavigationMenuItem>
      <ui.NavigationMenuItem>
        <ui.NavigationMenuLink {...link('about')}>{t('About')}</ui.NavigationMenuLink>
      </ui.NavigationMenuItem>
    </ui.NavigationMenu>
  );
}

function ShowToast({ t }: { t: Say }) {
  const toast = ui.useToast();
  return (
    <ui.Button onClick={() => toast.add({ title: t('Saved'), description: t('Swipe to close') })}>
      {t('Show toast')}
    </ui.Button>
  );
}

const DEMOS: Record<string, Demo> = {
  button: {
    controls: [
      pick('variant', 'outline', 'primary', 'secondary', 'destructive', 'ghost', 'link'),
      pick('size', 'default', 'sm', 'lg'),
      rough,
      flag('loading'),
      flag('disabled'),
    ],
    render: (v, t) => <ui.Button {...v}>{t('Save')}</ui.Button>,
    code: (p, t) => `<Button${p}>${t('Save')}</Button>`,
  },
  badge: {
    controls: [pick('variant', 'primary', 'secondary', 'outline', 'destructive'), rough],
    render: (v, t) => <ui.Badge {...v}>{t('badge:New')}</ui.Badge>,
    code: (p, t) => `<Badge${p}>${t('badge:New')}</Badge>`,
  },
  'area-chart': {
    controls: [rough],
    render: (v, t) => (
      <AreaChart
        {...v}
        aria-label={t('Cups sold each month')}
        data={MONTHS.map(([month, tea]) => ({ month: t(month), tea }))}
        x="month"
        series={[{ key: 'tea', label: t('Tea') }]}
      />
    ),
    code: (p, t) => `const data = [
${MONTHS.map(([month, tea]) => `  { month: '${t(month)}', tea: ${tea} },`).join('\n')}
];

<AreaChart
  aria-label="${t('Cups sold each month')}"
  data={data}
  x="month"
  series={[{ key: 'tea', label: '${t('Tea')}' }]}${p && `\n ${p}`}
/>`,
  },
  'radial-chart': {
    controls: [{ name: 'value', options: [0, 25, 72, 100], initial: 72 }, rough],
    render: (v, t) => <RadialChart value={v.value} rough={v.rough} label={t('Savings goal')} />,
    code: (_, t, only) =>
      `<RadialChart${only('value') || ' value={72}'} label="${t('Savings goal')}"${only('rough')} />`,
  },
  'bar-chart': {
    controls: [{ name: 'barWidth', options: [24, 40, 56], initial: 40 }, rough],
    render: (v, t) => (
      <BarChart
        {...v}
        aria-label={t('Cups sold each season')}
        data={SEASONS.map(([season, tea, coffee]) => ({ season: t(season), tea, coffee }))}
        x="season"
        series={[
          { key: 'tea', label: t('Tea') },
          { key: 'coffee', label: t('Coffee') },
        ]}
      />
    ),
    code: (p, t) => `const data = [
${SEASONS.map(([season, tea, coffee]) => `  { season: '${t(season)}', tea: ${tea}, coffee: ${coffee} },`).join('\n')}
];

<BarChart
  aria-label="${t('Cups sold each season')}"
  data={data}
  x="season"
  series={[
    { key: 'tea', label: '${t('Tea')}' },
    { key: 'coffee', label: '${t('Coffee')}' },
  ]}${p && `\n ${p}`}
/>`,
  },
  card: {
    controls: [rough],
    render: (v, t) =>
      narrow(
        <ui.Card {...v}>
          <ui.CardTitle>{t('Weekend market')}</ui.CardTitle>
          <ui.CardDescription>{t('Saturday 2pm, at the east gate')}</ui.CardDescription>
          <div style={end}>
            <ui.Button>{t('Join')}</ui.Button>
          </div>
        </ui.Card>,
      ),
    code: (p, t) => `<Card${p}>
  <CardTitle>${t('Weekend market')}</CardTitle>
  <CardDescription>${t('Saturday 2pm, at the east gate')}</CardDescription>
  <div ${END}>
    <Button>${t('Join')}</Button>
  </div>
</Card>`,
  },
  'sticky-note': {
    controls: [rough],
    render: (v, t) => (
      <ui.StickyNote {...v}>
        <ui.Tape position="top" />
        <h3>{t('Remember')}</h3>
        <p>{t('Buy paint')}</p>
      </ui.StickyNote>
    ),
    code: (p, t) => `<StickyNote${p}>
  <Tape position="top" />
  <h3>${t('Remember')}</h3>
  <p>${t('Buy paint')}</p>
</StickyNote>`,
  },
  tape: {
    controls: [
      { name: 'variant', options: [1, 2, 3], initial: 1 },
      pick('position', 'top-left', 'top', 'top-right', 'bottom-left', 'bottom-right'),
    ],
    render: (v, t) => (
      <ui.Card style={{ position: 'relative', width: 240 }}>
        <ui.Tape {...v} />
        <ui.CardTitle>{t('Taped')}</ui.CardTitle>
      </ui.Card>
    ),
    code: (p, t) => `<Card style={{ position: 'relative' }}>
  <Tape${p} />
  <CardTitle>${t('Taped')}</CardTitle>
</Card>`,
  },
  input: {
    controls: [rough, flag('disabled')],
    render: (v, t) =>
      narrow(
        <>
          <ui.Label htmlFor="demo-email">{t('Email')}</ui.Label>
          <ui.Input {...v} id="demo-email" type="email" placeholder="you@example.com" />
        </>,
      ),
    code: (p, t) => `<Label htmlFor="email">${t('Email')}</Label>
<Input id="email" type="email" placeholder="you@example.com"${p} />`,
  },
  textarea: {
    controls: [rough, flag('disabled')],
    render: (v, t) =>
      narrow(
        <>
          <ui.Label htmlFor="demo-about">{t('About you')}</ui.Label>
          <ui.Textarea {...v} id="demo-about" placeholder={t('Write something')} />
        </>,
      ),
    code: (p, t) => `<Label htmlFor="about">${t('About you')}</Label>
<Textarea id="about" placeholder="${t('Write something')}"${p} />`,
  },
  checkbox: {
    controls: [rough, flag('indeterminate'), flag('disabled')],
    render: (v, t) => (
      <label style={beside}>
        <ui.Checkbox {...v} defaultChecked /> {t('Accept terms')}
      </label>
    ),
    code: (p, t) => `<label ${BESIDE}>
  <Checkbox defaultChecked${p} /> ${t('Accept terms')}
</label>`,
  },
  radio: {
    controls: [rough, flag('disabled')],
    render: (v, t) => (
      <ui.RadioGroup {...v} aria-label={t('Plan')} defaultValue="free">
        {PLANS.map(([value, label]) => (
          <label key={value} style={beside}>
            <ui.Radio value={value} /> {t(label)}
          </label>
        ))}
      </ui.RadioGroup>
    ),
    code: (p, t) => `<RadioGroup aria-label="${t('Plan')}" defaultValue="free"${p}>
${PLANS.map(
  ([value, label]) => `  <label ${BESIDE}>
    <Radio value="${value}" /> ${t(label)}
  </label>`,
).join('\n')}
</RadioGroup>`,
  },
  switch: {
    controls: [rough, flag('disabled')],
    render: (v, t) => (
      <label style={beside}>
        <ui.Switch {...v} defaultChecked /> {t('Airplane mode')}
      </label>
    ),
    code: (p, t) => `<label ${BESIDE}>
  <Switch defaultChecked${p} /> ${t('Airplane mode')}
</label>`,
  },
  slider: {
    controls: [rough, { name: 'step', options: [1, 10, 25], initial: 1 }, flag('disabled')],
    render: (v, t) => narrow(<ui.Slider {...v} defaultValue={50} aria-label={t('Volume')} />),
    code: (p, t) => `<Slider defaultValue={50} aria-label="${t('Volume')}"${p} />`,
  },
  progress: {
    controls: [{ name: 'value', options: [0, 25, 60, 100], initial: 60 }, rough],
    render: (v, t) => narrow(<ui.Progress {...v} value={v.value} aria-label={t('Upload')} />),
    code: (p, t) => `<Progress aria-label="${t('Upload')}"${p} />`,
  },
  avatar: {
    controls: [pick('variant', 'circle', 'sticker'), rough],
    render: (v, t) => <ui.Avatar {...v} src="/mascot-avatar.svg" alt={t('Ming')} />,
    code: (p, t) => `<Avatar src="/mascot-avatar.svg" alt="${t('Ming')}"${p} />`,
  },
  separator: {
    controls: [pick('variant', 'solid', 'dashed', 'dotted')],
    render: (v, t) =>
      narrow(
        // even space on both sides of the line, whatever margins the page gives paragraphs
        <div style={{ display: 'grid', gap: 12 }}>
          <span>{t('Morning market')}</span>
          <ui.Separator {...v} />
          <span>{t('Night market')}</span>
        </div>,
      ),
    code: (p, t) => `<div style={{ display: 'grid', gap: 12 }}>
  <span>${t('Morning market')}</span>
  <Separator${p} />
  <span>${t('Night market')}</span>
</div>`,
  },
  tabs: {
    controls: [rough, pick('orientation', 'horizontal', 'vertical')],
    render: (v, t) => (
      <ui.Tabs {...v} defaultValue="info">
        <ui.TabsList>
          <ui.TabsTrigger value="info">{t('About')}</ui.TabsTrigger>
          <ui.TabsTrigger value="stalls">{t('Stalls')}</ui.TabsTrigger>
        </ui.TabsList>
        <ui.TabsContent value="info">{t('Saturday 2pm')}</ui.TabsContent>
        <ui.TabsContent value="stalls">{t('Twenty stalls')}</ui.TabsContent>
      </ui.Tabs>
    ),
    code: (p, t) => `<Tabs defaultValue="info"${p}>
  <TabsList>
    <TabsTrigger value="info">${t('About')}</TabsTrigger>
    <TabsTrigger value="stalls">${t('Stalls')}</TabsTrigger>
  </TabsList>
  <TabsContent value="info">${t('Saturday 2pm')}</TabsContent>
  <TabsContent value="stalls">${t('Twenty stalls')}</TabsContent>
</Tabs>`,
  },
  accordion: {
    controls: [rough, flag('multiple')],
    render: (v, t) =>
      narrow(
        <ui.Accordion {...v}>
          {FAQ.map((question) => (
            <ui.AccordionItem key={question} value={question}>
              <ui.AccordionTrigger>{t(question)}</ui.AccordionTrigger>
              <ui.AccordionContent>{t('Within seven days')}</ui.AccordionContent>
            </ui.AccordionItem>
          ))}
        </ui.Accordion>,
      ),
    code: (p, t) => `<Accordion${p}>
${FAQ.map(
  (question) => `  <AccordionItem value="${t(question)}">
    <AccordionTrigger>${t(question)}</AccordionTrigger>
    <AccordionContent>${t('Within seven days')}</AccordionContent>
  </AccordionItem>`,
).join('\n')}
</Accordion>`,
  },
  'alert-dialog': {
    controls: [rough],
    render: (v, t) => (
      <ui.AlertDialog>
        <ui.AlertDialogTrigger render={<ui.Button />}>{t('Delete')}</ui.AlertDialogTrigger>
        <ui.AlertDialogContent {...v}>
          <ui.AlertDialogTitle>{t('Delete this note?')}</ui.AlertDialogTitle>
          <ui.AlertDialogDescription>{t('You cannot get it back')}</ui.AlertDialogDescription>
          <ui.AlertDialogFooter>
            <ui.AlertDialogClose render={<ui.Button />}>{t('Cancel')}</ui.AlertDialogClose>
            <ui.AlertDialogClose render={<ui.Button variant="destructive" />}>
              {t('Delete')}
            </ui.AlertDialogClose>
          </ui.AlertDialogFooter>
        </ui.AlertDialogContent>
      </ui.AlertDialog>
    ),
    code: (p, t) => `<AlertDialog>
  <AlertDialogTrigger render={<Button />}>${t('Delete')}</AlertDialogTrigger>
  <AlertDialogContent${p}>
    <AlertDialogTitle>${t('Delete this note?')}</AlertDialogTitle>
    <AlertDialogDescription>${t('You cannot get it back')}</AlertDialogDescription>
    <AlertDialogFooter>
      <AlertDialogClose render={<Button />}>${t('Cancel')}</AlertDialogClose>
      <AlertDialogClose render={<Button variant="destructive" />}>${t('Delete')}</AlertDialogClose>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
  },
  alert: {
    controls: [pick('type', 'info', 'success', 'warning', 'error'), rough],
    render: (v, t) =>
      narrow(
        <ui.Alert {...v}>
          <ui.AlertTitle>{t('Heads up')}</ui.AlertTitle>
          <ui.AlertDescription>{t('The market opens at 2pm')}</ui.AlertDescription>
        </ui.Alert>,
      ),
    code: (p, t) => `<Alert${p}>
  <AlertTitle>${t('Heads up')}</AlertTitle>
  <AlertDescription>${t('The market opens at 2pm')}</AlertDescription>
</Alert>`,
  },
  autocomplete: {
    controls: [rough, flag('disabled')],
    render: (v, t) =>
      narrow(
        <ui.Autocomplete items={CITIES.map(t)} disabled={v.disabled}>
          <ui.AutocompleteInput placeholder={t('City')} aria-label={t('City')} rough={v.rough} />
          <ui.AutocompleteContent emptyText={t('No suggestions')} rough={v.rough}>
            {(item: string) => (
              <ui.AutocompleteItem key={item} value={item}>
                {item}
              </ui.AutocompleteItem>
            )}
          </ui.AutocompleteContent>
        </ui.Autocomplete>,
      ),
    code: (
      _,
      t,
      only,
    ) => `<Autocomplete items={[${CITIES.map((item) => `'${t(item)}'`).join(', ')}]}${only('disabled')}>
  <AutocompleteInput placeholder="${t('City')}" aria-label="${t('City')}"${only('rough')} />
  <AutocompleteContent emptyText="${t('No suggestions')}"${only('rough')}>
    {(item: string) => (
      <AutocompleteItem key={item} value={item}>
        {item}
      </AutocompleteItem>
    )}
  </AutocompleteContent>
</Autocomplete>`,
  },
  calendar: {
    controls: [rough, pick('captionLayout', 'dropdown', 'label')],
    render: (v, t) => (
      <PickDay
        {...v}
        locale={t('en-US')}
        previousLabel={t('Previous month')}
        nextLabel={t('Next month')}
      />
    ),
    code: (p, t) => `<Calendar
  mode="single"
  selected={day}
  onSelect={setDay}
  locale="${t('en-US')}"
  previousLabel="${t('Previous month')}"
  nextLabel="${t('Next month')}"${p && `\n  ${p}`}
/>`,
  },
  'date-picker': {
    controls: [rough, flag('disabled')],
    render: (v, t) =>
      narrow(
        <>
          <ui.Label htmlFor="market-day">{t('Market day')}</ui.Label>
          <ui.DatePicker
            {...v}
            id="market-day"
            placeholder={t('Pick a date')}
            locale={t('en-US')}
            previousLabel={t('Previous month')}
            nextLabel={t('Next month')}
          />
        </>,
      ),
    code: (p, t) => `<Label htmlFor="market-day">${t('Market day')}</Label>
<DatePicker
  id="market-day"
  placeholder="${t('Pick a date')}"
  locale="${t('en-US')}"
  previousLabel="${t('Previous month')}"
  nextLabel="${t('Next month')}"${p && `\n ${p}`}
/>`,
  },
  'data-table': {
    controls: [rough, flag('searchable', true), flag('selectable', true)],
    render: (v, t) => (
      <div style={{ width: 'min(520px, 100%)' }}>
        <ui.DataTable
          {...v}
          columns={[
            { key: 'name', header: t('Product'), sortable: true },
            { key: 'stock', header: t('In stock'), sortable: true, align: 'end' },
            {
              key: 'price',
              header: t('Price'),
              sortable: true,
              align: 'end',
              cell: (row) => `$${row.price}`,
            },
          ]}
          data={PRODUCTS.map(([id, name, stock, price]) => ({ id, name: t(name), stock, price }))}
          rowKey={(row) => row.id}
          pageSize={3}
          labels={{
            search: t('Search'),
            empty: t('No results'),
            selectAll: t('Select all rows'),
            selectRow: t('Select row'),
            previous: t('Previous page'),
            next: t('Next page'),
            range: (from, to, total) => `${from}–${to} ${t('of')} ${total}`,
            // Korean writes the counter right against the number
            selected: (count) =>
              `${count}${t('selected').startsWith('개') ? '' : ' '}${t('selected')}`,
          }}
        />
      </div>
    ),
    code: (p, t) => `const columns = [
  { key: 'name', header: '${t('Product')}', sortable: true },
  { key: 'stock', header: '${t('In stock')}', sortable: true, align: 'end' as const },
  { key: 'price', header: '${t('Price')}', sortable: true, align: 'end' as const },
];
const data = [
${PRODUCTS.map(([id, name, stock, price]) => `  { id: '${id}', name: '${t(name)}', stock: ${stock}, price: ${price} },`).join('\n')}
];

<DataTable columns={columns} data={data} rowKey={(row) => row.id} pageSize={3}${p} />`,
  },
  command: {
    controls: [rough],
    render: (v, t) => (
      <ui.Card
        {...v}
        style={{ boxSizing: 'border-box', width: 'min(460px, 100%)', padding: '24px 20px 20px' }}
      >
        <ui.Command
          {...v}
          placeholder={t('Search for a command')}
          emptyText={t('No results')}
          groups={[
            {
              label: t('Go to'),
              items: [
                { value: 'calendar', label: t('Calendar'), icon: <CalendarIcon /> },
                { value: 'inbox', label: t('Inbox'), icon: <InboxIcon /> },
              ],
            },
            {
              label: t('Account'),
              items: [
                { value: 'profile', label: t('Profile'), icon: <UserIcon />, shortcut: '⌘P' },
                { value: 'settings', label: t('Settings'), icon: <SettingsIcon />, shortcut: '⌘,' },
              ],
            },
          ]}
        />
      </ui.Card>
    ),
    code: (p, t) => `const groups = [
  {
    label: '${t('Go to')}',
    items: [
      { value: 'calendar', label: '${t('Calendar')}', icon: <CalendarIcon /> },
      { value: 'inbox', label: '${t('Inbox')}', icon: <InboxIcon /> },
    ],
  },
  {
    label: '${t('Account')}',
    items: [
      { value: 'profile', label: '${t('Profile')}', icon: <UserIcon />, shortcut: '⌘P' },
      { value: 'settings', label: '${t('Settings')}', icon: <SettingsIcon />, shortcut: '⌘,' },
    ],
  },
];

<Card${p} style={{ maxWidth: 420, padding: '24px 20px 20px' }}>
  <Command${p} placeholder="${t('Search for a command')}" emptyText="${t('No results')}" groups={groups} />
</Card>`,
  },
  combobox: {
    controls: [rough, flag('showTrigger', true), flag('disabled')],
    render: (v, t) =>
      narrow(
        <ui.Combobox items={FRUITS.map(t)} disabled={v.disabled}>
          <ui.ComboboxInput
            placeholder={t('Search fruit')}
            triggerLabel={t('Open list')}
            aria-label={t('Fruit')}
            rough={v.rough}
            showTrigger={v.showTrigger}
          />
          <ui.ComboboxContent emptyText={t('Nothing matches')} rough={v.rough}>
            {(item: string) => (
              <ui.ComboboxItem key={item} value={item}>
                {item}
              </ui.ComboboxItem>
            )}
          </ui.ComboboxContent>
        </ui.Combobox>,
      ),
    code: (
      _,
      t,
      only,
    ) => `<Combobox items={[${FRUITS.map((item) => `'${t(item)}'`).join(', ')}]}${only('disabled')}>
  <ComboboxInput placeholder="${t('Search fruit')}" triggerLabel="${t('Open list')}" aria-label="${t('Fruit')}"${only('rough', 'showTrigger')} />
  <ComboboxContent emptyText="${t('Nothing matches')}"${only('rough')}>
    {(item: string) => (
      <ComboboxItem key={item} value={item}>
        {item}
      </ComboboxItem>
    )}
  </ComboboxContent>
</Combobox>`,
  },
  collapsible: {
    controls: [rough, flag('disabled')],
    render: (v, t) =>
      narrow(
        <ui.Collapsible {...v}>
          <ui.CollapsibleTrigger>{t('Order #4189')}</ui.CollapsibleTrigger>
          <ui.CollapsiblePanel>{t('2 stickers, 1 postcard')}</ui.CollapsiblePanel>
        </ui.Collapsible>,
      ),
    code: (p, t) => `<Collapsible${p}>
  <CollapsibleTrigger>${t('Order #4189')}</CollapsibleTrigger>
  <CollapsiblePanel>${t('2 stickers, 1 postcard')}</CollapsiblePanel>
</Collapsible>`,
  },
  dialog: {
    controls: [rough, flag('showClose', true)],
    render: (v, t) => (
      <ui.Dialog>
        <ui.DialogTrigger render={<ui.Button />}>{t('Open dialog')}</ui.DialogTrigger>
        <ui.DialogContent closeLabel={t('Close')} {...v}>
          <ui.DialogTitle>{t('Edit note')}</ui.DialogTitle>
          <ui.DialogDescription>{t('Press × when you are done')}</ui.DialogDescription>
        </ui.DialogContent>
      </ui.Dialog>
    ),
    code: (p, t) => `<Dialog>
  <DialogTrigger render={<Button />}>${t('Open dialog')}</DialogTrigger>
  <DialogContent closeLabel="${t('Close')}"${p}>
    <DialogTitle>${t('Edit note')}</DialogTitle>
    <DialogDescription>${t('Press × when you are done')}</DialogDescription>
  </DialogContent>
</Dialog>`,
  },
  sheet: {
    controls: [pick('side', 'right', 'left'), rough, flag('showClose', true)],
    render: (v, t) => (
      <ui.Sheet>
        <ui.SheetTrigger render={<ui.Button />}>{t('Open sheet')}</ui.SheetTrigger>
        <ui.SheetContent closeLabel={t('Close')} {...v}>
          <ui.DialogTitle>{t('Cart')}</ui.DialogTitle>
          <ui.DialogDescription>{t('Nothing here yet')}</ui.DialogDescription>
        </ui.SheetContent>
      </ui.Sheet>
    ),
    code: (p, t) => `<Sheet>
  <SheetTrigger render={<Button />}>${t('Open sheet')}</SheetTrigger>
  <SheetContent closeLabel="${t('Close')}"${p}>
    <DialogTitle>${t('Cart')}</DialogTitle>
    <DialogDescription>${t('Nothing here yet')}</DialogDescription>
  </SheetContent>
</Sheet>`,
  },
  drawer: {
    controls: [
      pick('swipeDirection', 'down', 'up', 'left', 'right'),
      rough,
      flag('showClose', true),
    ],
    render: (v, t) => (
      <ui.Drawer swipeDirection={v.swipeDirection}>
        <ui.DrawerTrigger render={<ui.Button />}>{t('Open drawer')}</ui.DrawerTrigger>
        <ui.DrawerContent closeLabel={t('Close')} rough={v.rough} showClose={v.showClose}>
          <ui.DrawerTitle>{t('Cart')}</ui.DrawerTitle>
          <ui.DrawerDescription>{t('Nothing here yet')}</ui.DrawerDescription>
        </ui.DrawerContent>
      </ui.Drawer>
    ),
    code: (_, t, only) => `<Drawer${only('swipeDirection')}>
  <DrawerTrigger render={<Button />}>${t('Open drawer')}</DrawerTrigger>
  <DrawerContent closeLabel="${t('Close')}"${only('rough', 'showClose')}>
    <DrawerTitle>${t('Cart')}</DrawerTitle>
    <DrawerDescription>${t('Nothing here yet')}</DrawerDescription>
  </DrawerContent>
</Drawer>`,
  },
  'dropdown-menu': {
    controls: [side('bottom'), align, rough],
    render: (v, t) => (
      <ui.DropdownMenu>
        <ui.DropdownMenuTrigger render={<ui.Button />}>{t('Menu')}</ui.DropdownMenuTrigger>
        <ui.DropdownMenuContent {...v}>
          <ui.DropdownMenuItem>
            <PencilIcon /> {t('Rename')}
          </ui.DropdownMenuItem>
          <ui.DropdownMenuItem>
            <CopyIcon /> {t('Duplicate')}
          </ui.DropdownMenuItem>
          <ui.DropdownMenuSeparator />
          <ui.DropdownMenuItem variant="destructive">
            <Trash2Icon /> {t('Delete')}
          </ui.DropdownMenuItem>
        </ui.DropdownMenuContent>
      </ui.DropdownMenu>
    ),
    code: (p, t) => `<DropdownMenu>
  <DropdownMenuTrigger render={<Button />}>${t('Menu')}</DropdownMenuTrigger>
  <DropdownMenuContent${p}>
    <DropdownMenuItem>
      <PencilIcon /> ${t('Rename')}
    </DropdownMenuItem>
    <DropdownMenuItem>
      <CopyIcon /> ${t('Duplicate')}
    </DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">
      <Trash2Icon /> ${t('Delete')}
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
  },
  'context-menu': {
    controls: [rough],
    render: (v, t) => (
      <ui.ContextMenu>
        <ui.ContextMenuTrigger style={{ padding: '24px 40px', border: '1px dashed' }}>
          {t('Right-click or long-press')}
        </ui.ContextMenuTrigger>
        <ui.ContextMenuContent {...v}>
          <ui.DropdownMenuItem>{t('Rename')}</ui.DropdownMenuItem>
          <ui.DropdownMenuItem variant="destructive">{t('Delete')}</ui.DropdownMenuItem>
        </ui.ContextMenuContent>
      </ui.ContextMenu>
    ),
    code: (p, t) => `<ContextMenu>
  <ContextMenuTrigger style={{ padding: '24px 40px', border: '1px dashed' }}>
    ${t('Right-click or long-press')}
  </ContextMenuTrigger>
  <ContextMenuContent${p}>
    <DropdownMenuItem>${t('Rename')}</DropdownMenuItem>
    <DropdownMenuItem variant="destructive">${t('Delete')}</DropdownMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
  },
  'hover-card': {
    controls: [side('bottom'), align, rough],
    render: (v, t) => (
      <ui.HoverCard>
        <ui.HoverCardTrigger href="#ming">{t('Hover over Ming')}</ui.HoverCardTrigger>
        <ui.HoverCardContent {...v}>
          <div style={{ display: 'flex', gap: 12 }}>
            <ui.Avatar src="/mascot-avatar.svg" alt={t('Ming')} />
            <div>
              <strong>{t('Ming')}</strong>
              <div>{t('Has a stall in the park on weekends')}</div>
            </div>
          </div>
        </ui.HoverCardContent>
      </ui.HoverCard>
    ),
    code: (p, t) => `<HoverCard>
  <HoverCardTrigger href="#ming">${t('Hover over Ming')}</HoverCardTrigger>
  <HoverCardContent${p}>
    <div style={{ display: 'flex', gap: 12 }}>
      <Avatar src="/mascot-avatar.svg" alt="${t('Ming')}" />
      <div>
        <strong>${t('Ming')}</strong>
        <div>${t('Has a stall in the park on weekends')}</div>
      </div>
    </div>
  </HoverCardContent>
</HoverCard>`,
  },
  'back-to-top': {
    controls: [rough],
    render: (v, t) => <LongList t={t} {...v} />,
    code: (p, t) => `<BackToTop label="${t('Back to top')}"${p} />`,
  },
  kbd: {
    controls: [rough],
    render: (v) => (
      <div style={{ display: 'flex', gap: 6 }}>
        <ui.Kbd {...v}>⌘</ui.Kbd>
        <ui.Kbd {...v}>K</ui.Kbd>
      </div>
    ),
    code: (p) => `<div style={{ display: 'flex', gap: 6 }}>
  <Kbd${p}>⌘</Kbd>
  <Kbd${p}>K</Kbd>
</div>`,
  },
  meter: {
    controls: [
      { name: 'value', options: [0, 25, 72, 100], initial: 72 },
      rough,
      flag('showValue', true),
    ],
    render: (v, t) =>
      narrow(
        <ui.Meter
          value={v.value}
          label={t('Storage used')}
          rough={v.rough}
          showValue={v.showValue}
        />,
      ),
    code: (_, t, only) =>
      `<Meter${only('value')} label="${t('Storage used')}"${only('rough')}${only('showValue')} />`,
  },
  'navigation-menu': {
    controls: [rough],
    render: (v, t) => <ShopNav {...v} t={t} />,
    code: (p, t) => `<NavigationMenu aria-label="${t('Shop')}"${p}>
  <NavigationMenuItem>
    <NavigationMenuTrigger>${t('Goods')}</NavigationMenuTrigger>
    <NavigationMenuContent>
      <NavigationMenuLink href="/stickers">${t('Stickers')}</NavigationMenuLink>
      <NavigationMenuLink href="/postcards">${t('Postcards')}</NavigationMenuLink>
    </NavigationMenuContent>
  </NavigationMenuItem>
  <NavigationMenuItem>
    <NavigationMenuLink href="/about" active>${t('About')}</NavigationMenuLink>
  </NavigationMenuItem>
</NavigationMenu>`,
  },
  'number-field': {
    controls: [rough, { name: 'step', options: [1, 5, 10], initial: 1 }, flag('disabled')],
    render: (v, t) => (
      <ui.NumberField
        aria-label={t('Quantity')}
        decrementLabel={t('Decrease')}
        incrementLabel={t('Increase')}
        defaultValue={10}
        min={0}
        max={100}
        {...v}
      />
    ),
    code: (p, t) => `<NumberField
  aria-label="${t('Quantity')}"
  decrementLabel="${t('Decrease')}"
  incrementLabel="${t('Increase')}"
  defaultValue={10}
  min={0}
  max={100}${p}
/>`,
  },
  'otp-field': {
    controls: [{ name: 'length', options: [4, 6], initial: 6 }, rough, flag('disabled')],
    render: (v, t) => (
      <ui.Field>
        <ui.FieldLabel>{t('Verification code')}</ui.FieldLabel>
        <ui.OTPField length={v.length} rough={v.rough} disabled={v.disabled} />
      </ui.Field>
    ),
    code: (_, t, only) => `<Field>
  <FieldLabel>${t('Verification code')}</FieldLabel>
  <OTPField${only('length') || ' length={6}'}${only('rough', 'disabled')} />
</Field>`,
  },
  stepper: {
    controls: [
      { name: 'value', options: [0, 1, 2, 3, 4], initial: 2 },
      pick('orientation', 'horizontal', 'vertical'),
      rough,
    ],
    render: (v, t) => (
      <ui.Stepper
        {...v}
        value={v.value}
        aria-label={t('Checkout')}
        steps={['Cart', 'Address', 'Payment', 'Done'].map((step) => ({ title: t(step) }))}
        doneLabel={t('done')}
      />
    ),
    code: (_, t, only) => `<Stepper
  aria-label="${t('Checkout')}"
  steps={[${['Cart', 'Address', 'Payment', 'Done'].map((step) => `{ title: '${t(step)}' }`).join(', ')}]}
 ${only('value') || ' value={2}'}${only('orientation', 'rough')}
/>`,
  },
  pagination: {
    controls: [rough, flag('disabled')],
    render: (v, t) => <Pages {...v} t={t} />,
    code: (p, t) => `<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="?page=1" aria-label="${t('Previous page')}"${p} />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="?page=1"${p}>1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="?page=2" isActive${p}>2</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="?page=3"${p}>3</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="?page=3" aria-label="${t('Next page')}"${p} />
    </PaginationItem>
  </PaginationContent>
</Pagination>`,
  },
  popover: {
    controls: [side('bottom'), align, rough],
    render: (v, t) => (
      <ui.Popover>
        <ui.PopoverTrigger render={<ui.Button />}>{t('Notifications')}</ui.PopoverTrigger>
        <ui.PopoverContent {...v}>
          <ui.PopoverTitle>{t('Notifications')}</ui.PopoverTitle>
          <ui.PopoverDescription>{t('Nothing new')}</ui.PopoverDescription>
        </ui.PopoverContent>
      </ui.Popover>
    ),
    code: (p, t) => `<Popover>
  <PopoverTrigger render={<Button />}>${t('Notifications')}</PopoverTrigger>
  <PopoverContent${p}>
    <PopoverTitle>${t('Notifications')}</PopoverTitle>
    <PopoverDescription>${t('Nothing new')}</PopoverDescription>
  </PopoverContent>
</Popover>`,
  },
  select: {
    controls: [rough, flag('disabled')],
    render: (v, t) =>
      narrow(
        <ui.Select disabled={v.disabled}>
          <ui.SelectTrigger
            placeholder={t('Pick a fruit')}
            aria-label={t('Fruit')}
            rough={v.rough}
          />
          <ui.SelectContent rough={v.rough}>
            {FRUITS.map((fruit) => (
              <ui.SelectItem key={fruit} value={t(fruit)}>
                {t(fruit)}
              </ui.SelectItem>
            ))}
          </ui.SelectContent>
        </ui.Select>,
      ),
    code: (_, t, only) => `<Select${only('disabled')}>
  <SelectTrigger placeholder="${t('Pick a fruit')}" aria-label="${t('Fruit')}"${only('rough')} />
  <SelectContent${only('rough')}>
${FRUITS.map((fruit) => `    <SelectItem value="${t(fruit)}">${t(fruit)}</SelectItem>`).join('\n')}
  </SelectContent>
</Select>`,
  },
  table: {
    controls: [rough],
    render: (v, t) =>
      narrow(
        <ui.Table {...v}>
          <ui.TableHeader>
            <ui.TableRow>
              <ui.TableHead>{t('Stall')}</ui.TableHead>
              <ui.TableHead>{t('Sells')}</ui.TableHead>
            </ui.TableRow>
          </ui.TableHeader>
          <ui.TableBody>
            <ui.TableRow>
              <ui.TableCell>A1</ui.TableCell>
              <ui.TableCell>{t('Postcards')}</ui.TableCell>
            </ui.TableRow>
            <ui.TableRow>
              <ui.TableCell>A2</ui.TableCell>
              <ui.TableCell>{t('Used books')}</ui.TableCell>
            </ui.TableRow>
          </ui.TableBody>
        </ui.Table>,
      ),
    code: (p, t) => `<Table${p}>
  <TableHeader>
    <TableRow>
      <TableHead>${t('Stall')}</TableHead>
      <TableHead>${t('Sells')}</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>A1</TableCell>
      <TableCell>${t('Postcards')}</TableCell>
    </TableRow>
    <TableRow>
      <TableCell>A2</TableCell>
      <TableCell>${t('Used books')}</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
  },
  toast: {
    controls: [
      pick(
        'position',
        'top-center',
        'top-left',
        'top-right',
        'bottom-left',
        'bottom-center',
        'bottom-right',
      ),
      rough,
      flag('closeButton'),
    ],
    render: (v, t) => (
      <ui.ToastProvider>
        <ShowToast t={t} />
        <ui.Toaster closeLabel={t('Close')} {...v} />
      </ui.ToastProvider>
    ),
    code: (p, t) => `function Show() {
  const toast = useToast();
  return (
    <Button onClick={() => toast.add({ title: '${t('Saved')}', description: '${t('Swipe to close')}' })}>
      ${t('Show toast')}
    </Button>
  );
}

<ToastProvider>
  <Show />
  <Toaster closeLabel="${t('Close')}"${p} />
</ToastProvider>`,
  },
  toggle: {
    controls: [pick('size', 'default', 'sm', 'lg'), rough, flag('disabled')],
    render: (v, t) => (
      <div style={{ display: 'flex', gap: 10 }}>
        <ui.Toggle {...v}>{t('Bold')}</ui.Toggle>
        <ui.Toggle defaultPressed {...v}>
          {t('Italic')}
        </ui.Toggle>
      </div>
    ),
    code: (p, t) => `<div style={{ display: 'flex', gap: 10 }}>
  <Toggle${p}>${t('Bold')}</Toggle>
  <Toggle defaultPressed${p}>${t('Italic')}</Toggle>
</div>`,
  },
  tooltip: {
    controls: [side('top'), align, rough],
    render: (v, t) => (
      <ui.Tooltip>
        <ui.TooltipTrigger render={<ui.Button aria-label={t('Save')} />}>
          <SaveIcon />
        </ui.TooltipTrigger>
        <ui.TooltipContent {...v}>{t('Save to the cloud')}</ui.TooltipContent>
      </ui.Tooltip>
    ),
    code: (p, t) => `<Tooltip>
  <TooltipTrigger render={<Button aria-label="${t('Save')}" />}>
    <SaveIcon />
  </TooltipTrigger>
  <TooltipContent${p}>${t('Save to the cloud')}</TooltipContent>
</Tooltip>`,
  },
};

// not the component's own defaults, so the snippet has to say them
const ALWAYS = ['value', 'showValue'];

function snippet({ code, controls }: Demo, values: Record<string, Value>, t: Say) {
  const only = (...names: string[]) =>
    controls
      .filter(({ name }) => names.includes(name))
      .filter(({ name, initial }) => ALWAYS.includes(name) || values[name] !== initial)
      .map(({ name }) => {
        const value = values[name];
        if (value === true) return ` ${name}`;
        return typeof value === 'string' ? ` ${name}="${value}"` : ` ${name}={${value}}`;
      })
      .join('');
  const usage = code(only(...controls.map(({ name }) => name)), t, only);
  const names = [
    ...new Set([...usage.matchAll(/<([A-Z]\w*)/g)].map((m) => m[1])),
    ...(usage.includes('useToast(') ? ['useToast'] : []),
  ]
    .filter((name) => !usage.includes(`function ${name}(`))
    .sort();
  const from = (list: string[], pkg: string) =>
    list.length ? `import { ${list.join(', ')} } from '${pkg}';\n` : '';
  const isIcon = (name: string) => name.endsWith('Icon');
  const isChart = (name: string) => name.endsWith('Chart');
  return `${from(names.filter(isChart), '@jiumaru-ui/chart')}${from(names.filter(isIcon), '@jiumaru-ui/icons')}${from(
    names.filter((name) => !isIcon(name) && !isChart(name)),
    '@jiumaru-ui/react',
  )}\n${usage}`;
}

export function Playground({
  slug,
  lang,
  copy,
  copied,
}: {
  slug: string;
  lang: Lang;
  copy: string;
  copied: string;
}) {
  const demo = DEMOS[slug];
  const t = say(lang);
  const [values, setValues] = useState<Record<string, Value>>(() =>
    Object.fromEntries(demo.controls.map((c) => [c.name, c.initial])),
  );
  const set = (name: string, value: Value) => setValues((old) => ({ ...old, [name]: value }));
  return (
    <div className="playground">
      <div className="preview-box" lang={lang}>
        {demo.render(values, t)}
      </div>
      <div className="playground__controls">
        {demo.controls.map(({ name, options }) => (
          <div key={name} className="playground__control">
            <code title={PROP_TEXT[name][lang]}>{name}</code>
            {typeof options[0] === 'boolean' ? (
              <ui.Switch
                aria-label={name}
                checked={values[name] as boolean}
                onCheckedChange={(on) => set(name, on)}
              />
            ) : (
              <ui.ToggleGroup
                aria-label={name}
                value={[String(values[name])]}
                // pressing the active one again must not leave the prop empty
                onValueChange={([next]) =>
                  next !== undefined &&
                  set(
                    name,
                    options.find((o) => String(o) === next)!,
                  )
                }
              >
                {options.map((option) => (
                  <ui.Toggle key={String(option)} value={String(option)} size="sm">
                    {String(option)}
                  </ui.Toggle>
                ))}
              </ui.ToggleGroup>
            )}
          </div>
        ))}
      </div>
      <CodeBlock code={snippet(demo, values, t)} copy={copy} copied={copied} />
    </div>
  );
}
