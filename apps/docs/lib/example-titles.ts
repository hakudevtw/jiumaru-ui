import type { Lang } from './i18n';

/** A heading per example key, named after what the reader wants to do, with an optional remark. */
export const TITLES: Record<string, { title: Record<Lang, string>; note?: Record<Lang, string> }> =
  {
    icon: {
      title: {
        'zh-Hant': '搭配 icon',
        en: 'With an icon',
        ja: 'アイコンを添える',
        ko: '아이콘 포함',
      },
    },
    link: {
      title: { 'zh-Hant': '當作連結', en: 'As a link', ja: 'リンクにする', ko: '링크로 사용' },
    },
    button: {
      title: {
        'zh-Hant': '旁邊放按鈕',
        en: 'With a button',
        ja: 'ボタンを並べる',
        ko: '버튼 포함',
      },
    },
    list: {
      title: {
        'zh-Hant': '清單與全選',
        en: 'A list with select all',
        ja: '一覧と全選択',
        ko: '목록과 전체 선택',
      },
    },
    value: {
      title: {
        'zh-Hant': '顯示目前的值',
        en: 'Showing the value',
        ja: '現在の値を表示',
        ko: '현재 값 표시',
      },
    },
    'custom-day': {
      title: {
        'zh-Hant': '自訂日期格的內容',
        en: 'Custom day content',
        ja: '日付マスの中身を変える',
        ko: '날짜 칸 내용 바꾸기',
      },
    },
    drawer: {
      title: {
        'zh-Hant': '電腦用彈出框 手機用抽屜',
        en: 'A popover on a computer, a drawer on a phone',
        ja: 'パソコンはポップオーバー、スマホはドロワー',
        ko: '컴퓨터에서는 팝오버, 휴대폰에서는 드로어',
      },
    },
    unavailable: {
      title: {
        'zh-Hant': '部分日期不能選',
        en: 'Some days unavailable',
        ja: '選べない日がある',
        ko: '일부 날짜 선택 불가',
      },
    },
    label: {
      title: {
        'zh-Hant': '說明正在做什麼、做到多少',
        en: 'Saying what is in progress',
        ja: '何がどこまで進んだかを示す',
        ko: '무엇이 얼마나 진행됐는지 표시',
      },
    },
    shapes: {
      title: {
        'zh-Hant': '形狀',
        en: 'Shapes',
        ja: '形',
        ko: '모양',
      },
      note: {
        'zh-Hant': '圓形有三種粗糙度 貼紙只有一種',
        en: 'The circle has three roughness levels, the sticker has one',
        ja: '丸は粗さが 3 段階　ステッカーは 1 種類',
        ko: '원은 거칠기가 세 단계, 스티커는 한 가지',
      },
    },
    user: {
      title: {
        'zh-Hant': '顯示使用者',
        en: 'Showing who a user is',
        ja: 'ユーザーを表示する',
        ko: '사용자 표시',
      },
    },
    actions: {
      title: {
        'zh-Hant': '每列有狀態和操作',
        en: 'Status and row actions',
        ja: '状態と行ごとの操作',
        ko: '상태와 행별 작업',
      },
    },
    action: {
      title: {
        'zh-Hant': '附復原按鈕',
        en: 'With an action',
        ja: '操作ボタンを付ける',
        ko: '실행 취소 버튼 포함',
      },
    },
    caption: {
      title: {
        'zh-Hant': '加上表格說明',
        en: 'With a caption',
        ja: 'キャプションを付ける',
        ko: '표 설명 추가',
      },
    },
    checkbox: {
      title: {
        'zh-Hant': '可勾選的項目',
        en: 'Checkbox items',
        ja: 'チェック項目',
        ko: '체크박스 항목',
      },
    },
    close: {
      title: { 'zh-Hant': '加上關閉按鈕', en: 'Close button', ja: '閉じるボタン', ko: '닫기 버튼' },
    },
    disabled: { title: { 'zh-Hant': '停用', en: 'Disabled', ja: '無効', ko: '비활성화' } },
    ellipsis: {
      title: {
        'zh-Hant': '省略中間項目',
        en: 'Collapsed items',
        ja: '途中を省略する',
        ko: '중간 항목 생략',
      },
    },
    fieldset: {
      title: { 'zh-Hant': '把欄位分組', en: 'Group fields', ja: '項目をまとめる', ko: '항목 묶기' },
    },
    form: {
      title: {
        'zh-Hant': '在裡面放表單',
        en: 'With a form',
        ja: 'フォームを入れる',
        ko: '양식 넣기',
      },
    },
    group: {
      title: {
        'zh-Hant': '單選一組',
        en: 'One of a group',
        ja: 'グループから 1 つ',
        ko: '그룹에서 하나 선택',
      },
    },
    description: {
      title: { 'zh-Hant': '附說明', en: 'With description', ja: '説明付き', ko: '설명 포함' },
    },
    error: {
      title: {
        'zh-Hant': '錯誤訊息',
        en: 'Error message',
        ja: 'エラーメッセージ',
        ko: '오류 메시지',
      },
      note: {
        'zh-Hant': '沒選就按送出 看訊息出現',
        en: 'Submit with nothing selected to see the error',
        ja: '選ばずに送信するとメッセージが出ます',
        ko: '선택하지 않고 제출하면 메시지가 나타납니다',
      },
    },
    groups: {
      title: {
        'zh-Hant': '分組選項',
        en: 'Grouped options',
        ja: '選択肢をグループ化',
        ko: '선택지 그룹',
      },
    },
    horizontal: { title: { 'zh-Hant': '橫向排列', en: 'Horizontal', ja: '横並び', ko: '가로' } },
    invalid: {
      title: { 'zh-Hant': '標示錯誤', en: 'Invalid', ja: 'エラー表示', ko: '오류 표시' },
      note: {
        'zh-Hant': '要連同錯誤訊息一起顯示時 改用 Field',
        en: 'To show a message with it, use Field',
        ja: 'メッセージも出すときは Field を使います',
        ko: '메시지를 함께 보여 주려면 Field를 사용합니다',
      },
    },
    left: {
      title: {
        'zh-Hant': '從左側滑出',
        en: 'From the left',
        ja: '左から出す',
        ko: '왼쪽에서 열기',
      },
    },
    loading: {
      title: {
        'zh-Hant': '載入中與停用',
        en: 'Loading and disabled',
        ja: '読み込み中と無効',
        ko: '로딩과 비활성화',
      },
    },
    multiple: {
      title: {
        'zh-Hant': '可同時多個',
        en: 'Several at once',
        ja: '複数を同時に',
        ko: '여러 개 선택',
      },
    },
    noclose: {
      title: {
        'zh-Hant': '不要 × 按鈕',
        en: 'Without the × button',
        ja: '× ボタンなし',
        ko: '× 버튼 없이',
      },
      note: {
        'zh-Hant': '`Esc` 和點外面仍然可以關閉',
        en: 'Escape and outside presses still close it',
        ja: '`Esc` と外側のクリックでは閉じられます',
        ko: '`Esc` 키나 바깥 클릭으로는 여전히 닫힙니다',
      },
    },
    open: {
      title: {
        'zh-Hant': '預設展開',
        en: 'Open by default',
        ja: '最初から開く',
        ko: '처음부터 펼치기',
      },
    },
    position: { title: { 'zh-Hant': '改變出現位置', en: 'Position', ja: '表示位置', ko: '위치' } },
    profile: {
      title: {
        'zh-Hant': '個人資料載入中',
        en: 'A profile still loading',
        ja: 'プロフィールの読み込み中',
        ko: '프로필을 불러오는 중',
      },
    },
    radio: {
      title: { 'zh-Hant': '單選項目', en: 'Radio items', ja: 'ラジオ項目', ko: '라디오 항목' },
    },
    range: {
      title: { 'zh-Hant': '選一個範圍', en: 'Range', ja: '範囲を選ぶ', ko: '범위' },
      note: {
        'zh-Hant': '傳陣列就有兩個滑塊',
        en: 'Pass an array to get two thumbs',
        ja: '配列を渡すとつまみが 2 つになります',
        ko: '배열을 전달하면 손잡이가 두 개가 됩니다',
      },
    },
    rows: {
      title: { 'zh-Hant': '指定高度', en: 'Set the height', ja: '高さを指定する', ko: '높이 지정' },
    },
    side: { title: { 'zh-Hant': '改變彈出方向', en: 'Side', ja: '出る向き', ko: '방향' } },
    sizes: { title: { 'zh-Hant': '大小', en: 'Sizes', ja: 'サイズ', ko: '크기' } },
    steps: { title: { 'zh-Hant': '固定間距', en: 'Steps', ja: '刻み幅', ko: '일정 간격' } },
    submenu: { title: { 'zh-Hant': '子選單', en: 'Submenu', ja: 'サブメニュー', ko: '하위 메뉴' } },
    types: { title: { 'zh-Hant': '成功、警告等類型', en: 'Types', ja: '種類', ko: '종류' } },
    validation: {
      title: { 'zh-Hant': '檢查輸入', en: 'Validation', ja: '入力チェック', ko: '유효성 검사' },
    },
    variants: { title: { 'zh-Hant': '樣式', en: 'Variants', ja: 'バリエーション', ko: '스타일' } },
    vertical: { title: { 'zh-Hant': '直向', en: 'Vertical', ja: '縦向き', ko: '세로' } },
    footer: {
      title: {
        'zh-Hant': '固定頁首和頁尾',
        en: 'Header and footer',
        ja: 'ヘッダーとフッター',
        ko: '머리글과 바닥글',
      },
      note: {
        'zh-Hant': '`SheetHeader` 和 `SheetFooter` 固定在上下 只有中間捲動',
        en: '`SheetHeader` and `SheetFooter` stay put; only the middle scrolls',
        ja: '`SheetHeader` と `SheetFooter` は固定され、中央だけがスクロールします',
        ko: '`SheetHeader`와 `SheetFooter`는 고정되고 가운데만 스크롤됩니다',
      },
    },
    parts: {
      title: { 'zh-Hant': '卡片的分區', en: 'Card parts', ja: 'カードの構成', ko: '카드의 구성' },
      note: {
        'zh-Hant': '`CardHeader`、`CardContent`、`CardFooter` 右上角放 `CardAction`',
        en: '`CardHeader`, `CardContent` and `CardFooter`, with `CardAction` in the corner',
        ja: '`CardHeader`、`CardContent`、`CardFooter` と右上の `CardAction`',
        ko: '`CardHeader`, `CardContent`, `CardFooter`와 오른쪽 위의 `CardAction`',
      },
    },
    'header-footer': {
      title: {
        'zh-Hant': '固定頁首和頁尾',
        en: 'Header and footer',
        ja: 'ヘッダーとフッター',
        ko: '머리글과 바닥글',
      },
      note: {
        'zh-Hant': '`DrawerHeader` 和 `DrawerFooter` 固定在上下 只有中間捲動',
        en: '`DrawerHeader` and `DrawerFooter` stay put; only the middle scrolls',
        ja: '`DrawerHeader` と `DrawerFooter` は固定され、中央だけがスクロールします',
        ko: '`DrawerHeader`와 `DrawerFooter`는 고정되고 가운데만 스크롤됩니다',
      },
    },
    total: {
      title: { 'zh-Hant': '合計列', en: 'Totals', ja: '合計行', ko: '합계' },
      note: {
        'zh-Hant': '`TableFooter` 放合計',
        en: '`TableFooter` holds the totals',
        ja: '`TableFooter` に合計を置きます',
        ko: '`TableFooter`에 합계를 넣습니다',
      },
    },
    days: {
      title: {
        'zh-Hant': '選一段日期',
        en: 'A range of days',
        ja: '期間を選ぶ',
        ko: '기간 선택',
      },
    },
    cells: {
      title: {
        'zh-Hant': '自己決定格子內容',
        en: 'Your own cells',
        ja: 'セルの中身を決める',
        ko: '셀 내용 바꾸기',
      },
      note: {
        'zh-Hant': '`cell` 決定顯示什麼 排序和搜尋仍然看原本的值',
        en: '`cell` changes what is shown; sorting and searching still use the value',
        ja: '`cell` は表示だけを変え、並べ替えと検索は元の値を使います',
        ko: '`cell`은 표시만 바꾸고, 정렬과 검색은 원래 값을 사용합니다',
      },
    },
    loop: {
      title: {
        'zh-Hant': '繞回第一張',
        en: 'Looping back to the first',
        ja: '最初に戻る',
        ko: '처음으로 되돌아가기',
      },
    },
    banner: {
      title: { 'zh-Hant': '放圖片', en: 'Pictures', ja: '画像を入れる', ko: '이미지 넣기' },
      note: {
        'zh-Hant': '圖片外面包一層 `Card` 就有手繪框',
        en: 'A `Card` round each picture gives it a hand-drawn frame',
        ja: '画像を `Card` で包むと、手描きの枠がつきます',
        ko: '이미지를 `Card`로 감싸면 손그림 테두리가 생깁니다',
      },
    },
    several: {
      title: {
        'zh-Hant': '一次看好幾張',
        en: 'Several at once',
        ja: '一度に数枚見せる',
        ko: '한 번에 여러 장',
      },
      note: {
        'zh-Hant': '在 `CarouselContent` 設 `--sk-carousel-size` 手機上會變回一張',
        en: 'Set `--sk-carousel-size` on `CarouselContent`; a phone still shows one',
        ja: '`CarouselContent` に `--sk-carousel-size` を設定　スマホでは1枚',
        ko: '`CarouselContent`에 `--sk-carousel-size`를 설정합니다. 모바일에서는 한 장씩 보입니다',
      },
    },
    dialog: {
      title: {
        'zh-Hant': '放進視窗 用快捷鍵打開',
        en: 'In a window, with a shortcut',
        ja: 'ウィンドウに入れてショートカットで開く',
        ko: '창에 넣고 단축키로 열기',
      },
    },
    hidden: {
      title: {
        'zh-Hant': '整個收起來',
        en: 'Closing all the way',
        ja: '完全に閉じる',
        ko: '완전히 접기',
      },
    },
    'bar-stacked': {
      title: { 'zh-Hant': '堆疊', en: 'Stacked', ja: '積み上げ', ko: '누적' },
      note: {
        'zh-Hant': '看每一季總共多少 順便看組成 中間那段比較難互相比',
        en: 'For the total of each place and what makes it up; the middle parts are harder to compare',
        ja: '合計と内訳を見る　真ん中の部分は比べにくい',
        ko: '합계와 구성을 봅니다. 가운데 부분은 서로 비교하기 어렵습니다',
      },
    },
    'bar-horizontal': {
      title: { 'zh-Hant': '橫的', en: 'Horizontal', ja: '横向き', ko: '가로' },
      note: {
        'zh-Hant': '名稱長或類別多時用 沒有天生順序就由大到小排',
        en: 'For long names or many things. Sort by value when they have no order of their own',
        ja: '名前が長いときや項目が多いとき　順番がなければ大きい順に並べる',
        ko: '이름이 길거나 항목이 많을 때 씁니다. 순서가 없으면 큰 값부터 정렬합니다',
      },
    },
    'bar-target': {
      title: { 'zh-Hant': '目標線', en: 'A target line', ja: '目標線', ko: '목표선' },
      note: {
        'zh-Hant': '`target` 畫一條線 旁邊寫名稱和數字 預設黑色 想換顏色就填 `color`',
        en: '`target` draws a line with its name and number beside it, in ink unless you give a `color`',
        ja: '`target` で線を引き、横に名前と数字を書く　色は `color` で変えられる',
        ko: '`target`은 선을 긋고 옆에 이름과 숫자를 씁니다. 색은 `color`로 바꿉니다',
      },
    },
    'bar-values': {
      title: {
        'zh-Hant': '頂端標數字',
        en: 'Numbers on the bars',
        ja: '棒の上に数字',
        ko: '막대 위에 숫자',
      },
      note: {
        'zh-Hant': '`values` 把數字寫在每根的頂端 堆疊的只寫總數',
        en: '`values` writes each number at the end of its bar, and only the total on a stack',
        ja: '`values` で棒の先に数字を書く　積み上げは合計だけ',
        ko: '`values`는 막대 끝에 숫자를 씁니다. 누적 막대는 합계만 씁니다',
      },
    },
    'bar-highlight': {
      title: {
        'zh-Hant': '只強調一根',
        en: 'One bar stands out',
        ja: '1 本だけ目立たせる',
        ko: '하나만 강조',
      },
      note: {
        'zh-Hant': '`highlight` 填要看的那一根的名稱 其他變灰',
        en: 'Give `highlight` the name of the bar to look at, and the others turn grey',
        ja: '`highlight` に見せたい棒の名前を書くと、ほかは灰色になる',
        ko: '`highlight`에 강조할 막대의 이름을 쓰면 나머지는 회색이 됩니다',
      },
    },
    'area-stacked': {
      title: {
        'zh-Hant': '兩組以上會疊起來',
        en: 'Several are stacked',
        ja: '2 つ以上は積み上げ',
        ko: '둘 이상이면 쌓기',
      },
      note: {
        'zh-Hant': '最上面那條線是總數 最重要的放第一個 它在最底下最好讀',
        en: 'The top line is the total. Put the one that matters first: at the bottom it is easiest to read',
        ja: 'いちばん上の線が合計　大事なものを最初に書くと、下に来て読みやすい',
        ko: '맨 위 선이 합계입니다. 중요한 것을 맨 먼저 쓰면 맨 아래에 놓여 읽기 쉽습니다',
      },
    },
    'area-target': {
      title: {
        'zh-Hant': '改顏色和目標線',
        en: 'A colour and a target',
        ja: '色と目標線',
        ko: '색과 목표선',
      },
      note: {
        'zh-Hant': '`color` 和 `target` 的用法跟 Line Chart 一樣',
        en: '`color` and `target` work as they do in Line Chart',
        ja: '`color` と `target` は Line Chart と同じ',
        ko: '`color`와 `target`은 Line Chart와 같습니다',
      },
    },
    'heatmap-key': {
      title: { 'zh-Hant': '不寫數字', en: 'Without numbers', ja: '数字なし', ko: '숫자 없이' },
      note: {
        'zh-Hant': '`values={false}` 改用一排深淺當圖例',
        en: '`values={false}` gives a key from less to more instead',
        ja: '`values={false}` にすると濃淡の凡例になる',
        ko: '`values={false}`로 하면 농도 범례가 나옵니다',
      },
    },
    'bar-mirrored': {
      title: { 'zh-Hant': '背對背', en: 'Back to back', ja: '左右に並べる', ko: '마주 보기' },
      note: {
        'zh-Hant': '一邊寫負數 用 `stacked horizontal` 再把負號藏起來',
        en: 'Give one side negative numbers, stack them sideways and hide the sign',
        ja: '片側を負の数にして横に積み、符号を隠す',
        ko: '한쪽을 음수로 주고 가로로 쌓은 뒤 부호를 숨깁니다',
      },
    },
    'bar-table': {
      title: { 'zh-Hant': '附資料表', en: 'With its table', ja: '表と一緒に', ko: '표와 함께' },
      note: {
        'zh-Hant': '要讀出確切數字時 把表格放在圖下面',
        en: 'Put a table under the chart when the exact numbers matter',
        ja: '正確な数字が必要なら下に表を置く',
        ko: '정확한 숫자가 필요하면 아래에 표를 둡니다',
      },
    },
    'line-limits': {
      title: {
        'zh-Hant': '上下限（管理圖）',
        en: 'Limits (control chart)',
        ja: '上限と下限（管理図）',
        ko: '상한과 하한 (관리도)',
      },
      note: {
        'zh-Hant': '上下限各畫一條虛線 超出去的點一眼看得到',
        en: 'Two dashed lines for the limits, so a point outside them stands out',
        ja: '上限と下限を破線で引くと、外れた点がすぐ分かる',
        ko: '상한과 하한을 점선으로 그으면 벗어난 점이 바로 보입니다',
      },
    },
    'sparkline-table': {
      title: { 'zh-Hant': '放在表格裡', en: 'In a table', ja: '表の中に', ko: '표 안에 넣기' },
      note: {
        'zh-Hant': '每一條都用自己的高低 所以只看走勢 不要互相比高度 每一條放同一段時間',
        en: 'Each line has a scale of its own: read its direction, do not compare heights. Give them all the same stretch of time',
        ja: '線ごとに目盛りが違うので、向きだけを見て高さは比べない　期間はそろえる',
        ko: '선마다 눈금이 다르므로 방향만 보고 높이는 비교하지 않습니다. 기간은 모두 같게 합니다',
      },
    },
    'scatter-groups': {
      title: { 'zh-Hant': '分組', en: 'Groups', ja: 'グループ分け', ko: '그룹 나누기' },
      note: {
        'zh-Hant': '`group` 填分組的欄位 形狀和深淺會自動分配 最多三組',
        en: '`group` names the value to sort by. Shapes and shades are given out for you, up to three groups',
        ja: '`group` に分ける項目を書くと、形と濃さを自動で割り当てる　3 つまで',
        ko: '`group`에 나눌 항목을 쓰면 모양과 농도가 자동으로 정해집니다. 세 그룹까지입니다',
      },
    },
    'scatter-colors': {
      title: {
        'zh-Hant': '分組加顏色',
        en: 'Groups in colour',
        ja: '色で分ける',
        ko: '색으로 나누기',
      },
      note: {
        'zh-Hant': '`colors` 照順序填 CSS 顏色 形狀還是不一樣 分不出顏色的人也看得懂',
        en: '`colors` takes CSS colours in order. The shapes still differ, for those who cannot tell the colours apart',
        ja: '`colors` に CSS の色を順番に書く\u3000形も違うので色が見分けにくい人にも伝わる',
        ko: '`colors`에 CSS 색을 순서대로 씁니다. 모양도 달라서 색을 구별하기 어려운 사람도 알아볼 수 있습니다',
      },
    },
    'pie-inside': {
      title: {
        'zh-Hant': '數字寫在裡面',
        en: 'Numbers inside',
        ja: '中に数字を書く',
        ko: '안에 숫자 쓰기',
      },
      note: {
        'zh-Hant': '加上 `inside` 太小塊寫不下 數字會留在名稱旁邊',
        en: 'Add `inside`. A slice too small for its number keeps it beside the name',
        ja: '`inside` を付ける\u3000小さすぎるものは名前の横に残る',
        ko: '`inside`를 붙입니다. 너무 작은 조각의 숫자는 이름 옆에 남습니다',
      },
    },
    'donut-inside': {
      title: {
        'zh-Hant': '數字寫在裡面',
        en: 'Numbers inside',
        ja: '中に数字を書く',
        ko: '안에 숫자 쓰기',
      },
      note: {
        'zh-Hant': '加上 `inside` 太小塊寫不下 數字會留在名稱旁邊',
        en: 'Add `inside`. A slice too small for its number keeps it beside the name',
        ja: '`inside` を付ける\u3000小さすぎるものは名前の横に残る',
        ko: '`inside`를 붙입니다. 너무 작은 조각의 숫자는 이름 옆에 남습니다',
      },
    },
    'pie-values': {
      title: {
        'zh-Hant': '寫數字 不寫百分比',
        en: 'Numbers instead of percentages',
        ja: '割合ではなく数字',
        ko: '비율 대신 숫자',
      },
      note: {
        'zh-Hant': '`show="value"` 會寫原本的數字',
        en: '`show="value"` writes the numbers as they are',
        ja: '`show="value"` で元の数字を書く',
        ko: '`show="value"`는 원래 숫자를 씁니다',
      },
    },
    'pie-one': {
      title: {
        'zh-Hant': '只強調一塊',
        en: 'One slice stands out',
        ja: '1 つだけ目立たせる',
        ko: '한 조각만 강조',
      },
      note: {
        'zh-Hant': '用 `looks` 照順序選花紋 重要的那塊用實心',
        en: '`looks` picks the filling of each slice in order. Give the one that matters the solid one',
        ja: '`looks` で順番に塗りを選ぶ　大事なものだけ黒に',
        ko: '`looks`로 순서대로 무늬를 고릅니다. 중요한 조각만 검정으로 둡니다',
      },
    },
    'donut-colors': {
      title: { 'zh-Hant': '改顏色', en: 'Colours', ja: '色を変える', ko: '색 바꾸기' },
      note: {
        'zh-Hant': '`colors` 照順序填 CSS 顏色',
        en: '`colors` takes CSS colours in order',
        ja: '`colors` に CSS の色を順番に書く',
        ko: '`colors`에 CSS 색을 순서대로 씁니다',
      },
    },
    'radial-text': {
      title: {
        'zh-Hant': '中間寫別的字',
        en: 'Something else in the middle',
        ja: '真ん中に別の文字',
        ko: '가운데에 다른 글자',
      },
      note: {
        'zh-Hant': '`max` 是全部完成時的數字 中間的字自己寫',
        en: '`max` is the number when it is all done, and what is in the middle is yours to write',
        ja: '`max` は全部終わったときの数　真ん中の文字は自由',
        ko: '`max`는 모두 끝났을 때의 숫자이고 가운데 글자는 자유롭게 씁니다',
      },
    },
    'radial-several': {
      title: { 'zh-Hant': '並排', en: 'Side by side', ja: '並べる', ko: '나란히' },
      note: {
        'zh-Hant': '最多三四個 再多就用 Bar Chart',
        en: 'Three or four at most; with more, use Bar Chart',
        ja: '3〜4 個まで　それ以上は Bar Chart',
        ko: '서너 개까지, 더 많으면 Bar Chart를 사용합니다',
      },
    },
    'line-target': {
      title: { 'zh-Hant': '目標線', en: 'A target line', ja: '目標線', ko: '목표선' },
      note: {
        'zh-Hant': '一長一短的線只給目標用 不會跟資料的線搞混',
        en: 'The long and short strokes are only for targets, so it is never taken for a series',
        ja: '長短の線は目標専用　データの線と間違えない',
        ko: '길고 짧은 선은 목표에만 써서 데이터 선과 헷갈리지 않습니다',
      },
    },
    'line-names': {
      title: {
        'zh-Hant': '名字直接標在線旁邊',
        en: 'Names beside the lines',
        ja: '線の横に名前を書く',
        ko: '선 옆에 이름 쓰기',
      },
      note: {
        'zh-Hant': '`names="end"` 就不用回頭對圖例 名字太近會自己錯開',
        en: 'With `names="end"` there is no legend to look back at; names that would touch move apart',
        ja: '`names="end"` なら凡例を見返さなくてよい　近すぎる名前は自動でずれる',
        ko: '`names="end"`이면 범례를 다시 볼 필요가 없습니다. 이름이 겹치면 저절로 벌어집니다',
      },
    },
    fills: {
      title: {
        'zh-Hant': '四種花紋',
        en: 'Four fills',
        ja: '4 種類の塗り',
        ko: '네 가지 무늬',
      },
      note: {
        'zh-Hant': '照順序是空白、實心、網點、格子 想自己選就填 `look`',
        en: 'They come in this order: plain, solid, dots, grid. Pick your own with `look`',
        ja: '順番に無地、黒、ドット、格子　自分で選ぶなら `look`',
        ko: '순서대로 무지, 검정, 점, 격자입니다. 직접 고르려면 `look`을 씁니다',
      },
    },
    'bar-colors': {
      title: {
        'zh-Hant': '改顏色',
        en: 'Colours',
        ja: '色を変える',
        ko: '색 바꾸기',
      },
      note: {
        'zh-Hant': '`color` 填任何 CSS 顏色 想全站統一就在 CSS 設 `--sk-chart-1` 到 `--sk-chart-5`',
        en: '`color` takes any CSS colour. For a whole site, set `--sk-chart-1` to `--sk-chart-5` in your CSS',
        ja: '`color` には CSS の色をそのまま書けます　サイト全体なら CSS で `--sk-chart-1`〜`--sk-chart-5` を設定',
        ko: '`color`에는 어떤 CSS 색이든 쓸 수 있습니다. 사이트 전체라면 CSS에서 `--sk-chart-1`~`--sk-chart-5`를 설정합니다',
      },
    },
    'line-colors': {
      title: {
        'zh-Hant': '改顏色',
        en: 'Colours',
        ja: '色を変える',
        ko: '색 바꾸기',
      },
      note: {
        'zh-Hant': '`color` 填任何 CSS 顏色 想全站統一就在 CSS 設 `--sk-chart-1` 到 `--sk-chart-5`',
        en: '`color` takes any CSS colour. For a whole site, set `--sk-chart-1` to `--sk-chart-5` in your CSS',
        ja: '`color` には CSS の色をそのまま書けます　サイト全体なら CSS で `--sk-chart-1`〜`--sk-chart-5` を設定',
        ko: '`color`에는 어떤 CSS 색이든 쓸 수 있습니다. 사이트 전체라면 CSS에서 `--sk-chart-1`~`--sk-chart-5`를 설정합니다',
      },
    },
    'one-line': {
      title: {
        'zh-Hant': '只有一條線',
        en: 'One line',
        ja: '線が 1 本',
        ko: '선 하나',
      },
      note: {
        'zh-Hant': '數字都很接近時 用 `min` 讓左邊不從 0 開始',
        en: 'When the numbers are all close together, `min` starts the side above 0',
        ja: '数字が近いときは `min` で 0 以外から始められます',
        ko: '숫자가 서로 비슷하면 `min`으로 0이 아닌 값부터 시작합니다',
      },
    },
    gap: {
      title: {
        'zh-Hant': '缺一天的資料',
        en: 'A missing day',
        ja: 'データが抜けた日',
        ko: '빠진 날',
      },
      note: {
        'zh-Hant': '沒有數字的地方填 `null` 線會斷開 不會當成 0',
        en: 'Use `null` where there is no number: the line breaks instead of dropping to 0',
        ja: '数字がないところは `null`　線は 0 に落ちず途切れます',
        ko: '숫자가 없는 곳은 `null`로 둡니다. 0으로 떨어지지 않고 선이 끊깁니다',
      },
    },
  };
