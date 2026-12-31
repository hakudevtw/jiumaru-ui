import type { Lang } from './i18n';

export const GROUPS = ['forms', 'display', 'navigation', 'overlays'] as const;
export type Group = (typeof GROUPS)[number];

/**
 * A package of their own, so a section of their own, under /charts.
 */
export const CHARTS: Component[] = [
  {
    slug: 'bar-chart',
    name: 'Bar Chart',
    group: 'display',
    text: {
      'zh-Hant': '長條圖 比較幾樣東西誰多誰少',
      en: 'Compares a few things by height',
      ja: '棒グラフ　いくつかの量を高さで比べる',
      ko: '막대그래프. 몇 가지의 크기를 높이로 비교합니다',
    },
  },
  {
    slug: 'line-chart',
    name: 'Line Chart',
    group: 'display',
    text: {
      'zh-Hant': '折線圖 看一段時間裡的變化',
      en: 'Shows how something changes over time',
      ja: '折れ線グラフ　時間による変化を見る',
      ko: '꺾은선그래프. 시간에 따른 변화를 보여 줍니다',
    },
  },
  {
    slug: 'area-chart',
    name: 'Area Chart',
    group: 'display',
    text: {
      'zh-Hant': '面積圖 看一段時間裡的總量',
      en: 'Shows an amount building up over time',
      ja: '面グラフ　時間による総量の変化を見る',
      ko: '영역 차트. 시간에 따른 총량을 보여 줍니다',
    },
  },
  {
    slug: 'scatter-chart',
    name: 'Scatter Chart',
    group: 'display',
    text: {
      'zh-Hant': '散佈圖 看兩個數字有沒有關係',
      en: 'Shows whether two numbers go together',
      ja: '散布図　2 つの数字の関係を見る',
      ko: '산점도. 두 숫자의 관계를 보여 줍니다',
    },
  },
  {
    slug: 'pie-chart',
    name: 'Pie Chart',
    group: 'display',
    text: {
      'zh-Hant': '圓餅圖 看一塊大約佔多少',
      en: 'Shows roughly how much of the whole a part is',
      ja: '円グラフ　全体に占めるおおよその割合を見る',
      ko: '원그래프. 한 부분이 전체에서 차지하는 비율을 대략 보여 줍니다',
    },
  },
  {
    slug: 'donut-chart',
    name: 'Donut Chart',
    group: 'display',
    text: {
      'zh-Hant': '甜甜圈圖 中間可以放總數',
      en: 'A pie with room for the total in the middle',
      ja: 'ドーナツグラフ　真ん中に合計を置ける',
      ko: '도넛 차트. 가운데에 합계를 넣을 수 있습니다',
    },
  },
  {
    slug: 'radial-chart',
    name: 'Radial Chart',
    group: 'display',
    text: {
      'zh-Hant': '環形進度 看一個目標完成多少',
      en: 'Shows how much of one goal is done',
      ja: '円形の進み具合　1 つの目標がどこまで進んだかを見る',
      ko: '원형 진행률. 한 가지 목표를 얼마나 이뤘는지 보여 줍니다',
    },
  },
  {
    slug: 'sparkline',
    name: 'Sparkline',
    group: 'display',
    text: {
      'zh-Hant': '迷你折線 放在數字旁邊的小趨勢',
      en: 'A small trend beside a number',
      ja: '数字の横に置く小さな折れ線',
      ko: '숫자 옆에 두는 작은 추세선',
    },
  },
  {
    slug: 'histogram',
    name: 'Histogram',
    group: 'display',
    text: {
      'zh-Hant': '直方圖 看數字集中在哪一段',
      en: 'Shows how measurements are spread',
      ja: 'ヒストグラム　数値がどこに集まるかを見る',
      ko: '히스토그램. 수치가 어디에 몰리는지 보여 줍니다',
    },
  },
  {
    slug: 'pareto-chart',
    name: 'Pareto Chart',
    group: 'display',
    text: {
      'zh-Hant': '柏拉圖 找出最主要的幾個原因',
      en: 'Finds the few causes that matter most',
      ja: 'パレート図　主な原因を見つける',
      ko: '파레토 차트. 주요 원인을 찾습니다',
    },
  },
  {
    slug: 'heatmap',
    name: 'Heatmap',
    group: 'display',
    text: {
      'zh-Hant': '熱力圖 顏色越深數字越大',
      en: 'Darker squares for larger numbers',
      ja: 'ヒートマップ　数が大きいほど濃くなる',
      ko: '히트맵. 숫자가 클수록 진합니다',
    },
  },
];

/** The part of the site a page is in. */
export const sectionOf = (slug: string) =>
  CHARTS.some((c) => c.slug === slug) ? 'charts' : 'components';

export type Component = {
  slug: string;
  name: string;
  group: Group;
  text: Record<Lang, string>;
  /** The release that added it, such as '0.2'. Left out for what the first release had. */
  since?: string;
};

export const COMPONENTS: Component[] = [
  {
    slug: 'button',
    name: 'Button',
    group: 'forms',
    text: {
      'zh-Hant': '按鈕 六種樣式、三種大小、載入中',
      en: 'Six looks, three sizes, and a loading state',
      ja: '6 種類の見た目、3 サイズ、読み込み中の状態',
      ko: '여섯 가지 스타일, 세 가지 크기, 로딩 상태',
    },
  },
  {
    slug: 'field',
    name: 'Field / Form',
    group: 'forms',
    text: {
      'zh-Hant': '表單欄位、說明與錯誤訊息',
      en: 'Fields with labels, help text and errors',
      ja: 'ラベル、説明、エラーを持つ入力欄',
      ko: '레이블, 도움말, 오류 메시지가 있는 입력 항목',
    },
  },
  {
    slug: 'input',
    name: 'Input',
    group: 'forms',
    text: {
      'zh-Hant': '單行輸入框',
      en: 'A single line of text',
      ja: '1 行の入力欄',
      ko: '한 줄 입력란',
    },
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    group: 'forms',
    text: {
      'zh-Hant': '多行輸入框 隨內容長高',
      en: 'Multi-line text that grows as you type',
      ja: '入力に合わせて伸びる複数行の入力欄',
      ko: '내용에 따라 늘어나는 여러 줄 입력란',
    },
  },
  {
    slug: 'select',
    name: 'Select',
    group: 'forms',
    text: {
      'zh-Hant': '下拉單選',
      en: 'Pick one from a list',
      ja: 'リストから 1 つ選ぶ',
      ko: '목록에서 하나를 고릅니다',
    },
  },
  {
    slug: 'combobox',
    name: 'Combobox',
    group: 'forms',
    text: {
      'zh-Hant': '可以打字搜尋的下拉選單',
      en: 'A list you can search by typing',
      ja: '入力して絞り込めるリスト',
      ko: '입력해서 검색할 수 있는 목록',
    },
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    group: 'forms',
    text: {
      'zh-Hant': '勾選框 含部分勾選',
      en: 'On, off, or partly on',
      ja: 'オン、オフ、一部選択',
      ko: '선택, 해제, 일부 선택',
    },
  },
  {
    slug: 'radio',
    name: 'Radio',
    group: 'forms',
    text: {
      'zh-Hant': '單選鈕',
      en: 'One choice out of a few',
      ja: '少数の選択肢から 1 つ',
      ko: '몇 가지 중 하나를 고릅니다',
    },
  },
  {
    slug: 'switch',
    name: 'Switch',
    group: 'forms',
    text: {
      'zh-Hant': '開關',
      en: 'Turns one setting on or off',
      ja: '設定のオン／オフ',
      ko: '설정 하나를 켜거나 끕니다',
    },
  },
  {
    slug: 'slider',
    name: 'Slider',
    group: 'forms',
    text: {
      'zh-Hant': '單頭或雙頭滑桿',
      en: 'One thumb, or two for a range',
      ja: 'つまみは 1 つ、範囲指定なら 2 つ',
      ko: '손잡이 하나, 범위를 고를 때는 두 개',
    },
  },
  {
    slug: 'toggle',
    name: 'Toggle',
    group: 'forms',
    text: {
      'zh-Hant': '按下去不會彈回來的按鈕',
      en: 'Buttons that stay pressed',
      ja: '押した状態を保つボタン',
      ko: '누른 상태가 유지되는 버튼',
    },
  },
  {
    slug: 'card',
    name: 'Card',
    group: 'display',
    text: {
      'zh-Hant': '手繪外框的卡片',
      en: 'A hand-drawn frame for content',
      ja: '手描きの枠のカード',
      ko: '내용을 담는 손그림 테두리',
    },
  },
  {
    slug: 'sticky-note',
    name: 'Sticky Note',
    group: 'display',
    text: {
      'zh-Hant': '便利貼',
      en: 'A note with a folded corner',
      ja: '角が折れた付箋',
      ko: '모서리가 접힌 메모지',
    },
  },
  {
    slug: 'tape',
    name: 'Tape',
    group: 'display',
    text: {
      'zh-Hant': '貼在任何元件上的膠帶',
      en: 'Tape to stick on anything',
      ja: 'どこにでも貼れるテープ',
      ko: '어디에나 붙일 수 있는 테이프',
    },
  },
  {
    slug: 'badge',
    name: 'Badge',
    group: 'display',
    text: {
      'zh-Hant': '標籤',
      en: 'A small tag',
      ja: '小さなタグ',
      ko: '작은 태그',
    },
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    group: 'display',
    text: {
      'zh-Hant': '頭像',
      en: 'A picture or an initial',
      ja: '画像またはイニシャル',
      ko: '사진 또는 이름 첫 글자',
    },
  },
  {
    slug: 'separator',
    name: 'Separator',
    group: 'display',
    text: {
      'zh-Hant': '分隔線：實線、虛線、點線',
      en: 'Solid, dashed or dotted lines',
      ja: '実線、破線、点線の区切り',
      ko: '실선, 파선, 점선',
    },
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    group: 'display',
    text: {
      'zh-Hant': '載入中的佔位塊',
      en: 'A placeholder while loading',
      ja: '読み込み中のプレースホルダー',
      ko: '로딩 중에 보이는 자리 표시',
    },
  },
  {
    slug: 'progress',
    name: 'Progress',
    group: 'display',
    text: {
      'zh-Hant': '進度條',
      en: 'How far along something is',
      ja: '進み具合を表示する',
      ko: '작업이 얼마나 진행됐는지 보여 줍니다',
    },
  },
  {
    slug: 'table',
    name: 'Table',
    group: 'display',
    text: {
      'zh-Hant': '表格 太寬時在框內捲動',
      en: 'Scrolls inside its frame when wide',
      ja: '幅が広いときは枠内でスクロール',
      ko: '넓으면 테두리 안에서 스크롤됩니다',
    },
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    group: 'navigation',
    text: {
      'zh-Hant': '頁籤 選中的有灰色圓角底',
      en: 'The active tab sits on a grey rounded block',
      ja: '選択中のタブは灰色の角丸の背景で示す',
      ko: '현재 탭은 회색 둥근 배경으로 표시됩니다',
    },
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    group: 'navigation',
    text: {
      'zh-Hant': '可展開的段落',
      en: 'Sections that open and close',
      ja: '開閉できるセクション',
      ko: '열고 닫는 섹션',
    },
  },
  {
    slug: 'breadcrumb',
    name: 'Breadcrumb',
    group: 'navigation',
    text: {
      'zh-Hant': '目前位置',
      en: 'Where you are',
      ja: '現在位置の表示',
      ko: '지금 있는 위치',
    },
  },
  {
    slug: 'pagination',
    name: 'Pagination',
    group: 'navigation',
    text: {
      'zh-Hant': '分頁',
      en: 'Move between pages',
      ja: 'ページの移動',
      ko: '페이지 사이를 이동합니다',
    },
  },
  {
    slug: 'stepper',
    name: 'Stepper',
    group: 'navigation',
    text: {
      'zh-Hant': '步驟條 看走到第幾步',
      en: 'Which of a few steps someone is on',
      ja: 'いくつかの手順の今どこか',
      ko: '여러 단계 중 지금 어디인지',
    },
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    group: 'overlays',
    text: {
      'zh-Hant': '對話框',
      en: 'A window over the page',
      ja: 'ページの上に開くウィンドウ',
      ko: '화면 위에 뜨는 창',
    },
  },
  {
    slug: 'alert-dialog',
    name: 'Alert Dialog',
    group: 'overlays',
    text: {
      'zh-Hant': '需要確認的對話框',
      en: 'Asks before something irreversible',
      ja: '取り消せない操作の前の確認',
      ko: '되돌릴 수 없는 작업 전에 확인합니다',
    },
  },
  {
    slug: 'sheet',
    name: 'Sheet',
    group: 'overlays',
    text: {
      'zh-Hant': '從左右滑出的面板',
      en: 'A panel from the left or right',
      ja: '左右から出るパネル',
      ko: '왼쪽이나 오른쪽에서 나오는 패널',
    },
  },
  {
    slug: 'drawer',
    name: 'Drawer',
    group: 'overlays',
    text: {
      'zh-Hant': '從畫面任一邊拉出、可以拖著關閉',
      en: 'Comes in from any edge; drag to close',
      ja: '画面の端から出て、ドラッグで閉じる',
      ko: '화면 가장자리에서 나오고, 끌어서 닫습니다',
    },
  },
  {
    slug: 'popover',
    name: 'Popover',
    group: 'overlays',
    text: {
      'zh-Hant': '點擊後的彈出框',
      en: 'A small panel opened by a press',
      ja: '押すと開く小さなパネル',
      ko: '눌러서 여는 작은 패널',
    },
  },
  {
    slug: 'hover-card',
    name: 'Hover Card',
    group: 'overlays',
    text: {
      'zh-Hant': '滑鼠移上去時的小卡 觸控裝置看不到',
      en: 'Preview on hover. Touch screens have no hover',
      ja: 'ホバーで表示　タッチ端末にはホバーがない',
      ko: '마우스를 올리면 뜨는 미리보기. 터치 기기에는 호버가 없습니다',
    },
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    group: 'overlays',
    text: {
      'zh-Hant': '滑鼠移上去的提示泡泡 觸控裝置看不到',
      en: 'A hint on hover. Touch screens have no hover',
      ja: 'ホバーで出るヒント　タッチ端末にはホバーがない',
      ko: '마우스를 올리면 뜨는 도움말. 터치 기기에는 호버가 없습니다',
    },
  },
  {
    slug: 'dropdown-menu',
    name: 'Dropdown Menu',
    group: 'overlays',
    text: {
      'zh-Hant': '下拉選單 含勾選、單選與子選單',
      en: 'With checkboxes, radios and submenus',
      ja: 'チェック、ラジオ、サブメニューに対応',
      ko: '체크박스, 라디오, 하위 메뉴 지원',
    },
  },
  {
    slug: 'context-menu',
    name: 'Context Menu',
    group: 'overlays',
    text: {
      'zh-Hant': '按右鍵或在手機上長按打開的選單',
      en: 'The menu on right-click, or long-press on a phone',
      ja: '右クリックやスマホの長押しで開くメニュー',
      ko: '마우스 오른쪽 클릭이나 휴대폰에서 길게 눌러 여는 메뉴',
    },
  },
  {
    slug: 'toast',
    name: 'Toast',
    group: 'overlays',
    text: {
      'zh-Hant': '通知 可堆疊、可滑掉',
      en: 'Stacked notices you can swipe away',
      ja: '重なって表示され、スワイプで消せる通知',
      ko: '쌓이는 알림, 밀어서 없앨 수 있습니다',
    },
  },
  {
    slug: 'checkbox-group',
    name: 'Checkbox Group',
    group: 'forms',
    text: {
      'zh-Hant': '一組可複選的勾選框',
      en: 'Several checkboxes that share one value',
      ja: '複数選択できるチェックボックスのまとまり',
      ko: '하나의 값을 함께 쓰는 여러 체크박스',
    },
  },
  {
    slug: 'number-field',
    name: 'Number Field',
    group: 'forms',
    text: {
      'zh-Hant': '可加減的數字欄位',
      en: 'A number with minus and plus buttons',
      ja: '増減ボタン付きの数値入力',
      ko: '빼기와 더하기 버튼이 있는 숫자 입력란',
    },
  },
  {
    slug: 'otp-field',
    name: 'OTP Field',
    group: 'forms',
    text: {
      'zh-Hant': '一格一個字的驗證碼欄位',
      en: 'A code typed one character per box',
      ja: '1 マス 1 文字の認証コード入力',
      ko: '한 칸에 한 글자씩 입력하는 인증 코드',
    },
  },
  {
    slug: 'autocomplete',
    name: 'Autocomplete',
    group: 'forms',
    text: {
      'zh-Hant': '打字時給建議 也能自己輸入',
      en: 'Suggestions while typing; any text is allowed',
      ja: '入力中に候補を表示　自由入力もできる',
      ko: '입력하면 추천이 뜨고, 직접 입력할 수도 있습니다',
    },
  },
  {
    slug: 'button-group',
    name: 'Button Group',
    group: 'forms',
    text: {
      'zh-Hant': '相關按鈕排在一起',
      en: 'Related buttons kept together',
      ja: '関連するボタンをまとめる',
      ko: '관련 있는 버튼을 한데 묶습니다',
    },
  },
  {
    slug: 'input-group',
    name: 'Input Group',
    group: 'forms',
    text: {
      'zh-Hant': '單位、icon 或按鈕與輸入框在同一條線上',
      en: 'An input with a unit, icon or button on its line',
      ja: '単位、アイコン、ボタンを入力欄の中に添える',
      ko: '단위, 아이콘, 버튼이 한 줄에 함께 놓인 입력란',
    },
  },
  {
    slug: 'alert',
    name: 'Alert',
    group: 'display',
    text: {
      'zh-Hant': '留在頁面上的提示訊息',
      en: 'A message that stays on the page',
      ja: 'ページに残るお知らせ',
      ko: '페이지에 계속 남는 메시지',
    },
  },
  {
    slug: 'collapsible',
    name: 'Collapsible',
    group: 'display',
    text: {
      'zh-Hant': '收合一段內容',
      en: 'Show and hide one section',
      ja: '1 つの内容を開閉する',
      ko: '섹션 하나를 펼치고 접습니다',
    },
  },
  {
    slug: 'meter',
    name: 'Meter',
    group: 'display',
    text: {
      'zh-Hant': '顯示用量這類固定範圍的數值',
      en: 'An amount within a known range',
      ja: '決まった範囲内の量を示す',
      ko: '정해진 범위 안의 수치',
    },
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    group: 'display',
    text: {
      'zh-Hant': '轉圈的載入圖示',
      en: 'A loading mark',
      ja: '読み込み中を示すアイコン',
      ko: '로딩 표시',
    },
  },
  {
    slug: 'kbd',
    name: 'Kbd',
    group: 'display',
    text: {
      'zh-Hant': '鍵盤按鍵',
      en: 'A key on the keyboard',
      ja: 'キーボードのキー',
      ko: '키보드의 키',
    },
  },
  {
    slug: 'empty',
    name: 'Empty',
    group: 'display',
    text: {
      'zh-Hant': '沒有資料時的畫面',
      en: 'What shows when there is nothing',
      ja: 'データがないときの表示',
      ko: '데이터가 없을 때의 화면',
    },
  },
  {
    slug: 'navigation-menu',
    name: 'Navigation Menu',
    group: 'navigation',
    text: {
      'zh-Hant': '網站主選單 可展開子選單',
      en: 'A site menu with drop-down panels',
      ja: '展開パネルを持つサイトメニュー',
      ko: '드롭다운 패널이 있는 사이트 메뉴',
    },
  },
  {
    slug: 'menubar',
    name: 'Menubar',
    group: 'navigation',
    text: {
      'zh-Hant': '像桌面軟體的選單列',
      en: 'A desktop-style row of menus',
      ja: 'デスクトップ風のメニューバー',
      ko: '데스크톱 프로그램 같은 메뉴 막대',
    },
  },
  {
    slug: 'toolbar',
    name: 'Toolbar',
    group: 'navigation',
    text: {
      'zh-Hant': '一排工具按鈕 可用方向鍵移動',
      en: 'A row of tools moved through with arrow keys',
      ja: '矢印キーで移動できるツールの列',
      ko: '방향키로 이동하는 도구 모음',
    },
  },
  {
    slug: 'scroll-area',
    name: 'Scroll Area',
    group: 'navigation',
    text: {
      'zh-Hant': '固定高度、手繪捲軸的捲動區',
      en: 'A scrolling box with a drawn scrollbar',
      ja: '手描きのスクロールバーを持つ領域',
      ko: '손으로 그린 스크롤바가 있는 스크롤 영역',
    },
  },
  {
    slug: 'calendar',
    name: 'Calendar',
    group: 'forms',
    text: {
      'zh-Hant': '月曆 可以選一天、好幾天或一段日期',
      en: 'Pick a day, several days, or a range',
      ja: '1日、複数日、期間を選べるカレンダー',
      ko: '하루, 여러 날, 기간을 고르는 달력',
    },
  },
  {
    slug: 'date-picker',
    name: 'Date Picker',
    group: 'forms',
    text: {
      'zh-Hant': '點開月曆選日期的欄位',
      en: 'A field that opens a calendar',
      ja: 'カレンダーを開いて日付を選ぶ欄',
      ko: '달력을 열어 날짜를 고르는 입력란',
    },
  },
  {
    slug: 'data-table',
    name: 'Data Table',
    group: 'display',
    text: {
      'zh-Hant': '可以排序、搜尋、勾選、分頁的表格',
      en: 'A table that sorts, searches, selects and turns pages',
      ja: '並べ替え、検索、選択、ページ送りができる表',
      ko: '정렬, 검색, 선택, 페이지 이동이 되는 표',
    },
  },
  {
    slug: 'carousel',
    name: 'Carousel',
    group: 'display',
    text: {
      'zh-Hant': '左右滑動 一次看一張',
      en: 'Swiped sideways, one at a time',
      ja: '左右にスワイプして1枚ずつ見る',
      ko: '옆으로 넘기며 한 장씩 봅니다',
    },
  },
  {
    slug: 'command',
    name: 'Command',
    group: 'overlays',
    text: {
      'zh-Hant': '打字找指令 也可以放進視窗',
      en: 'Type to find a command, on the page or in a window',
      ja: '入力してコマンドを探す　ウィンドウにも入れられる',
      ko: '입력해서 명령을 찾습니다. 창에 넣을 수도 있습니다',
    },
  },
  {
    slug: 'sidebar',
    name: 'Sidebar',
    group: 'navigation',
    text: {
      'zh-Hant': '可以收成圖示的側邊選單 手機上從旁邊滑出',
      en: 'A side menu that shrinks to icons, and slides in on phones',
      ja: 'アイコンだけに縮められるサイドメニュー　スマホでは横から出る',
      ko: '아이콘만 남게 접히는 사이드 메뉴. 휴대폰에서는 옆에서 나옵니다',
    },
  },
  {
    slug: 'resizable',
    name: 'Resizable',
    group: 'display',
    text: {
      'zh-Hant': '拖中間的線 調整兩邊的大小',
      en: 'Drag the line to resize both sides',
      ja: '間の線をドラッグして両側の大きさを変える',
      ko: '가운데 선을 끌어 양쪽 크기를 조절합니다',
    },
  },
  {
    slug: 'back-to-top',
    name: 'Back to Top',
    group: 'navigation',
    text: {
      'zh-Hant': '長頁面往下滑才出現 按了回到最上面',
      en: 'Appears down a long page and goes back up',
      ja: '長いページで下に進むと現れ、一番上に戻る',
      ko: '긴 페이지를 내리면 나타나고 맨 위로 돌아갑니다',
    },
  },
];

// the newest release that added components, so a patch release keeps the marks
const LATEST = COMPONENTS.flatMap((c) => c.since ?? [])
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .at(-1);
/** Marked "New" in the sidebar. */
export const isNew = (c: Component) => c.since !== undefined && c.since === LATEST;
