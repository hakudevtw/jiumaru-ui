import type { Lang } from './i18n';

/** The longer reading on a chart's page; the whole of it is in docs/圖表指南.md. */
export type ChartGuide = {
  id: string;
  title: Record<Lang, string>;
  items: Record<Lang, string[]>;
  /** Where the advice comes from: a name and an address. */
  links?: [string, string][];
};

const DATA = { 'zh-Hant': '資料怎麼放', en: 'The data', ja: 'データの入れ方', ko: '데이터' };
const LABELS = {
  'zh-Hant': '標籤和軸',
  en: 'Labels and axes',
  ja: 'ラベルと軸',
  ko: '레이블과 축',
};
const LOOK = {
  'zh-Hant': '怎麼畫得好看',
  en: 'Making it look good',
  ja: '見やすくするには',
  ko: '보기 좋게 만들기',
};
const MISTAKES = {
  'zh-Hant': '常見錯誤',
  en: 'Common mistakes',
  ja: 'よくある間違い',
  ko: '흔한 실수',
};
const PLACES = {
  'zh-Hant': '各地習慣',
  en: 'Around the world',
  ja: '地域ごとの習慣',
  ko: '지역별 관례',
};

const NUMBERS = {
  'zh-Hant':
    "大數字用 `format={{ notation: 'compact' }}` 加上 `locale` 中文寫成 1.2萬 英文寫成 12K",
  en: "For big numbers give `format={{ notation: 'compact' }}` and a `locale`: 12K in English, 1.2萬 in Chinese",
  ja: "大きい数は `format={{ notation: 'compact' }}` と `locale` を指定する　日本語は 1.2万　英語は 12K",
  ko: "큰 수는 `format={{ notation: 'compact' }}`와 `locale`을 지정합니다. 한국어는 1.2만, 영어는 12K",
};
const SLIDES = {
  'zh-Hant': '放進投影片時沒有滑過的提示框 要講的數字直接寫在旁邊 標題寫成結論',
  en: 'On a slide there is no hover: write the number that matters beside the chart, and make the title the conclusion',
  ja: 'スライドではホバーできない　伝えたい数字は図のそばに書き　タイトルは結論にする',
  ko: '슬라이드에서는 마우스를 올릴 수 없습니다. 중요한 숫자는 차트 옆에 쓰고 제목은 결론으로 씁니다',
};

export const CHART_GUIDES: Record<string, ChartGuide[]> = {
  'bar-chart': [
    {
      id: 'data',
      title: DATA,
      items: {
        'zh-Hant': [
          '一列是底下的一個位置 `series` 的每一項是一根柱子',
          '類別沒有先後順序就照數值大到小排 時間和年齡照原本的順序 「其他」放最後',
          '缺的值寫 `null` 不要寫 0',
        ],
        en: [
          'One row is one place along the bottom, and each entry of `series` is one bar in it',
          'Sort by value when the things have no order of their own; keep time and age in their order, and put "Other" last',
          'Write a missing value as `null`, not 0',
        ],
        ja: [
          '1 行が横軸の 1 か所　`series` の 1 つが 1 本の棒',
          '順番のない項目は大きい順に並べる　時間や年齢はそのまま　「その他」は最後',
          '欠けた値は 0 ではなく `null`',
        ],
        ko: [
          '한 행은 가로축의 한 자리, `series`의 항목 하나는 막대 하나입니다',
          '순서가 없는 항목은 큰 값부터 정렬합니다. 시간과 나이는 원래 순서대로, ‘기타’는 마지막에 둡니다',
          '없는 값은 0이 아니라 `null`로 씁니다',
        ],
      },
    },
    {
      id: 'labels',
      title: LABELS,
      items: {
        'zh-Hant': [
          '底下的名稱要短 寫給人看的話 不要露出程式裡的值',
          '單位寫在圖的標題或說明裡 `series` 的 `label` 也可以帶單位',
          NUMBERS['zh-Hant'],
          '`aria-label` 寫這張圖在比什麼',
        ],
        en: [
          'Keep the names along the bottom short and in plain words, never raw values from the code',
          'Put the unit in the title or caption of the chart, or in the `label` of the series',
          NUMBERS.en,
          'Say in `aria-label` what the chart compares',
        ],
        ja: [
          '横軸の名前は短く　人が読む言葉で書き　プログラムの値をそのまま出さない',
          '単位は図のタイトルか説明　または `series` の `label` に書く',
          NUMBERS.ja,
          '`aria-label` には何を比べる図かを書く',
        ],
        ko: [
          '아래 이름은 짧고 읽기 쉬운 말로 씁니다. 코드의 값을 그대로 보여 주지 않습니다',
          '단위는 차트 제목이나 설명, 또는 `series`의 `label`에 씁니다',
          NUMBERS.ko,
          '`aria-label`에는 무엇을 비교하는 차트인지 씁니다',
        ],
      },
    },
    {
      id: 'look',
      title: LOOK,
      items: {
        'zh-Hant': [
          '一組資料就一種顏色和花紋 不要每根柱子換一個',
          '要分好幾組時 花紋和顏色一起用 只靠顏色有人分不出來',
          '柱子之間要留空隙 `barWidth` 預設最寬 40px',
          '資料多或圖很小時用 `rough={1}`',
        ],
        en: [
          'One series takes one colour and one fill; do not change them bar by bar',
          'Tell series apart by fill as well as colour, for people who cannot separate the colours',
          'Leave air between bars; `barWidth` caps them at 40px by default',
          'With many bars or a small chart, use `rough={1}`',
        ],
        ja: [
          '1 系列は 1 色と 1 模様　棒ごとに変えない',
          '系列は色だけでなく模様でも分ける　色が見分けにくい人がいる',
          '棒の間に余白を残す　`barWidth` は初期値で最大 40px',
          '棒が多いときや小さい図は `rough={1}`',
        ],
        ko: [
          '한 계열은 한 가지 색과 무늬를 씁니다. 막대마다 바꾸지 않습니다',
          '색을 구분하기 어려운 사람을 위해 계열은 무늬로도 구분합니다',
          '막대 사이에 여백을 둡니다. `barWidth`의 기본 최대값은 40px입니다',
          '막대가 많거나 차트가 작으면 `rough={1}`을 사용합니다',
        ],
      },
    },
    {
      id: 'mistakes',
      title: MISTAKES,
      items: {
        'zh-Hant': [
          '長條一定從 0 開始 切掉下面會把差距放大 這個元件固定從 0',
          '名稱很長或超過八類 直的長條會擠在一起 加上 `horizontal`',
          '人數很少的組別不要單獨下結論',
        ],
        en: [
          'Bars start at 0, or the difference looks bigger than it is; this chart always does',
          'Long names or more than eight things crowd upright bars: add `horizontal`',
          'Do not draw conclusions from a group with very few in it',
        ],
        ja: [
          '棒は 0 から　途中で切ると差が大きく見える　この部品は常に 0 から',
          '名前が長い　または 8 個を超えると縦棒は詰まる　`horizontal` を付ける',
          '件数の少ないグループだけで結論を出さない',
        ],
        ko: [
          '막대는 0부터 시작합니다. 아래를 자르면 차이가 커 보입니다. 이 컴포넌트는 항상 0부터입니다',
          '이름이 길거나 여덟 개가 넘으면 세로 막대는 빽빽해집니다. `horizontal`을 붙입니다',
          '건수가 아주 적은 그룹만 보고 결론을 내리지 않습니다',
        ],
      },
    },
    {
      id: 'places',
      title: PLACES,
      items: {
        'zh-Hant': [
          SLIDES['zh-Hant'],
          '比例在日本常用一整條的 100% 長條（帯グラフ） 把資料換算成百分比再用 `horizontal` 加 `stacked`',
          '日文和韓文資料裡的 `△` `▲` 可能代表減少 增減請寫 `+` `-`',
        ],
        en: [
          SLIDES.en,
          'Japan often shows shares as one 100% bar (帯グラフ): turn the data into percentages and use `horizontal` with `stacked`',
          'In Japanese and Korean documents `△` and `▲` can mean a decrease: write `+` and `-`',
        ],
        ja: [
          SLIDES.ja,
          '構成比は帯グラフがよく使われる　割合に直して `horizontal` と `stacked` を使う',
          '`▲` `△` はマイナスを表すことが多い　増減は `+` `-` で書くと海外の人にも伝わる',
        ],
        ko: [
          SLIDES.ko,
          '일본에서는 비율을 100% 누적 막대(帯グラフ)로 자주 보여 줍니다. 비율로 바꾼 뒤 `horizontal`과 `stacked`를 씁니다',
          '`△`, `▲`는 조직마다 뜻이 다릅니다. 증감은 `+`, `-`로 씁니다',
        ],
      },
    },
  ],
  'line-chart': [
    {
      id: 'data',
      title: DATA,
      items: {
        'zh-Hant': [
          '一列是一個時間點 照時間先後排 間隔要一樣',
          '缺的值寫 `null` 線會斷開 不要寫 0',
          '最多五條線 再多就拆成幾張小圖',
        ],
        en: [
          'One row is one moment, in order of time and evenly spaced',
          'Write a missing value as `null` and the line breaks there; do not write 0',
          'Up to five lines; with more, draw several small charts',
        ],
        ja: [
          '1 行が 1 つの時点　時間順で等間隔にする',
          '欠けた値は `null`　線が途切れる　0 にしない',
          '線は 5 本まで　多いときは小さい図に分ける',
        ],
        ko: [
          '한 행은 한 시점입니다. 시간 순서대로 같은 간격으로 둡니다',
          '없는 값을 `null`로 쓰면 선이 끊깁니다. 0으로 쓰지 않습니다',
          '선은 다섯 개까지, 더 많으면 작은 차트 여러 개로 나눕니다',
        ],
      },
    },
    {
      id: 'labels',
      title: LABELS,
      items: {
        'zh-Hant': [
          '時間的名稱放不下會自動隔幾個顯示一個 不會斜著放',
          '單位寫在圖的標題或說明裡',
          NUMBERS['zh-Hant'],
          '`aria-label` 寫這張圖在看什麼的變化',
        ],
        en: [
          'Names of moments that do not fit are shown every second or third one, never tilted',
          'Put the unit in the title or caption of the chart',
          NUMBERS.en,
          'Say in `aria-label` what is changing',
        ],
        ja: [
          '時点の名前が入りきらないときは間引いて表示する　斜めにはしない',
          '単位は図のタイトルか説明に書く',
          NUMBERS.ja,
          '`aria-label` には何の変化かを書く',
        ],
        ko: [
          '시점 이름이 다 들어가지 않으면 건너뛰며 표시합니다. 기울이지 않습니다',
          '단위는 차트 제목이나 설명에 씁니다',
          NUMBERS.ko,
          '`aria-label`에는 무엇의 변화인지 씁니다',
        ],
      },
    },
    {
      id: 'look',
      title: LOOK,
      items: {
        'zh-Hant': [
          '實線 虛線 點線和不同形狀的點已經會自動分配 顏色只是輔助',
          '只想強調一條時 那條用深色 其他用 `color` 設成灰色',
          '波動很小又離 0 很遠時可以用 `min` 抬高起點 刻度要看得清楚',
        ],
        en: [
          'Solid, dashed and dotted lines with different points are given out for you; colour only helps',
          'To stress one line, keep it dark and give the others a grey `color`',
          'When values move little and sit far from 0, raise the start with `min`, and keep the ticks readable',
        ],
        ja: [
          '実線・破線・点線と点の形は自動で割り当てる　色は補助',
          '1 本を目立たせるときは他の線の `color` を灰色にする',
          '変化が小さく 0 から遠いときは `min` で始点を上げてもよい　目盛りは読めるようにする',
        ],
        ko: [
          '실선, 파선, 점선과 점 모양은 자동으로 정해집니다. 색은 보조입니다',
          '한 선을 강조하려면 나머지 선의 `color`를 회색으로 지정합니다',
          '변화가 작고 0에서 멀면 `min`으로 시작점을 올릴 수 있습니다. 눈금은 읽을 수 있게 둡니다',
        ],
      },
    },
    {
      id: 'mistakes',
      title: MISTAKES,
      items: {
        'zh-Hant': [
          '兩種單位不要疊在兩個 y 軸上 分成兩張圖',
          '沒有先後順序的類別不要用線連起來',
          '還沒過完的月份看起來會像大跌 拿掉或註明',
        ],
        en: [
          'Do not put two units on two y axes: draw two charts',
          'Do not use a line to join things that have no order',
          'A month that is not over looks like a crash: leave it out or say so',
        ],
        ja: [
          '単位の違う 2 つを 2 軸に重ねない　図を 2 つにする',
          '順番のない項目を線でつながない',
          'まだ終わっていない月は急落に見える　外すか注記する',
        ],
        ko: [
          '단위가 다른 두 값을 두 개의 y축에 겹치지 않습니다. 차트를 두 개로 나눕니다',
          '순서가 없는 항목을 선으로 잇지 않습니다',
          '아직 끝나지 않은 달은 급락처럼 보입니다. 빼거나 표시합니다',
        ],
      },
    },
    {
      id: 'places',
      title: PLACES,
      items: {
        'zh-Hant': [
          SLIDES['zh-Hant'],
          '股價的顏色各地相反 台灣 中國 日本 韓國常用紅色表示漲 歐美用綠色 做金融圖表要讓顏色能換',
        ],
        en: [
          SLIDES.en,
          'Stock colours are reversed: red often means up in Taiwan, China, Japan and Korea, green in the US and Europe. Let finance charts switch',
        ],
        ja: [
          SLIDES.ja,
          '株価の色は地域で逆　日本・台湾・中国・韓国は上げが赤のことが多く　欧米は緑　金融の図は切り替えられるようにする',
        ],
        ko: [
          SLIDES.ko,
          '주가 색은 지역마다 반대입니다. 한국, 일본, 대만, 중국은 상승이 빨강인 경우가 많고 미국과 유럽은 초록입니다. 금융 차트는 바꿀 수 있게 합니다',
        ],
      },
    },
  ],
  'area-chart': [
    {
      id: 'data',
      title: DATA,
      items: {
        'zh-Hant': [
          '一列是一個時間點 照時間先後排',
          '缺的值寫 `null` 那一段會空下來',
          '不能放負數 有負數用 Line Chart',
        ],
        en: [
          'One row is one moment, in order of time',
          'Write a missing value as `null` and that part stays empty',
          'Values below 0 do not work here: use Line Chart',
        ],
        ja: [
          '1 行が 1 つの時点　時間順に並べる',
          '欠けた値は `null`　その部分は空く',
          'マイナスの値は使えない　Line Chart にする',
        ],
        ko: [
          '한 행은 한 시점입니다. 시간 순서대로 둡니다',
          '없는 값을 `null`로 쓰면 그 부분이 비워집니다',
          '음수는 쓸 수 없습니다. Line Chart를 사용합니다',
        ],
      },
    },
    {
      id: 'mistakes',
      title: MISTAKES,
      items: {
        'zh-Hant': ['疊起來時上面那組看起來在漲 可能只是底下的在漲', '最多疊四組 再多就看不出來'],
        en: [
          'In a stack an upper part can seem to rise only because those under it do',
          'Stack four at most; with more nothing can be read',
        ],
        ja: ['積み上げでは、下が増えただけで上も増えて見える', '積み上げは 4 つまで'],
        ko: ['쌓으면 아래쪽이 늘었을 뿐인데 위쪽도 늘어난 것처럼 보입니다', '네 개까지만 쌓습니다'],
      },
    },
  ],
  'scatter-chart': [
    {
      id: 'data',
      title: DATA,
      items: {
        'zh-Hant': [
          '一列是一個點 兩個數字缺一個就不會畫',
          '兩邊都不一定從 0 開始 看的是形狀不是高度',
        ],
        en: [
          'One row is one point; it is left out when either number is missing',
          'Neither side has to start from 0: the shape matters here, not the height',
        ],
        ja: [
          '1 行が 1 つの点　数字が片方でも欠けると描かない',
          'どちらの軸も 0 から始めなくてよい　高さではなく形を見る',
        ],
        ko: [
          '한 행이 점 하나입니다. 숫자가 하나라도 없으면 그리지 않습니다',
          '두 축 모두 꼭 0에서 시작할 필요는 없습니다. 높이가 아니라 모양을 봅니다',
        ],
      },
    },
    {
      id: 'mistakes',
      title: MISTAKES,
      items: {
        'zh-Hant': ['兩個數字一起變 不代表是一個造成另一個', '標題寫出看到什麼 例如越熱賣越多'],
        en: [
          'Two numbers that move together do not prove that one causes the other',
          'Say what there is to see in the title, such as "The hotter, the more we sell"',
        ],
        ja: [
          '一緒に変わっても、一方がもう一方の原因とは限らない',
          'タイトルには図から読み取れることを書く　「暑いほど売れる」など',
        ],
        ko: [
          '함께 변한다고 해서 한쪽이 원인이라는 뜻은 아닙니다',
          '제목에 보이는 것을 씁니다. ‘더울수록 많이 팔린다’ 등',
        ],
      },
    },
  ],
  'pie-chart': [
    {
      id: 'data',
      title: DATA,
      items: {
        'zh-Hant': ['由大到小排 「其他」放最後', '加起來要是一個完整的整體 不能重複算', '最多五塊'],
        en: [
          'Sort from big to small, with "Other" last',
          'The parts have to add up to one whole, with nothing counted twice',
          'Five slices at most',
        ],
        ja: [
          '大きい順に並べ、「その他」は最後',
          '合わせて 1 つの全体になること　二重に数えない',
          '5 つまで',
        ],
        ko: [
          '큰 것부터 정렬하고 ‘기타’는 마지막에 둡니다',
          '모두 합쳐 하나의 전체가 되어야 하며 겹쳐 세지 않습니다',
          '다섯 조각까지입니다',
        ],
      },
    },
    {
      id: 'mistakes',
      title: MISTAKES,
      items: {
        'zh-Hant': [
          '可以複選的問卷不能用圓餅 加起來會超過 100%',
          '兩個圓餅並排很難比 改用堆疊的 Bar Chart',
        ],
        en: [
          'Not for surveys with several answers: they add up to more than 100%',
          'Two pies side by side are hard to compare: use a stacked Bar Chart',
        ],
        ja: [
          '複数回答のアンケートには使わない　合計が 100% を超える',
          '円グラフを 2 つ並べても比べにくい　積み上げの Bar Chart にする',
        ],
        ko: [
          '복수 응답 설문에는 쓰지 않습니다. 합이 100%를 넘습니다',
          '원그래프 두 개는 비교하기 어렵습니다. 누적 Bar Chart를 사용합니다',
        ],
      },
    },
  ],
  'donut-chart': [
    {
      id: 'data',
      title: DATA,
      items: {
        'zh-Hant': ['由大到小排 「其他」放最後', '加起來要是一個完整的整體 不能重複算', '最多五塊'],
        en: [
          'Sort from big to small, with "Other" last',
          'The parts have to add up to one whole, with nothing counted twice',
          'Five slices at most',
        ],
        ja: [
          '大きい順に並べ、「その他」は最後',
          '合わせて 1 つの全体になること　二重に数えない',
          '5 つまで',
        ],
        ko: [
          '큰 것부터 정렬하고 ‘기타’는 마지막에 둡니다',
          '모두 합쳐 하나의 전체가 되어야 하며 겹쳐 세지 않습니다',
          '다섯 조각까지입니다',
        ],
      },
    },
    {
      id: 'mistakes',
      title: MISTAKES,
      items: {
        'zh-Hant': [
          '可以複選的問卷不能用圓餅 加起來會超過 100%',
          '兩個圓餅並排很難比 改用堆疊的 Bar Chart',
        ],
        en: [
          'Not for surveys with several answers: they add up to more than 100%',
          'Two pies side by side are hard to compare: use a stacked Bar Chart',
        ],
        ja: [
          '複数回答のアンケートには使わない　合計が 100% を超える',
          '円グラフを 2 つ並べても比べにくい　積み上げの Bar Chart にする',
        ],
        ko: [
          '복수 응답 설문에는 쓰지 않습니다. 합이 100%를 넘습니다',
          '원그래프 두 개는 비교하기 어렵습니다. 누적 Bar Chart를 사용합니다',
        ],
      },
    },
  ],
};
