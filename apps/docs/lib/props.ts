import type {
  AreaChartProps,
  BarChartProps,
  DonutChartProps,
  LineChartProps,
  PieChartProps,
  RadialChartProps,
  ScatterChartProps,
  SparklineProps,
  HistogramProps,
  ParetoChartProps,
  HeatmapProps,
} from '@jiumaru-ui/chart';
import type * as ui from '@jiumaru-ui/react';
import type { ComponentProps } from 'react';
import type { Lang } from './i18n';

type Prop = {
  part: string;
  name: string;
  type: string;
  fallback?: string;
  /** Where this part means something else by the name than `PROP_TEXT` says. */
  text?: Record<Lang, string>;
};

const d = (zh: string, en: string, ja: string, ko: string): Record<Lang, string> => ({
  'zh-Hant': zh,
  en,
  ja,
  ko,
});

// Typed against the real components, so `vp check` fails when a listed prop disappears.
const of =
  <Props>(part: string) =>
  (
    name: keyof Props & string,
    type: string,
    fallback?: string,
    text?: Record<Lang, string>,
  ): Prop => ({
    part,
    name,
    type,
    fallback,
    text,
  });
type P<C extends keyof typeof ui> = ComponentProps<
  Extract<(typeof ui)[C], React.JSXElementConstructor<any>>
>;

const button = of<P<'Button'>>('Button');
const calendar = of<P<'Calendar'>>('Calendar');
const datePicker = of<P<'DatePicker'>>('DatePicker');
const dataTable = of<P<'DataTable'>>('DataTable');
const carousel = of<P<'Carousel'>>('Carousel');
const carouselDots = of<P<'CarouselDots'>>('CarouselDots');
const carouselContent = of<P<'CarouselContent'>>('CarouselContent');
const carouselPrevious = of<P<'CarouselPrevious'>>('CarouselPrevious');
const carouselNext = of<P<'CarouselNext'>>('CarouselNext');
const carouselState = of<ReturnType<typeof ui.useCarousel>>('useCarousel()');
const command = of<P<'Command'>>('Command');
const commandDialog = of<P<'CommandDialog'>>('CommandDialog');
const sidebar = of<P<'Sidebar'>>('Sidebar');
const sidebarProvider = of<P<'SidebarProvider'>>('SidebarProvider');
const sidebarTrigger = of<P<'SidebarTrigger'>>('SidebarTrigger');
const sidebarItem = of<P<'SidebarItem'>>('SidebarItem');
const barChart = of<BarChartProps<any>>('BarChart');
const lineChart = of<LineChartProps<any>>('LineChart');
const areaChart = of<AreaChartProps<any>>('AreaChart');
const scatterChart = of<ScatterChartProps<any>>('ScatterChart');
const pieChart = of<PieChartProps<any>>('PieChart');
const donutChart = of<DonutChartProps<any>>('DonutChart');
const radialChart = of<RadialChartProps>('RadialChart');
const sparkline = of<SparklineProps>('Sparkline');
const histogram = of<HistogramProps>('Histogram');
const paretoChart = of<ParetoChartProps<any>>('ParetoChart');
const heatmap = of<HeatmapProps<any>>('Heatmap');
const chartLocale = d(
  '數字用哪種語言寫',
  'Language the numbers are written in',
  '数字を書く言語',
  '숫자를 쓰는 언어',
);
const panelGroup = of<P<'ResizablePanelGroup'>>('ResizablePanelGroup');
const panel = of<P<'ResizablePanel'>>('ResizablePanel');
const handle = of<P<'ResizableHandle'>>('ResizableHandle');
const toTop = of<P<'BackToTop'>>('BackToTop');
const badge = of<P<'Badge'>>('Badge');
const input = of<P<'Input'>>('Input');
const textarea = of<P<'Textarea'>>('Textarea');
const field = of<P<'Field'>>('Field');
const fieldError = of<P<'FieldError'>>('FieldError');
const select = of<P<'Select'>>('Select');
const selectTrigger = of<P<'SelectTrigger'>>('SelectTrigger');
const combobox = of<P<'Combobox'>>('Combobox');
const comboboxInput = of<P<'ComboboxInput'>>('ComboboxInput');
const comboboxContent = of<P<'ComboboxContent'>>('ComboboxContent');
const checkbox = of<P<'Checkbox'>>('Checkbox');
const radioGroup = of<P<'RadioGroup'>>('RadioGroup');
const radio = of<P<'Radio'>>('Radio');
const toggleSwitch = of<P<'Switch'>>('Switch');
const slider = of<P<'Slider'>>('Slider');
const toggle = of<P<'Toggle'>>('Toggle');
const toggleGroup = of<P<'ToggleGroup'>>('ToggleGroup');
const card = of<P<'Card'>>('Card');
const note = of<P<'StickyNote'>>('StickyNote');
const tape = of<P<'Tape'>>('Tape');
const avatar = of<P<'Avatar'>>('Avatar');
const separator = of<P<'Separator'>>('Separator');
const skeleton = of<P<'Skeleton'>>('Skeleton');
const progress = of<P<'Progress'>>('Progress');
const table = of<P<'Table'>>('Table');
const tabs = of<P<'Tabs'>>('Tabs');
const accordion = of<P<'Accordion'>>('Accordion');
const breadcrumbLink = of<P<'BreadcrumbLink'>>('BreadcrumbLink');
const pageLink = of<P<'PaginationLink'>>('PaginationLink');
const dialog = of<P<'Dialog'>>('Dialog');
const dialogContent = of<P<'DialogContent'>>('DialogContent');
const alertContent = of<P<'AlertDialogContent'>>('AlertDialogContent');
const sheetContent = of<P<'SheetContent'>>('SheetContent');
const drawer = of<P<'Drawer'>>('Drawer');
const drawerContent = of<P<'DrawerContent'>>('DrawerContent');
const popoverContent = of<P<'PopoverContent'>>('PopoverContent');
const hoverTrigger = of<P<'HoverCardTrigger'>>('HoverCardTrigger');
const hoverContent = of<P<'HoverCardContent'>>('HoverCardContent');
const tooltipContent = of<P<'TooltipContent'>>('TooltipContent');
const tooltipTrigger = of<P<'TooltipTrigger'>>('TooltipTrigger');
const menuContent = of<P<'DropdownMenuContent'>>('DropdownMenuContent');
const menuItem = of<P<'DropdownMenuItem'>>('DropdownMenuItem');
const toaster = of<P<'Toaster'>>('Toaster');

const pCheckboxGroup = of<P<'CheckboxGroup'>>('CheckboxGroup');
const pNumberField = of<P<'NumberField'>>('NumberField');
const pOTPField = of<P<'OTPField'>>('OTPField');
const pAutocomplete = of<P<'Autocomplete'>>('Autocomplete');
const pAutocompleteContent = of<P<'AutocompleteContent'>>('AutocompleteContent');
const pAlert = of<P<'Alert'>>('Alert');
const pInputGroup = of<P<'InputGroup'>>('InputGroup');
const pCollapsible = of<P<'Collapsible'>>('Collapsible');
const pMeter = of<P<'Meter'>>('Meter');
const pStepper = of<P<'Stepper'>>('Stepper');
const pSpinner = of<P<'Spinner'>>('Spinner');
const pKbd = of<P<'Kbd'>>('Kbd');
const pEmpty = of<P<'Empty'>>('Empty');
const pNavigationMenu = of<P<'NavigationMenu'>>('NavigationMenu');
const pMenubar = of<P<'Menubar'>>('Menubar');
const pToolbar = of<P<'Toolbar'>>('Toolbar');

const ROUGH = '1 | 2 | 3';
const SIDE = "'top' | 'right' | 'bottom' | 'left'";
const ALIGN = "'start' | 'center' | 'end'";
const SIZE = "'sm' | 'default' | 'lg'";
const VALUE = 'string';

export const PROPS: Record<string, Prop[]> = {
  'checkbox-group': [
    pCheckboxGroup('value', 'string[]'),
    pCheckboxGroup('defaultValue', 'string[]'),
    pCheckboxGroup('onValueChange', '(value) => void'),
  ],
  'number-field': [
    pNumberField('value', 'number | null'),
    pNumberField('defaultValue', 'number'),
    pNumberField('min', 'number'),
    pNumberField('max', 'number'),
    pNumberField('step', 'number', '1'),
    pNumberField('rough', '1 | 2 | 3'),
  ],
  'otp-field': [
    pOTPField('length', 'number'),
    pOTPField('value', 'string'),
    pOTPField('onValueChange', '(value) => void'),
    pOTPField('rough', '1 | 2 | 3'),
  ],
  autocomplete: [
    pAutocomplete('items', 'Item[]'),
    pAutocomplete('value', 'string'),
    pAutocomplete('onValueChange', '(value) => void'),
    pAutocompleteContent('emptyText', 'string', "'No suggestions'"),
  ],
  'button-group': [],
  'input-group': [pInputGroup('rough', '1 | 2 | 3')],
  alert: [
    pAlert('type', "'info' | 'success' | 'warning' | 'error'", "'info'"),
    pAlert('rich', 'boolean', 'false'),
    pAlert('rough', '1 | 2 | 3'),
  ],
  collapsible: [
    pCollapsible('open', 'boolean'),
    pCollapsible('defaultOpen', 'boolean', 'false'),
    pCollapsible('onOpenChange', '(open) => void'),
    pCollapsible('rough', '1 | 2 | 3'),
  ],
  meter: [
    pMeter('value', 'number'),
    pMeter('label', 'ReactNode'),
    pMeter('showValue', 'boolean', 'false'),
    pMeter('min', 'number', '0'),
    pMeter('max', 'number', '100'),
    pMeter('rough', '1 | 2 | 3'),
  ],
  spinner: [pSpinner('label', 'string', "'Loading'")],
  kbd: [pKbd('rough', '1 | 2 | 3')],
  empty: [
    pEmpty('icon', 'ReactNode'),
    pEmpty('title', 'ReactNode'),
    pEmpty('description', 'ReactNode'),
  ],
  'navigation-menu': [
    pNavigationMenu('value', 'any'),
    pNavigationMenu('onValueChange', '(value) => void'),
    pNavigationMenu('align', ALIGN, "'center'"),
    pNavigationMenu('rough', '1 | 2 | 3'),
  ],
  menubar: [
    pMenubar('orientation', "'horizontal' | 'vertical'", "'horizontal'"),
    pMenubar('loopFocus', 'boolean', 'true'),
    pMenubar('disabled', 'boolean', 'false'),
  ],
  toolbar: [
    pToolbar('orientation', "'horizontal' | 'vertical'", "'horizontal'"),
    pToolbar('loopFocus', 'boolean', 'true'),
    pToolbar('disabled', 'boolean', 'false'),
  ],
  'scroll-area': [],
  button: [
    button(
      'variant',
      "'primary' | 'secondary' | 'outline' | 'destructive' | 'ghost' | 'link'",
      "'outline'",
    ),
    button('size', SIZE, "'default'"),
    button('rough', ROUGH),
    button('loading', 'boolean', 'false'),
    button('disabled', 'boolean', 'false'),
  ],
  field: [
    field('name', 'string'),
    field('orientation', "'vertical' | 'horizontal'", "'vertical'"),
    field('disabled', 'boolean', 'false'),
    field('invalid', 'boolean'),
    fieldError('match', 'boolean | keyof ValidityState'),
  ],
  input: [
    input('value', VALUE),
    input('defaultValue', VALUE),
    input('onValueChange', '(value) => void'),
    input('rough', ROUGH),
    input('disabled', 'boolean', 'false'),
  ],
  textarea: [
    textarea('rows', 'number'),
    textarea('rough', ROUGH),
    textarea('disabled', 'boolean', 'false'),
  ],
  select: [
    select('value', VALUE),
    select('defaultValue', VALUE),
    select('onValueChange', '(value) => void'),
    select('disabled', 'boolean', 'false'),
    selectTrigger('placeholder', 'string'),
    selectTrigger('rough', ROUGH),
  ],
  combobox: [
    combobox('items', 'Item[]'),
    combobox('value', 'Item'),
    combobox('defaultValue', 'Item'),
    combobox('onValueChange', '(value) => void'),
    comboboxInput('placeholder', 'string'),
    comboboxInput('showTrigger', 'boolean', 'true'),
    comboboxInput('triggerLabel', 'string', "'Open'"),
    comboboxContent('emptyText', 'string', "'No results'"),
    comboboxContent('rough', ROUGH),
  ],
  checkbox: [
    checkbox('checked', 'boolean'),
    checkbox('defaultChecked', 'boolean', 'false'),
    checkbox('onCheckedChange', '(checked) => void'),
    checkbox('indeterminate', 'boolean', 'false'),
    checkbox('rough', ROUGH),
  ],
  radio: [
    radioGroup('value', VALUE),
    radioGroup('defaultValue', VALUE),
    radioGroup('onValueChange', '(value) => void'),
    radioGroup('rough', ROUGH),
    radio('value', VALUE),
    radio('disabled', 'boolean', 'false'),
  ],
  switch: [
    toggleSwitch('checked', 'boolean'),
    toggleSwitch('defaultChecked', 'boolean', 'false'),
    toggleSwitch('onCheckedChange', '(checked) => void'),
    toggleSwitch('rough', ROUGH),
  ],
  slider: [
    slider('value', 'number | number[]'),
    slider('defaultValue', 'number | number[]'),
    slider('onValueChange', '(value) => void'),
    slider('min', 'number', '0'),
    slider('max', 'number', '100'),
    slider('step', 'number', '1'),
    slider('thumbLabels', 'string[]'),
    slider('rough', ROUGH),
  ],
  toggle: [
    toggle('pressed', 'boolean'),
    toggle('defaultPressed', 'boolean', 'false'),
    toggle('size', SIZE, "'default'"),
    toggle('rough', ROUGH),
    toggleGroup('value', 'string[]'),
    toggleGroup('multiple', 'boolean', 'false'),
  ],
  card: [card('rough', ROUGH)],
  'sticky-note': [note('rough', ROUGH)],
  tape: [
    tape('variant', ROUGH, '1'),
    tape(
      'position',
      "'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top'",
      "'top-left'",
    ),
  ],
  badge: [
    badge('variant', "'primary' | 'secondary' | 'outline' | 'destructive'", "'primary'"),
    badge('rough', ROUGH),
  ],
  avatar: [
    avatar('alt', 'string'),
    avatar('src', 'string'),
    avatar('variant', "'circle' | 'sticker'", "'circle'"),
    avatar('rough', ROUGH),
  ],
  separator: [
    separator('variant', "'solid' | 'dashed' | 'dotted'", "'solid'"),
    separator('orientation', "'horizontal' | 'vertical'", "'horizontal'"),
  ],
  skeleton: [skeleton('shape', "'line' | 'circle'", "'line'")],
  progress: [
    progress('value', 'number'),
    progress('max', 'number', '100'),
    progress('rough', ROUGH),
  ],
  table: [table('rough', ROUGH)],
  tabs: [
    tabs('value', VALUE),
    tabs('defaultValue', VALUE),
    tabs('onValueChange', '(value) => void'),
    tabs('orientation', "'horizontal' | 'vertical'", "'horizontal'"),
    tabs('rough', ROUGH),
  ],
  accordion: [
    accordion('value', 'string[]'),
    accordion('defaultValue', 'string[]'),
    accordion('multiple', 'boolean', 'false'),
    accordion('rough', ROUGH),
  ],
  breadcrumb: [breadcrumbLink('href', 'string'), breadcrumbLink('render', 'ReactElement')],
  stepper: [
    pStepper('steps', '{ title: ReactNode; description?: ReactNode }[]'),
    pStepper('value', 'number'),
    pStepper('onValueChange', '(value: number) => void'),
    pStepper('orientation', "'horizontal' | 'vertical'", "'horizontal'"),
    pStepper('doneLabel', 'string', "'done'"),
    pStepper('rough', ROUGH),
  ],
  pagination: [
    pageLink('href', 'string'),
    pageLink('isActive', 'boolean', 'false'),
    pageLink('disabled', 'boolean', 'false'),
    pageLink('rough', ROUGH),
  ],
  dialog: [
    dialog('open', 'boolean'),
    dialog('onOpenChange', '(open) => void'),
    dialogContent('showClose', 'boolean', 'true'),
    dialogContent('closeLabel', 'string', "'Close'"),
    dialogContent('rough', ROUGH),
  ],
  'alert-dialog': [alertContent('rough', ROUGH)],
  sheet: [
    sheetContent('side', "'left' | 'right'", "'right'"),
    sheetContent('showClose', 'boolean', 'true'),
    sheetContent('closeLabel', 'string', "'Close'"),
    sheetContent('rough', ROUGH),
  ],
  drawer: [
    drawer('swipeDirection', "'down' | 'up' | 'left' | 'right'", "'down'"),
    drawerContent('showHandle', 'boolean', 'true'),
    drawerContent('showClose', 'boolean', 'true'),
    drawerContent('closeLabel', 'string', "'Close'"),
    drawerContent('rough', ROUGH),
  ],
  popover: [
    popoverContent('side', SIDE, "'bottom'"),
    popoverContent('align', ALIGN, "'center'"),
    popoverContent('sideOffset', 'number', '16'),
    popoverContent('rough', ROUGH),
  ],
  'hover-card': [
    hoverTrigger('delay', 'number', '200'),
    hoverContent('side', SIDE, "'bottom'"),
    hoverContent('align', ALIGN, "'center'"),
    hoverContent('sideOffset', 'number', '8'),
    hoverContent('rough', ROUGH),
  ],
  tooltip: [
    tooltipTrigger('delay', 'number', '0'),
    tooltipContent('side', SIDE, "'top'"),
    tooltipContent('align', ALIGN, "'center'"),
    tooltipContent('sideOffset', 'number'),
    tooltipContent('rough', ROUGH),
  ],
  'dropdown-menu': [
    menuContent('side', SIDE, "'bottom'"),
    menuContent('align', ALIGN, "'center'"),
    menuContent('rough', ROUGH),
    menuItem('variant', "'default' | 'destructive'", "'default'"),
    menuItem('disabled', 'boolean', 'false'),
  ],
  'context-menu': [
    menuContent('rough', ROUGH),
    menuItem('variant', "'default' | 'destructive'", "'default'"),
  ],
  toast: [
    toaster(
      'position',
      "'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'",
      "'top-center'",
    ),
    toaster('expand', 'boolean', 'false'),
    toaster('closeButton', 'boolean', 'false'),
    toaster('closeLabel', 'string', "'Close'"),
    toaster('rough', ROUGH),
  ],
  calendar: [
    calendar('mode', "'single' | 'multiple' | 'range'"),
    calendar('locale', 'string', "'en-US'"),
    calendar('numberOfMonths', 'number', '1'),
    calendar('captionLayout', "'dropdown' | 'label'", "'dropdown'"),
    calendar('renderDay', '(date) => ReactNode'),
    calendar('hideNavigation', 'boolean', 'false'),
    calendar('fixedWeeks', 'boolean', 'true'),
    calendar('startMonth', 'Date'),
    calendar('endMonth', 'Date'),
    calendar('rough', '1 | 2 | 3'),
    calendar('previousLabel', 'string', "'Previous month'"),
    calendar('nextLabel', 'string', "'Next month'"),
  ],
  'date-picker': [
    datePicker('value', 'Date | null'),
    datePicker('defaultValue', 'Date | null'),
    datePicker('onValueChange', '(date) => void'),
    datePicker('placeholder', 'string', "'Pick a date'"),
    datePicker('locale', 'string', "'en-US'"),
    datePicker('captionLayout', "'dropdown' | 'label'", "'dropdown'"),
    datePicker('disabledDays', 'Date | { before } | { after } | …'),
    datePicker('previousLabel', 'string', "'Previous month'"),
    datePicker('nextLabel', 'string', "'Next month'"),
    datePicker('align', ALIGN, "'center'"),
    datePicker('rough', ROUGH),
  ],
  'data-table': [
    dataTable('columns', 'DataTableColumn[]'),
    dataTable('data', 'Row[]'),
    dataTable('rowKey', '(row) => string'),
    dataTable('searchable', 'boolean', 'false'),
    dataTable('selectable', 'boolean', 'false'),
    dataTable('selected', 'string[]'),
    dataTable('onSelectedChange', '(selected) => void'),
    dataTable('pageSize', 'number'),
    dataTable('labels', 'Partial<DataTableLabels>'),
    dataTable('rough', ROUGH),
  ],
  carousel: [
    carousel(
      'aria-label',
      'string',
      undefined,
      d(
        '這組輪播叫什麼 給螢幕閱讀器',
        'Names the carousel, for screen readers',
        'カルーセルの名前（読み上げ用）',
        '캐러셀의 이름(스크린 리더용)',
      ),
    ),
    carousel('onIndexChange', '(index) => void'),
    carousel(
      'opts',
      'CarouselOptions',
      undefined,
      d(
        'Embla 的設定 例如 `{ loop: true }` 繞回第一張 張數不夠時會自動不繞',
        'Embla options, such as `{ loop: true }`; too few slides and it does not loop',
        'Embla の設定　例：`{ loop: true }`　枚数が足りないとループしない',
        'Embla 옵션. 예: `{ loop: true }`. 장수가 부족하면 반복하지 않습니다',
      ),
    ),
    carousel(
      'plugins',
      'CarouselPlugins',
      undefined,
      d(
        'Embla 的外掛 例如自動播放 `embla-carousel-autoplay`',
        'Embla plugins, such as `embla-carousel-autoplay`',
        'Embla のプラグイン　例：`embla-carousel-autoplay`',
        'Embla 플러그인. 예: `embla-carousel-autoplay`',
      ),
    ),
    carouselContent(
      'style',
      'CSSProperties',
      undefined,
      d(
        '`--sk-carousel-size` 決定一張多寬（`50%` 一次兩張 手機仍是一張） `--sk-carousel-gap` 是間距 預設 16px',
        '`--sk-carousel-size` sets the slide width (`50%` shows two, phones still show one); `--sk-carousel-gap` sets the gap, 16px by default',
        '`--sk-carousel-size` は1枚の幅（`50%` で2枚、スマホは1枚）、`--sk-carousel-gap` は間隔（初期値 16px）',
        '`--sk-carousel-size`는 한 장의 너비(`50%`면 두 장, 모바일은 한 장), `--sk-carousel-gap`은 간격(16px)',
      ),
    ),
    carouselPrevious(
      'aria-label',
      'string',
      "'Previous slide'",
      d(
        '「上一張」按鈕的名稱 到第一張時停用 開 `loop` 就不會',
        'Names the button. Disabled on the first slide unless it loops',
        '「前へ」ボタンの名前　ループしない場合は最初の1枚で無効',
        '이전 버튼의 이름. loop가 아니면 첫 장에서 비활성화됩니다',
      ),
    ),
    carouselNext(
      'aria-label',
      'string',
      "'Next slide'",
      d(
        '「下一張」按鈕的名稱 到最後一張時停用 開 `loop` 就不會',
        'Names the button. Disabled on the last slide unless it loops',
        '「次へ」ボタンの名前　最後の1枚では無効になる',
        '다음 버튼의 이름. loop가 아니면 마지막 장에서 비활성화됩니다',
      ),
    ),
    carouselDots(
      'label',
      'string',
      "'Slide'",
      d(
        '每個圓點名稱的開頭 後面接第幾張 給螢幕閱讀器 手機寬度下只要有圓點 箭頭就會收起來',
        'Prefix for each dot’s name, followed by the slide number. With dots, the arrows are hidden on phones',
        '各ドットの名前の先頭（後ろに番号）　ドットがあるとスマホ幅では矢印を隠す',
        '각 점 이름의 앞부분(뒤에 번호). 점이 있으면 모바일 너비에서 화살표를 숨깁니다',
      ),
    ),
    carouselState(
      'index',
      'number',
      undefined,
      d(
        '目前在第幾張 從 0 算',
        'The slide showing, from 0',
        '表示中の番号（0から）',
        '지금 보이는 순번(0부터)',
      ),
    ),
    carouselState(
      'go',
      '(index) => void',
      undefined,
      d(
        '跳到某一張 自己做縮圖列或自動播放時用',
        'Moves to a slide, for thumbnails or autoplay of your own',
        '指定のスライドへ移動　サムネイルや自動再生を自作するときに',
        '지정한 슬라이드로 이동. 섬네일이나 자동 재생을 직접 만들 때 사용',
      ),
    ),
  ],
  command: [
    command('groups', '{ label, items }[]'),
    command('onSelect', '(item) => void'),
    command('onQueryChange', '(query) => void'),
    command('placeholder', 'string', "'Search for a command'"),
    command('emptyText', 'string', "'No results'"),
    command('rough', ROUGH),
    commandDialog('open', 'boolean'),
    commandDialog('onOpenChange', '(open) => void'),
    commandDialog('label', 'string', "'Commands'"),
  ],
  sidebar: [
    sidebarProvider('open', 'boolean'),
    sidebarProvider('defaultOpen', 'boolean', 'true'),
    sidebarProvider('onOpenChange', '(open) => void'),
    sidebar('collapsed', "'icons' | 'none'", "'icons'"),
    sidebar('header', 'ReactNode'),
    sidebar('footer', 'ReactNode'),
    sidebar('label', 'string', "'Sidebar'"),
    sidebar('closeLabel', 'string', "'Close'"),
    sidebarTrigger('spare', 'boolean', 'false'),
    sidebarItem('icon', 'ReactNode'),
    sidebarItem('isActive', 'boolean', 'false'),
  ],
  'back-to-top': [
    toTop(
      'after',
      'number',
      undefined,
      d(
        '往下滑多少 px 才出現 預設是一個畫面的高度',
        'How many pixels down it appears; one screen by default',
        '何pxスクロールしたら現れるか（初期値は1画面分）',
        '몇 px 내리면 나타날지(기본은 한 화면 높이)',
      ),
    ),
    toTop(
      'target',
      'RefObject<HTMLElement>',
      undefined,
      d(
        '捲動的不是整頁時 放捲動的那一塊',
        'What scrolls, when that is not the page',
        'ページ全体でない場合に、スクロールする要素',
        '페이지 전체가 아닐 때 스크롤되는 요소',
      ),
    ),
    toTop('label', 'string', "'Back to top'"),
    toTop('rough', '1 | 2 | 3'),
  ],
  resizable: [
    panelGroup('orientation', "'horizontal' | 'vertical'", "'horizontal'"),
    panel('defaultSize', 'string | number'),
    panel('minSize', 'string | number'),
    panel('maxSize', 'string | number'),
    panel('collapsible', 'boolean', 'false'),
    handle('withHandle', 'boolean', 'true'),
    handle('disabled', 'boolean', 'false'),
  ],
  'bar-chart': [
    barChart('data', 'Row[]'),
    barChart('x', 'keyof Row'),
    barChart(
      'series',
      '{ key, label, color?, look? }[]',
      undefined,
      d(
        '每一組資料 look 可以是 plain、solid、dots、grid',
        'The sets of data. `look` is plain, solid, dots or grid',
        'データの組　look は plain、solid、dots、grid',
        '데이터 묶음. look은 plain, solid, dots, grid',
      ),
    ),
    barChart(
      'lines',
      '{ key, label, color? }[]',
      undefined,
      d(
        '疊在長條上的折線 用同一個刻度 堆疊和橫的長條不能用',
        'Lines over the bars, on the same scale. Not for stacked or horizontal bars',
        '棒に重ねる折れ線　目盛りは同じ　積み上げと横向きでは使えません',
        '막대 위에 겹치는 선. 같은 눈금을 씁니다. 누적과 가로 막대에서는 쓸 수 없습니다',
      ),
    ),
    barChart('aria-label', 'string'),
    barChart('target', '{ value, label, color? }'),
    barChart('height', 'number', '240'),
    barChart('format', 'Intl.NumberFormatOptions'),
    barChart('locale', 'Intl.LocalesArgument', "'en-US'", chartLocale),
    barChart('barWidth', 'number', '40'),
    barChart(
      'values',
      'boolean',
      'false',
      d(
        '把數字寫在長條頂端 堆疊時寫總數',
        'Writes each number at the end of its bar, or the total on a stack',
        '棒の先に数字を書く　積み上げでは合計',
        '막대 끝에 숫자를 씁니다. 누적이면 합계',
      ),
    ),
    barChart(
      'highlight',
      'string',
      undefined,
      d(
        '要強調的那一根的名稱 其他變灰',
        'The name of the place to stress; the others turn grey',
        '目立たせる棒の名前　ほかは灰色',
        '강조할 막대의 이름. 나머지는 회색',
      ),
    ),
    barChart(
      'stacked',
      'boolean',
      'false',
      d(
        '同一個位置的各組往上疊',
        'Puts the series of one place on top of each other',
        '同じ場所の系列を積み上げる',
        '같은 자리의 계열을 쌓습니다',
      ),
    ),
    barChart(
      'horizontal',
      'boolean',
      'false',
      d(
        '長條躺下來 名稱長或類別多時用',
        'Lies the bars down, for long names or many of them',
        '棒を横向きにする　名前が長いときや項目が多いとき',
        '막대를 눕힙니다. 이름이 길거나 항목이 많을 때 씁니다',
      ),
    ),
    barChart('rough', '1 | 2 | 3', '3'),
  ],
  'line-chart': [
    lineChart('data', 'Row[]'),
    lineChart('x', 'keyof Row'),
    lineChart(
      'series',
      '{ key, label, color?, look? }[]',
      undefined,
      d(
        '每一條線 look 可以是 solid、dashed、dotted',
        'The lines. `look` is solid, dashed or dotted',
        '線ごとのデータ　look は solid、dashed、dotted',
        '선마다의 데이터. look은 solid, dashed, dotted',
      ),
    ),
    lineChart('aria-label', 'string'),
    lineChart('target', '{ value, label, color? }'),
    lineChart('height', 'number', '240'),
    lineChart('format', 'Intl.NumberFormatOptions'),
    lineChart('locale', 'Intl.LocalesArgument', "'en-US'", chartLocale),
    lineChart(
      'min',
      'number',
      '0',
      d('左邊從多少開始', 'Where the side starts', '縦軸の始まり', '세로축이 시작하는 값'),
    ),
    lineChart(
      'names',
      "'legend' | 'end'",
      "'legend'",
      d(
        '線的名字放在圖上面 還是每條線的尾巴旁邊',
        'Names above the chart, or beside the end of each line',
        '名前をグラフの上に置くか、線の端の横に置くか',
        '이름을 차트 위에 둘지, 선 끝 옆에 둘지',
      ),
    ),
  ],
  'area-chart': [
    areaChart('data', 'Row[]'),
    areaChart('x', 'keyof Row'),
    areaChart(
      'series',
      '{ key, label, color?, look? }[]',
      undefined,
      d(
        '每一組資料 兩組以上會疊起來 look 可以是 inverse、plain、grid、solid、dots',
        'The sets of data, stacked when there are several. `look` is inverse, plain, grid, solid or dots',
        'データの組　2 つ以上は積み上げ　look は inverse、plain、grid、solid、dots',
        '데이터 묶음. 둘 이상이면 쌓습니다. look은 inverse, plain, grid, solid, dots',
      ),
    ),
    areaChart('aria-label', 'string'),
    areaChart('target', '{ value, label, color? }'),
    areaChart('height', 'number', '240'),
    areaChart('format', 'Intl.NumberFormatOptions'),
    areaChart('locale', 'Intl.LocalesArgument', "'en-US'", chartLocale),
    areaChart(
      'rough',
      '1 | 2 | 3',
      '3',
      d(
        '只有一組時的花紋 空白、點點、格子',
        'The filling of one series alone: none, dots or a grid',
        '1 組だけのときの塗り　なし、ドット、格子',
        '한 묶음일 때의 무늬. 없음, 점, 격자',
      ),
    ),
  ],
  'scatter-chart': [
    scatterChart(
      'data',
      'Row[]',
      undefined,
      d('一列是一個點', 'One row is one point', '1 行が 1 つの点', '한 행이 점 하나'),
    ),
    scatterChart(
      'x',
      'keyof Row',
      undefined,
      d(
        '左右位置用哪個欄位',
        'Which value says how far across a point is',
        '横の位置に使う項目',
        '가로 위치에 쓸 항목',
      ),
    ),
    scatterChart(
      'y',
      'keyof Row',
      undefined,
      d(
        '上下位置用哪個欄位',
        'Which value says how high a point is',
        '縦の位置に使う項目',
        '세로 위치에 쓸 항목',
      ),
    ),
    scatterChart(
      'xLabel',
      'string',
      undefined,
      d(
        '下面那排數字是什麼',
        'What the numbers along the bottom are',
        '下の数字が何か',
        '아래쪽 숫자가 무엇인지',
      ),
    ),
    scatterChart(
      'yLabel',
      'string',
      undefined,
      d(
        '左邊那排數字是什麼',
        'What the numbers at the side are',
        '左の数字が何か',
        '왼쪽 숫자가 무엇인지',
      ),
    ),
    scatterChart('aria-label', 'string'),
    scatterChart(
      'group',
      'keyof Row',
      undefined,
      d(
        '照哪個欄位分組 最多三組',
        'Which value sorts the points into groups, up to three',
        'グループ分けに使う項目　3 つまで',
        '그룹을 나눌 항목. 세 개까지',
      ),
    ),
    scatterChart(
      'colors',
      'string[]',
      undefined,
      d(
        '照順序填每一組的 CSS 顏色',
        'CSS colours for the groups, in order',
        'グループの CSS の色を順番に',
        '그룹의 CSS 색을 순서대로',
      ),
    ),
    scatterChart(
      'name',
      'keyof Row',
      undefined,
      d(
        '點的名稱用哪個欄位 滑到時顯示',
        'Which value names a point, shown when it is pointed at',
        '点の名前に使う項目　ホバーで表示',
        '점 이름에 쓸 항목. 가리키면 표시',
      ),
    ),
    scatterChart('height', 'number', '280'),
    scatterChart('format', 'Intl.NumberFormatOptions'),
    scatterChart('locale', 'Intl.LocalesArgument', "'en-US'", chartLocale),
  ],
  'pie-chart': [
    pieChart(
      'data',
      'Row[]',
      undefined,
      d(
        '一列是一塊 從最上面順時針排',
        'One row is one slice, clockwise from the top',
        '1 行が 1 つ　上から時計回り',
        '한 행이 한 조각. 위에서 시계 방향',
      ),
    ),
    pieChart(
      'name',
      'keyof Row',
      undefined,
      d(
        '每一塊的名稱用哪個欄位',
        'Which value names each slice',
        '名前に使う項目',
        '이름에 쓸 항목',
      ),
    ),
    pieChart(
      'value',
      'keyof Row',
      undefined,
      d(
        '每一塊的大小用哪個欄位',
        'Which value is the size of each slice',
        '大きさに使う項目',
        '크기에 쓸 항목',
      ),
    ),
    pieChart('aria-label', 'string'),
    pieChart(
      'show',
      "'percent' | 'value'",
      "'percent'",
      d(
        '名稱後面寫百分比還是原本的數字',
        'What follows each name: its share or its number',
        '名前の後に割合と数字のどちらを書くか',
        '이름 뒤에 비율과 숫자 중 무엇을 쓸지',
      ),
    ),
    pieChart(
      'inside',
      'boolean',
      'false',
      d(
        '數字寫在裡面 太小塊的留在名稱旁邊',
        'Writes the numbers in the slices; those too small keep theirs beside the name',
        '数字を中に書く　小さすぎるものは名前の横に残る',
        '숫자를 안에 씁니다. 너무 작으면 이름 옆에 남습니다',
      ),
    ),
    pieChart(
      'looks',
      "('solid' | 'dots' | 'plain' | 'inverse' | 'grid')[]",
      undefined,
      d(
        '照順序選花紋',
        'The filling of each slice, in order',
        '順番に塗りを選ぶ',
        '순서대로 무늬를 고릅니다',
      ),
    ),
    pieChart(
      'colors',
      'string[]',
      undefined,
      d('照順序填 CSS 顏色', 'CSS colours, in order', 'CSS の色を順番に', 'CSS 색을 순서대로'),
    ),
    pieChart(
      'size',
      'number',
      '216',
      d('圓的寬度 px', 'Width of the circle in px', '円の幅（px）', '원의 너비(px)'),
    ),
    pieChart('format', 'Intl.NumberFormatOptions'),
    pieChart('locale', 'Intl.LocalesArgument', "'en-US'", chartLocale),
  ],
  'donut-chart': [
    donutChart(
      'data',
      'Row[]',
      undefined,
      d(
        '一列是一塊 從最上面順時針排',
        'One row is one slice, clockwise from the top',
        '1 行が 1 つ　上から時計回り',
        '한 행이 한 조각. 위에서 시계 방향',
      ),
    ),
    donutChart(
      'name',
      'keyof Row',
      undefined,
      d(
        '每一塊的名稱用哪個欄位',
        'Which value names each slice',
        '名前に使う項目',
        '이름에 쓸 항목',
      ),
    ),
    donutChart(
      'value',
      'keyof Row',
      undefined,
      d(
        '每一塊的大小用哪個欄位',
        'Which value is the size of each slice',
        '大きさに使う項目',
        '크기에 쓸 항목',
      ),
    ),
    donutChart('aria-label', 'string'),
    donutChart(
      'children',
      'ReactNode',
      undefined,
      d(
        '中間的字 例如總數',
        'What is written in the hole, such as the total',
        '真ん中の文字　合計など',
        '가운데 글자. 합계 등',
      ),
    ),
    donutChart(
      'show',
      "'percent' | 'value'",
      "'percent'",
      d(
        '名稱後面寫百分比還是原本的數字',
        'What follows each name: its share or its number',
        '名前の後に割合と数字のどちらを書くか',
        '이름 뒤에 비율과 숫자 중 무엇을 쓸지',
      ),
    ),
    donutChart(
      'inside',
      'boolean',
      'false',
      d(
        '數字寫在裡面 太小塊的留在名稱旁邊',
        'Writes the numbers in the slices; those too small keep theirs beside the name',
        '数字を中に書く　小さすぎるものは名前の横に残る',
        '숫자를 안에 씁니다. 너무 작으면 이름 옆에 남습니다',
      ),
    ),
    donutChart(
      'looks',
      "('solid' | 'dots' | 'plain' | 'inverse' | 'grid')[]",
      undefined,
      d(
        '照順序選花紋',
        'The filling of each slice, in order',
        '順番に塗りを選ぶ',
        '순서대로 무늬를 고릅니다',
      ),
    ),
    donutChart(
      'colors',
      'string[]',
      undefined,
      d('照順序填 CSS 顏色', 'CSS colours, in order', 'CSS の色を順番に', 'CSS 색을 순서대로'),
    ),
    donutChart(
      'size',
      'number',
      '216',
      d('圓的寬度 px', 'Width of the circle in px', '円の幅（px）', '원의 너비(px)'),
    ),
    donutChart('format', 'Intl.NumberFormatOptions'),
    donutChart('locale', 'Intl.LocalesArgument', "'en-US'", chartLocale),
  ],
  'radial-chart': [
    radialChart(
      'value',
      'number',
      undefined,
      d('現在到多少', 'How far along it is', '今の数', '지금 값'),
    ),
    radialChart(
      'max',
      'number',
      '100',
      d('全部完成是多少', 'The value when it is done', '終わったときの数', '모두 끝났을 때의 값'),
    ),
    radialChart(
      'label',
      'string',
      undefined,
      d(
        '寫在圓環下面的名稱',
        'What it is about, written under the ring',
        '輪の下に書く名前',
        '고리 아래에 쓰는 이름',
      ),
    ),
    radialChart(
      'children',
      'ReactNode',
      undefined,
      d(
        '中間的字 不填就是百分比',
        'What is written in the ring; the percentage without it',
        '真ん中の文字　書かなければ割合',
        '가운데 글자. 없으면 비율',
      ),
    ),
    radialChart(
      'rough',
      '1 | 2 | 3',
      '3',
      d(
        '花紋 實心、點點、格子',
        'The filling: solid, dots or a grid',
        '塗り　黒、ドット、格子',
        '무늬. 검정, 점, 격자',
      ),
    ),
    radialChart(
      'look',
      "'solid' | 'dots' | 'inverse' | 'grid'",
      undefined,
      d(
        '自己選花紋 會蓋過 rough',
        'A filling of your own choice, instead of the one from `rough`',
        '塗りを自分で選ぶ　rough より優先',
        '무늬를 직접 고릅니다. rough보다 우선합니다',
      ),
    ),
    radialChart(
      'color',
      'string',
      undefined,
      d(
        '任何 CSS 顏色 不填就是黑色',
        'Any CSS colour; the ink without one',
        'CSS の色　書かなければ黒',
        'CSS 색. 없으면 검정',
      ),
    ),
    radialChart(
      'size',
      'number',
      '136',
      d('圓環的寬度 px', 'Width of the ring in px', '輪の幅（px）', '고리의 너비(px)'),
    ),
    radialChart('locale', 'Intl.LocalesArgument', "'en-US'", chartLocale),
  ],
  histogram: [
    histogram(
      'data',
      'number[]',
      undefined,
      d(
        '量到的數字 順序不拘',
        'The measurements, in any order',
        '測定値（順不同）',
        '측정값 (순서 상관없음)',
      ),
    ),
    histogram(
      'label',
      'string',
      undefined,
      d(
        '數量叫什麼 寫在提示框',
        'What the count is called, in the tooltip',
        '件数の呼び方（ツールチップ）',
        '개수의 이름 (툴팁)',
      ),
    ),
    histogram(
      'bins',
      'number',
      undefined,
      d(
        '分成幾段 不填會自己算',
        'How many equal ranges; worked out without it',
        '区間の数\u3000省略すると自動',
        '구간 수. 생략하면 자동',
      ),
    ),
    histogram(
      'aria-label',
      'string',
      undefined,
      d(
        '這張圖在講什麼 給看不到的人',
        'What the chart shows, to someone who cannot see it',
        'グラフが示す内容（見えない人向け）',
        '차트가 보여 주는 내용 (볼 수 없는 사람용)',
      ),
    ),
  ],
  'pareto-chart': [
    paretoChart(
      'data',
      'Row[]',
      undefined,
      d('每個原因一列', 'One row for each cause', '原因ごとに 1 行', '원인마다 한 행'),
    ),
    paretoChart(
      'x',
      'keyof Row',
      undefined,
      d('原因名稱的欄位', 'The value that names the cause', '原因の名前の項目', '원인 이름 항목'),
    ),
    paretoChart(
      'value',
      'keyof Row',
      undefined,
      d('件數的欄位', 'The value to count', '件数の項目', '개수 항목'),
    ),
    paretoChart(
      'labels',
      '[string, string]',
      undefined,
      d(
        '長條和累積線的名字',
        'What the bars and the running total are called',
        '棒と累計線の名前',
        '막대와 누적선의 이름',
      ),
    ),
    paretoChart(
      'aria-label',
      'string',
      undefined,
      d(
        '這張圖在講什麼 給看不到的人',
        'What the chart shows, to someone who cannot see it',
        'グラフが示す内容（見えない人向け）',
        '차트가 보여 주는 내용 (볼 수 없는 사람용)',
      ),
    ),
  ],
  heatmap: [
    heatmap(
      'data',
      'Row[]',
      undefined,
      d('每一格一列', 'One row for each square', 'マスごとに 1 行', '칸마다 한 행'),
    ),
    heatmap(
      'x',
      'keyof Row',
      undefined,
      d('直欄名稱的欄位', 'The value that names the column', '列の名前の項目', '열 이름 항목'),
    ),
    heatmap(
      'y',
      'keyof Row',
      undefined,
      d('橫列名稱的欄位', 'The value that names the row', '行の名前の項目', '행 이름 항목'),
    ),
    heatmap(
      'value',
      'keyof Row',
      undefined,
      d('填格子的數字', 'The number that fills the square', 'マスを塗る数字', '칸을 채우는 숫자'),
    ),
    heatmap(
      'color',
      'string',
      undefined,
      d('任何 CSS 顏色', 'Any CSS colour', 'CSS の色', 'CSS 색'),
    ),
    heatmap(
      'values',
      'boolean',
      'true',
      d(
        '格子裡寫不寫數字',
        'Writes the number in each square',
        'マスに数字を書くか',
        '칸에 숫자를 쓸지',
      ),
    ),
    heatmap(
      'ends',
      '[string, string]',
      "['Less', 'More']",
      d(
        '圖例兩端的字',
        'The words at the two ends of the key',
        '凡例の両端の言葉',
        '범례 양 끝의 글자',
      ),
    ),
    heatmap(
      'aria-label',
      'string',
      undefined,
      d(
        '這張圖在講什麼 給看不到的人',
        'What the chart shows, to someone who cannot see it',
        'グラフが示す内容（見えない人向け）',
        '차트가 보여 주는 내용 (볼 수 없는 사람용)',
      ),
    ),
  ],
  sparkline: [
    sparkline(
      'data',
      '(number | null)[]',
      undefined,
      d(
        '照順序的數字 缺的寫 null',
        'The numbers in order; null for a missing one',
        '順番に並べた数字　欠けた値は null',
        '순서대로 놓은 숫자. 없는 값은 null',
      ),
    ),
    sparkline(
      'aria-label',
      'string',
      undefined,
      d(
        '這條線在講什麼 例如越來越多',
        'What the line shows, such as "going up"',
        '何を示す線か　「増えている」など',
        '무엇을 보여 주는 선인지. ‘늘고 있음’ 등',
      ),
    ),
    sparkline('width', 'number', '120', d('寬度 px', 'Width in px', '幅（px）', '너비(px)')),
    sparkline('height', 'number', '32', d('高度 px', 'Height in px', '高さ（px）', '높이(px)')),
    sparkline(
      'look',
      "'solid' | 'dashed' | 'dotted'",
      "'solid'",
      d('線的樣子', 'How the line is drawn', '線の種類', '선 모양'),
    ),
    sparkline(
      'color',
      'string',
      undefined,
      d(
        '任何 CSS 顏色 不填就是黑色',
        'Any CSS colour; the ink without one',
        'CSS の色　書かなければ黒',
        'CSS 색. 없으면 검정',
      ),
    ),
  ],
};

const BASE_PAGES: Record<string, string> = {
  'hover-card': 'preview-card',
  'dropdown-menu': 'menu',
  sheet: 'dialog',
  ...Object.fromEntries(
    'button field input select combobox checkbox radio switch slider toggle separator progress tabs accordion avatar dialog alert-dialog drawer popover tooltip context-menu toast'
      .split(' ')
      .map((slug) => [slug, slug]),
  ),
};
/** Where the rest of the props are documented, for components built on a Base UI part. */
export const baseUiUrl = (slug: string) =>
  BASE_PAGES[slug] && `https://base-ui.com/react/components/${BASE_PAGES[slug]}`;

export const PROP_TEXT: Record<string, Record<Lang, string>> = {
  steps: d(
    '每一步的標題和說明',
    'The title and description of each step',
    '各ステップの見出しと説明',
    '각 단계의 제목과 설명',
  ),
  doneLabel: d(
    '完成的步驟唸給看不到畫面的人聽的字',
    'What screen readers say after a finished step',
    '終わったステップでスクリーンリーダーが読む言葉',
    '끝난 단계에서 스크린 리더가 읽는 말',
  ),
  x: d(
    '下面的名稱用哪個欄位',
    'Which value names each place along the bottom',
    '下に並ぶ名前に使う項目',
    '아래쪽 이름에 쓸 항목',
  ),
  target: d(
    '目標或平均的線 旁邊寫名稱和數字',
    'A line for a goal or an average, named beside it',
    '目標や平均の線　横に名前と数字',
    '목표나 평균을 나타내는 선, 옆에 이름과 숫자',
  ),
  series: d('要畫的資料', 'What to draw', '描くデータ', '그릴 데이터'),
  'aria-label': d(
    '這張圖在講什麼 給螢幕閱讀器',
    'What the chart shows, for screen readers',
    '何のグラフか（読み上げ用）',
    '무엇을 보여 주는 차트인지(스크린 리더용)',
  ),
  barWidth: d(
    '長條最寬幾 px 位子不夠會自己變窄',
    'The widest a bar gets, in px; they narrow when there is less room',
    '棒の最大の幅（px）　狭いときは細くなる',
    '막대의 최대 너비(px). 자리가 좁으면 가늘어집니다',
  ),
  height: d(
    '圖的高度 不含下面的名稱',
    'Height of the drawing in px, without the names under it',
    'グラフの高さ（下の名前は含まない）',
    '차트 높이(아래 이름 제외)',
  ),
  format: d(
    '數字怎麼寫 例如加上錢的符號',
    'How numbers are written, such as with a currency sign',
    '数字の書き方　通貨記号など',
    '숫자 표기 방식. 통화 기호 등',
  ),
  defaultOpen: {
    'zh-Hant': '一開始是否展開',
    en: 'Open at first',
    ja: '最初から開くか',
    ko: '처음에 펼칠지 여부',
  },
  description: { 'zh-Hant': '補充說明', en: 'Further detail', ja: '補足', ko: '추가 설명' },
  icon: {
    'zh-Hant': '圖示',
    en: 'The icon',
    ja: 'アイコン',
    ko: '아이콘',
  },
  label: {
    'zh-Hant': '名稱 Meter 會顯示在上方 其他只給螢幕閱讀器',
    en: 'Name shown above a Meter; elsewhere only screen readers get it',
    ja: '名前（Meter は上に表示、ほかは読み上げ用）',
    ko: '이름(Meter는 위에 표시, 나머지는 스크린 리더용)',
  },
  length: { 'zh-Hant': '幾格', en: 'Number of boxes', ja: 'マスの数', ko: '칸 수' },
  loopFocus: {
    'zh-Hant': '方向鍵是否繞回開頭',
    en: 'Whether arrow keys wrap around',
    ja: '矢印キーの移動が端で反対側にループするか',
    ko: '방향키 이동이 끝에서 처음으로 순환할지 여부',
  },
  title: { 'zh-Hant': '標題', en: 'Heading', ja: '見出し', ko: '제목' },
  type: { 'zh-Hant': '訊息種類', en: 'Kind of message', ja: 'メッセージの種類', ko: '메시지 종류' },
  delay: {
    'zh-Hant': '滑過多久才出現（毫秒）',
    en: 'Hover time before it opens, in milliseconds',
    ja: 'ホバーしてから表示するまでの時間（ミリ秒）',
    ko: '마우스를 올린 뒤 열리기까지의 시간(밀리초)',
  },
  rough: d(
    '線條粗糙度 越大筆觸越多',
    'Line roughness; higher values add more pen strokes',
    'ラフさ　大きいほど線が重なる',
    '선의 거칠기. 클수록 덧그은 획이 많아짐',
  ),
  variant: d('樣式', 'Look', '見た目', '스타일'),
  size: d('大小', 'Size', 'サイズ', '크기'),
  loading: d(
    '載入中 同時擋住點擊',
    'Shows a spinner and blocks presses',
    '読み込み中　押せなくなる',
    '로딩 중 표시. 클릭도 막음',
  ),
  disabled: d('停用', 'Disabled', '無効', '비활성화'),
  name: d(
    '送出表單時的欄位名稱',
    'Field name in the submitted form',
    '送信時の項目名',
    '제출되는 양식의 항목 이름',
  ),
  orientation: d('排列方向', 'Layout direction', '並びの向き', '배치 방향'),
  invalid: d(
    '強制標示為錯誤',
    'Force the invalid state',
    'エラー状態にする',
    '오류 상태로 강제 표시',
  ),
  match: d(
    '哪一種錯誤時顯示',
    'Which validity error shows it',
    'どのエラーで表示するか',
    '어떤 유효성 오류에 표시할지',
  ),
  value: d(
    '目前的值（受控）',
    'Current value (controlled)',
    '現在の値（制御）',
    '현재 값(제어 방식)',
  ),
  defaultValue: d(
    '初始值（非受控）',
    'Initial value (uncontrolled)',
    '初期値（非制御）',
    '초깃값(비제어 방식)',
  ),
  onValueChange: d(
    '值改變時呼叫',
    'Called when the value changes',
    '値が変わると呼ばれる',
    '값이 바뀌면 호출',
  ),
  rows: d('最少顯示幾行', 'Minimum number of lines', '最小の行数', '최소 줄 수'),
  placeholder: d(
    '還沒選或還沒打字時的提示',
    'Hint shown while empty',
    '空のときのヒント',
    '비어 있을 때의 안내',
  ),
  triggerLabel: d(
    '展開按鈕的名稱（給螢幕閱讀器）',
    'Name of the open button for screen readers',
    '開くボタンの読み上げ名',
    '열기 버튼의 스크린 리더용 이름',
  ),
  items: d('全部選項', 'All the options', 'すべての選択肢', '전체 선택지'),
  onQueryChange: d(
    '打字時呼叫 清單要跟著打的字換時用',
    'Called while typing, for a list that depends on it',
    '入力のたびに呼ばれる　入力に合わせて一覧を変えるときに',
    '입력할 때 호출. 입력에 따라 목록을 바꿀 때 사용',
  ),
  emptyText: d(
    '找不到時顯示的字',
    'Text when nothing matches',
    '一致がないときの文',
    '일치 항목이 없을 때의 문구',
  ),
  checked: d(
    '是否勾選（受控）',
    'Whether it is on (controlled)',
    'オンかどうか（制御）',
    '켜짐 여부(제어 방식)',
  ),
  defaultChecked: d(
    '初始是否勾選',
    'Whether it starts on',
    '最初からオンにする',
    '처음에 켤지 여부',
  ),
  onCheckedChange: d(
    '切換時呼叫',
    'Called when it is toggled',
    '切り替えると呼ばれる',
    '전환할 때 호출',
  ),
  indeterminate: d('部分勾選', 'Partly on', '一部選択', '일부 선택'),
  min: d('最小值', 'Minimum', '最小値', '최솟값'),
  max: d('最大值', 'Maximum', '最大値', '최댓값'),
  step: d('每次移動的量', 'Step size', '刻み幅', '증감 단위'),
  thumbLabels: d('各滑塊的名稱', 'Name of each thumb', '各つまみの名前', '각 손잡이의 이름'),
  pressed: d(
    '是否按下（受控）',
    'Whether it is pressed (controlled)',
    '押されているか（制御）',
    '눌림 여부(제어 방식)',
  ),
  defaultPressed: d(
    '初始是否按下',
    'Whether it starts pressed',
    '最初から押しておく',
    '처음에 눌린 상태로 할지 여부',
  ),
  multiple: d('可同時多個', 'Allow several at once', '複数を許可', '여러 개 허용'),
  position: d('位置', 'Position', '位置', '위치'),
  alt: d(
    '名字 沒有圖時顯示第一個字',
    'Name; its first letter shows without a picture',
    '名前　画像がなければ頭文字',
    '이름. 사진이 없으면 첫 글자 표시',
  ),
  src: d('圖片網址', 'Picture URL', '画像の URL', '이미지 주소'),
  shape: d('形狀', 'Shape', '形', '모양'),
  href: d('連結網址', 'Link address', 'リンク先', '링크 주소'),
  render: d(
    '換成別的元素 例如框架的 Link',
    'Render another element, such as a framework Link',
    '別の要素で描画（Link など）',
    '다른 요소로 렌더링(프레임워크의 Link 등)',
  ),
  isActive: d('是否為目前頁', 'Marks the current page', '現在のページ', '현재 페이지 표시'),
  open: d(
    '是否打開（受控）',
    'Whether it is open (controlled)',
    '開いているか（制御）',
    '열림 여부(제어 방식)',
  ),
  onOpenChange: d(
    '開關時呼叫',
    'Called when it opens or closes',
    '開閉で呼ばれる',
    '열리거나 닫힐 때 호출',
  ),
  showValue: d(
    '是否在上方顯示數值',
    'Show the amount above the bar',
    '上に数値を表示',
    '위에 수치 표시',
  ),
  showTrigger: d(
    '是否顯示打開清單的箭頭',
    'Show the arrow that opens the list',
    '一覧を開く矢印を表示',
    '목록을 여는 화살표 표시',
  ),
  swipeDirection: {
    'zh-Hant': '貼在哪一邊（down 是下面） 往同一邊拖就關閉',
    en: 'The edge it sits on (`down` means the bottom); drag toward that edge to close',
    ja: 'どの端に付くか（down は下）　その向きにドラッグすると閉じる',
    ko: '붙는 가장자리(down은 아래). 그 방향으로 끌면 닫힘',
  },
  showHandle: d(
    '是否顯示可以拖的橫桿 只有從下面出來時才有',
    'Show the drag handle, on a drawer from the bottom',
    'ドラッグ用のバーを表示（下から出るときだけ）',
    '끌 수 있는 막대 표시(아래에서 나올 때만)',
  ),
  showClose: d('是否顯示 × 按鈕', 'Show the × button', '× ボタンを表示', '× 버튼 표시'),
  spare: d(
    '頁面上備用的開關：側邊欄裡的按鈕看不到時才出現 例如在手機上 或側邊欄整個收起來時',
    'A backup button for the page, shown only when the sidebar’s own button is out of reach: on a phone, or when the sidebar is hidden',
    'ページ側の予備のボタン　サイドバーの中のボタンが見えないとき（スマホや、完全に閉じたとき）だけ出る',
    '페이지에 두는 예비 버튼. 사이드바 안의 버튼이 보이지 않을 때(휴대폰, 완전히 접었을 때)만 나타납니다',
  ),
  closeLabel: d(
    '× 按鈕的名稱（給螢幕閱讀器）',
    'Name of the × button for screen readers',
    '× ボタンの読み上げ名',
    '× 버튼의 스크린 리더용 이름',
  ),
  side: d('出現在哪一側', 'Which side it opens on', '表示する側', '열리는 방향'),
  align: d('對齊方式', 'Alignment', '揃え方', '정렬'),
  sideOffset: d(
    '與觸發元素的距離（px）',
    'Distance from the trigger in px',
    'トリガーからの距離（px）',
    '트리거와의 거리(px)',
  ),
  expand: d('通知是否全部展開', 'Keep notices spread out', '通知を常に展開', '알림을 항상 펼치기'),
  rich: d('依類型上色', 'Colour by type', '種類ごとに色を付ける', '종류별 색상'),
  closeButton: d(
    '每則通知加 × 按鈕',
    'Add a × to each notice',
    '通知に × を付ける',
    '알림마다 × 버튼 추가',
  ),
  mode: d(
    '選一天、好幾天或一段日期',
    'One day, several days, or a range',
    '1日、複数日、期間のどれを選ぶか',
    '하루, 여러 날, 기간 중 무엇을 고를지',
  ),
  locale: d('日期用哪種語言顯示', 'Language of the dates', '日付の言語', '날짜 표시 언어'),
  numberOfMonths: d(
    '一次顯示幾個月',
    'Months shown at once',
    '一度に表示する月数',
    '한 번에 보여 줄 달 수',
  ),
  captionLayout: d(
    '年月用選單選 或只顯示文字',
    'Year and month as menus, or as text only',
    '年月をメニューにするか文字だけにするか',
    '연월을 메뉴로 고를지 글자로만 보일지',
  ),
  renderDay: d(
    '日期格裡顯示的內容 例如日期加價格 格子要用 CSS 變數調大',
    'What a day shows, such as its number and a price; make the days bigger with the CSS variables',
    '日付のマスに表示する内容（日付と料金など）　マスは CSS 変数で大きくする',
    '날짜 칸에 표시할 내용(날짜와 가격 등). 칸은 CSS 변수로 키우세요',
  ),
  hideNavigation: d(
    '拿掉箭頭 超過一個月時改成上下排 適合手機',
    'Hides the arrows and stacks multiple months vertically, for phones',
    '矢印をなくす　2か月以上なら縦に並ぶ（スマホ向け）',
    '화살표를 없앱니다. 두 달 이상이면 세로로 놓입니다(모바일용)',
  ),
  fixedWeeks: d(
    '每個月都顯示六週 換月時高度不變',
    'Six rows in any month, so the height stays',
    'どの月も6週表示にして高さを変えない',
    '모든 달을 6주로 보여 높이를 유지합니다',
  ),
  startMonth: d(
    '最早可以翻到哪個月',
    'The first month that can be shown',
    '表示できる最初の月',
    '볼 수 있는 가장 이른 달',
  ),
  endMonth: d(
    '最晚可以翻到哪個月',
    'The last month that can be shown',
    '表示できる最後の月',
    '볼 수 있는 가장 늦은 달',
  ),
  previousLabel: d(
    '「上個月」按鈕的名稱 給螢幕閱讀器',
    'Name of the back button, for screen readers',
    '「前の月」ボタンの名前（読み上げ用）',
    '이전 버튼의 이름(스크린 리더용)',
  ),
  nextLabel: d(
    '「下個月」按鈕的名稱 給螢幕閱讀器',
    'Name of the forward button, for screen readers',
    '「次の月」ボタンの名前（読み上げ用）',
    '다음 버튼의 이름(스크린 리더용)',
  ),
  disabledDays: d('不能選的日期', 'Days that cannot be picked', '選べない日', '고를 수 없는 날짜'),
  columns: d(
    '每一欄的標題、內容和能不能排序',
    'Heading, contents and sorting of each column',
    '各列の見出し、中身、並べ替えの可否',
    '각 열의 제목, 내용, 정렬 가능 여부',
  ),
  data: d('全部資料', 'All the rows', 'すべての行', '전체 데이터'),
  rowKey: d(
    '每一列不會重複的代號',
    'An id of its own for each row',
    '各行の重ならない ID',
    '행마다 겹치지 않는 ID',
  ),
  searchable: d(
    '上方加搜尋框',
    'Add a search box on top',
    '上に検索欄を付ける',
    '위에 검색창 추가',
  ),
  selectable: d(
    '每一列加勾選框',
    'Add a checkbox to each row',
    '各行にチェックボックスを付ける',
    '행마다 체크박스 추가',
  ),
  selected: d(
    '勾選了哪些列（受控）',
    'The ticked rows (controlled)',
    '選択中の行（制御）',
    '선택된 행(제어 방식)',
  ),
  onSelectedChange: d(
    '勾選改變時呼叫',
    'Called when the ticked rows change',
    '選択が変わったときに呼ばれる',
    '선택이 바뀔 때 호출',
  ),
  pageSize: d(
    '一頁幾列 不設就全部顯示',
    'Rows on a page; without it, all of them',
    '1ページの行数　なければ全部表示',
    '한 페이지의 행 수. 없으면 모두 표시',
  ),
  labels: d(
    '表格裡的字 用來翻譯',
    'The words of the table, to translate',
    '表の中の文言（翻訳用）',
    '표 안의 문구(번역용)',
  ),
  onIndexChange: d(
    '換到另一張時呼叫',
    'Called when another slide comes up',
    '別のスライドに移ったときに呼ばれる',
    '다른 슬라이드로 바뀔 때 호출',
  ),
  groups: d('分組的指令', 'The commands, in groups', 'グループ分けしたコマンド', '묶음별 명령'),
  onSelect: d(
    '選了指令時呼叫',
    'Called when a command is chosen',
    'コマンドを選んだときに呼ばれる',
    '명령을 고를 때 호출',
  ),
  collapsed: d(
    '收起來時留下圖示 或整個不見',
    'What stays when closed: the icons or nothing',
    '閉じたときアイコンを残すか、すべて隠すか',
    '접었을 때 아이콘을 남길지 모두 숨길지',
  ),
  header: d(
    '捲動時留在上面的內容',
    'Stays above the list while it scrolls',
    'スクロールしても上に残る部分',
    '스크롤해도 위에 남는 내용',
  ),
  footer: d('留在下面的內容', 'Stays below the list', '下に残る部分', '아래에 남는 내용'),
  defaultSize: d(
    '一開始的大小 例如 "30%"',
    'Size at first, such as "30%"',
    '最初の大きさ（例 "30%"）',
    '처음 크기(예: "30%")',
  ),
  minSize: d('最小多小', 'Smallest size', '最小の大きさ', '최소 크기'),
  maxSize: d('最大多大', 'Largest size', '最大の大きさ', '최대 크기'),
  collapsible: d(
    '拖到最小時整個收起來',
    'Closes when dragged past its smallest size',
    '最小より縮めると閉じる',
    '최소보다 줄이면 접힘',
  ),
  withHandle: d(
    '中間是否有把手',
    'Show a grip on the divider',
    '中央につまみを出すか',
    '가운데 손잡이 표시 여부',
  ),
};
