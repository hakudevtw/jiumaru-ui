import type { Lang } from './i18n';

/** A heading per example key, named after what the reader wants to do, with an optional remark. */
export const TITLES: Record<string, { title: Record<Lang, string>; note?: Record<Lang, string> }> =
  {
    icon: { title: { 'zh-Hant': '搭配 icon', en: 'With an icon', ja: 'アイコンを添える' } },
    link: { title: { 'zh-Hant': '當作連結', en: 'As a link', ja: 'リンクにする' } },
    button: { title: { 'zh-Hant': '旁邊放按鈕', en: 'With a button', ja: 'ボタンを並べる' } },
    list: { title: { 'zh-Hant': '清單與全選', en: 'A list with select all', ja: '一覧と全選択' } },
    value: { title: { 'zh-Hant': '顯示目前的值', en: 'Showing the value', ja: '現在の値を表示' } },
    label: {
      title: { 'zh-Hant': '附文字和百分比', en: 'With a label', ja: 'ラベルと割合を添える' },
    },
    user: { title: { 'zh-Hant': '頭像加名字', en: 'With a name', ja: '名前を添える' } },
    actions: {
      title: {
        'zh-Hant': '每列有狀態和操作',
        en: 'Status and row actions',
        ja: '状態と行ごとの操作',
      },
    },
    action: { title: { 'zh-Hant': '附復原按鈕', en: 'With an action', ja: '操作ボタンを付ける' } },
    caption: {
      title: { 'zh-Hant': '加上表格說明', en: 'With a caption', ja: 'キャプションを付ける' },
    },
    checkbox: { title: { 'zh-Hant': '可勾選的項目', en: 'Checkbox items', ja: 'チェック項目' } },
    close: { title: { 'zh-Hant': '加上關閉按鈕', en: 'Close button', ja: '閉じるボタン' } },
    disabled: { title: { 'zh-Hant': '停用', en: 'Disabled', ja: '無効' } },
    ellipsis: { title: { 'zh-Hant': '省略中間項目', en: 'Collapsed items', ja: '途中を省略する' } },
    fieldset: { title: { 'zh-Hant': '把欄位分組', en: 'Group fields', ja: '項目をまとめる' } },
    form: { title: { 'zh-Hant': '在裡面放表單', en: 'With a form', ja: 'フォームを入れる' } },
    group: { title: { 'zh-Hant': '單選一組', en: 'One of a group', ja: 'グループから 1 つ' } },
    description: { title: { 'zh-Hant': '附說明', en: 'With description', ja: '説明付き' } },
    error: {
      title: { 'zh-Hant': '錯誤訊息', en: 'Error message', ja: 'エラーメッセージ' },
      note: {
        'zh-Hant': '沒選就按送出，看訊息出現。',
        en: 'Submit without choosing to see the message.',
        ja: '選ばずに送信するとメッセージが出ます。',
      },
    },
    groups: { title: { 'zh-Hant': '分組選項', en: 'Grouped options', ja: '選択肢をグループ化' } },
    horizontal: { title: { 'zh-Hant': '橫向排列', en: 'Horizontal', ja: '横並び' } },
    indeterminate: { title: { 'zh-Hant': '部分勾選', en: 'Indeterminate', ja: '一部選択' } },
    invalid: {
      title: { 'zh-Hant': '標示錯誤', en: 'Invalid', ja: 'エラー表示' },
      note: {
        'zh-Hant': '要連同錯誤訊息一起顯示時，改用 Field。',
        en: 'To show a message with it, use Field.',
        ja: 'メッセージも出すときは Field を使います。',
      },
    },
    left: { title: { 'zh-Hant': '從左側滑出', en: 'From the left', ja: '左から出す' } },
    loading: {
      title: { 'zh-Hant': '載入中與停用', en: 'Loading and disabled', ja: '読み込み中と無効' },
    },
    multiple: { title: { 'zh-Hant': '可同時多個', en: 'Several at once', ja: '複数を同時に' } },
    noclose: {
      title: { 'zh-Hant': '不要 × 按鈕', en: 'Without the × button', ja: '× ボタンなし' },
      note: {
        'zh-Hant': '`Esc` 和點外面仍然可以關閉。',
        en: 'Escape and outside presses still close it.',
        ja: '`Esc` と外側のクリックでは閉じられます。',
      },
    },
    open: { title: { 'zh-Hant': '預設展開', en: 'Open by default', ja: '最初から開く' } },
    position: { title: { 'zh-Hant': '改變出現位置', en: 'Position', ja: '表示位置' } },
    profile: { title: { 'zh-Hant': '頭像加文字', en: 'Avatar and text', ja: 'アバターと文章' } },
    radio: { title: { 'zh-Hant': '單選項目', en: 'Radio items', ja: 'ラジオ項目' } },
    range: {
      title: { 'zh-Hant': '選一個範圍', en: 'Range', ja: '範囲を選ぶ' },
      note: {
        'zh-Hant': '傳陣列就有兩個滑塊。',
        en: 'Pass an array to get two thumbs.',
        ja: '配列を渡すとつまみが 2 つになります。',
      },
    },
    rows: { title: { 'zh-Hant': '指定高度', en: 'Set the height', ja: '高さを指定する' } },
    side: { title: { 'zh-Hant': '改變彈出方向', en: 'Side', ja: '出る向き' } },
    sizes: { title: { 'zh-Hant': '大小', en: 'Sizes', ja: 'サイズ' } },
    steps: { title: { 'zh-Hant': '固定間距', en: 'Steps', ja: '刻み幅' } },
    submenu: { title: { 'zh-Hant': '子選單', en: 'Submenu', ja: 'サブメニュー' } },
    types: { title: { 'zh-Hant': '成功、警告等類型', en: 'Types', ja: '種類' } },
    validation: { title: { 'zh-Hant': '檢查輸入', en: 'Validation', ja: '入力チェック' } },
    variants: { title: { 'zh-Hant': '樣式', en: 'Variants', ja: 'バリエーション' } },
    vertical: { title: { 'zh-Hant': '直向', en: 'Vertical', ja: '縦向き' } },
  };
