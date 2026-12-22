import type { Lang } from './i18n';

type Text = Record<Lang, string>;

/** When to reach for a component and when to use something else. */
export const GUIDANCE: Record<string, { use: Text; avoid: Text }> = {
  button: {
    use: {
      'zh-Hant': '送出、確認、打開某個東西等動作。',
      en: 'Actions such as submit, confirm or open.',
      ja: '送信、確定、何かを開くなどの操作。',
    },
    avoid: {
      'zh-Hant': '要換頁時用連結，不要用按鈕。',
      en: 'To go to another page, use a link.',
      ja: 'ページ移動にはリンクを使います。',
    },
  },
  field: {
    use: {
      'zh-Hant': '表單欄位需要標籤、說明或錯誤訊息時。',
      en: 'A form control needs a label, help text or an error.',
      ja: 'ラベル、説明、エラーが必要な入力項目。',
    },
    avoid: {
      'zh-Hant': '只有一個搜尋框這種情況，直接用 Input。',
      en: 'A lone search box only needs Input.',
      ja: '検索欄だけなら Input で十分です。',
    },
  },
  input: {
    use: {
      'zh-Hant': '一行的文字、Email、密碼。',
      en: 'One line of text, an email, a password.',
      ja: '1 行の文字、メール、パスワード。',
    },
    avoid: {
      'zh-Hant': '很多行用 Textarea；固定選項用 Select。',
      en: 'Use Textarea for long text and Select for fixed options.',
      ja: '長文は Textarea、決まった選択肢は Select。',
    },
  },
  textarea: {
    use: {
      'zh-Hant': '留言、自我介紹這類多行文字。',
      en: 'Comments, bios and other long text.',
      ja: 'コメントや自己紹介などの長文。',
    },
    avoid: {
      'zh-Hant': '一行就夠的資料用 Input。',
      en: 'Use Input when one line is enough.',
      ja: '1 行で足りるなら Input。',
    },
  },
  select: {
    use: {
      'zh-Hant': '從固定清單選一個，選項大約五個以上。',
      en: 'Pick one from a fixed list of about five or more.',
      ja: '5 個程度以上の決まった項目から 1 つ選ぶ。',
    },
    avoid: {
      'zh-Hant': '只有兩三個選項用 Radio；選項很多要搜尋用 Combobox。',
      en: 'Two or three options: Radio. Long lists that need search: Combobox.',
      ja: '2〜3 個なら Radio、多くて検索したいなら Combobox。',
    },
  },
  combobox: {
    use: {
      'zh-Hant': '清單很長，使用者打字比較快時。',
      en: 'The list is long and typing is faster.',
      ja: '項目が多く、入力した方が早いとき。',
    },
    avoid: {
      'zh-Hant': '不能輸入清單以外的值；選項很少用 Select。',
      en: 'It does not accept free text. For short lists use Select.',
      ja: '一覧にない値は入力できません。少ないなら Select。',
    },
  },
  checkbox: {
    use: {
      'zh-Hant': '可以同時選多個，或同意某件事。',
      en: 'Several choices at once, or agreeing to something.',
      ja: '複数選択や同意の確認。',
    },
    avoid: {
      'zh-Hant': '立刻生效的設定用 Switch。',
      en: 'For a setting that applies immediately, use Switch.',
      ja: 'すぐ反映される設定は Switch。',
    },
  },
  radio: {
    use: {
      'zh-Hant': '少數幾個選項只能選一個，而且想全部看到。',
      en: 'One of a few options, all visible.',
      ja: '少数の選択肢を全部見せて 1 つ選ぶ。',
    },
    avoid: {
      'zh-Hant': '選項多用 Select。',
      en: 'Use Select for many options.',
      ja: '多いときは Select。',
    },
  },
  switch: {
    use: {
      'zh-Hant': '開或關一個設定，切了立刻生效。',
      en: 'Turn a setting on or off, effective at once.',
      ja: '設定のオン・オフ。すぐに反映。',
    },
    avoid: {
      'zh-Hant': '要按送出才生效的用 Checkbox。',
      en: 'If it waits for a submit button, use Checkbox.',
      ja: '送信ボタンで反映するなら Checkbox。',
    },
  },
  slider: {
    use: {
      'zh-Hant': '大概的數值就好，例如音量、價格範圍。',
      en: 'A rough value is fine, like volume or a price range.',
      ja: '音量や価格帯など、おおよその値。',
    },
    avoid: {
      'zh-Hant': '需要精確數字時用 Input。',
      en: 'Use Input for exact numbers.',
      ja: '正確な数値は Input。',
    },
  },
  toggle: {
    use: {
      'zh-Hant': '工具列上按下會停住的選項，例如粗體、對齊。',
      en: 'Toolbar options that stay pressed, like bold or alignment.',
      ja: '太字や配置など、押したままになる操作。',
    },
    avoid: {
      'zh-Hant': '表單裡的是非題用 Checkbox 或 Switch。',
      en: 'Yes/no questions in forms: Checkbox or Switch.',
      ja: 'フォームの可否は Checkbox か Switch。',
    },
  },
  card: {
    use: {
      'zh-Hant': '把相關的內容框在一起。',
      en: 'Group related content in a frame.',
      ja: '関連する内容を枠でまとめる。',
    },
    avoid: {
      'zh-Hant': '整頁只有一塊內容時不需要框。',
      en: 'A page with a single block needs no frame.',
      ja: '内容が 1 つだけなら枠は不要。',
    },
  },
  'sticky-note': {
    use: {
      'zh-Hant': '提醒、隨手記、想引人注意的一小段話。',
      en: 'Reminders, jottings, a short note to notice.',
      ja: 'メモや目立たせたい短い文。',
    },
    avoid: {
      'zh-Hant': '長文或正式內容用 Card。',
      en: 'Use Card for long or formal content.',
      ja: '長文や正式な内容は Card。',
    },
  },
  tape: {
    use: {
      'zh-Hant': '裝飾，讓某個東西像貼上去的。',
      en: 'Decoration that makes something look stuck on.',
      ja: '貼り付けたように見せる飾り。',
    },
    avoid: {
      'zh-Hant': '它沒有功能；不要用它標示狀態。一頁太多會亂。',
      en: 'It does nothing: do not use it for status, and not everywhere.',
      ja: '機能はありません。状態表示には使わず、多用しない。',
    },
  },
  badge: {
    use: {
      'zh-Hant': '狀態、分類、數量這類短標記。',
      en: 'Short marks for status, category or count.',
      ja: '状態、分類、件数などの短い印。',
    },
    avoid: {
      'zh-Hant': '可以按的東西用 Button。',
      en: 'If it can be pressed, use Button.',
      ja: '押せるものは Button。',
    },
  },
  avatar: {
    use: {
      'zh-Hant': '代表一個人。照片用 `src` 傳入；沒有照片時顯示名字的第一個字。',
      en: 'Stands for a person. Pass a photo as src; without one it shows their initial.',
      ja: '人を表すとき。写真は `src` で渡し、ないときは名前の頭文字を表示。',
    },
    avoid: {
      'zh-Hant': '風景、商品等其他圖片，直接用 `img`。',
      en: 'For scenery, products and other pictures, use `img`.',
      ja: '風景や商品などの画像は `img` を使う。',
    },
  },
  separator: {
    use: {
      'zh-Hant': '分開兩段不同的內容。',
      en: 'Divide two different parts.',
      ja: '内容の区切り。',
    },
    avoid: {
      'zh-Hant': '只是要留空白時用間距就好。',
      en: 'For space alone, use spacing.',
      ja: '余白だけなら margin で。',
    },
  },
  skeleton: {
    use: {
      'zh-Hant': '內容還沒載入，但已經知道版面長相。',
      en: 'Content is loading and you know its shape.',
      ja: '読み込み前でレイアウトが分かるとき。',
    },
    avoid: {
      'zh-Hant': '很快就好的操作不用；按鈕裡用 loading。',
      en: 'Skip it for quick actions; buttons have loading.',
      ja: 'すぐ終わる処理には不要。ボタンは loading を。',
    },
  },
  progress: {
    use: {
      'zh-Hant': '上傳、處理這類要等的工作。',
      en: 'Uploads and other work you wait for.',
      ja: 'アップロードなどの待ち時間。',
    },
    avoid: {
      'zh-Hant': '不知道進度時傳 null，不要假裝百分比。',
      en: 'If progress is unknown pass null rather than inventing a number.',
      ja: '進捗が不明なら数値を作らず null を。',
    },
  },
  table: {
    use: {
      'zh-Hant': '多筆資料、每筆欄位相同，需要比較。',
      en: 'Rows with the same columns that people compare.',
      ja: '同じ項目を持つ複数の行を比べる。',
    },
    avoid: {
      'zh-Hant': '排版用途不要用表格。',
      en: 'Do not use it for layout.',
      ja: 'レイアウト目的には使わない。',
    },
  },
  tabs: {
    use: {
      'zh-Hant': '同一個地方切換幾組內容。',
      en: 'Switch between views in the same place.',
      ja: '同じ場所で内容を切り替える。',
    },
    avoid: {
      'zh-Hant': '要換網址的導覽用連結。',
      en: 'Navigation that changes the URL should be links.',
      ja: 'URL が変わる移動はリンクで。',
    },
  },
  accordion: {
    use: {
      'zh-Hant': '常見問題這類大家只看其中幾段的內容。',
      en: 'FAQs and other content people dip into.',
      ja: 'よくある質問など、一部だけ読む内容。',
    },
    avoid: {
      'zh-Hant': '每個人都要看的內容不要收起來。',
      en: 'Do not hide what everyone must read.',
      ja: '全員が読むべき内容は隠さない。',
    },
  },
  breadcrumb: {
    use: {
      'zh-Hant': '層級很深，使用者需要知道自己在哪。',
      en: 'Deep hierarchies where people need their bearings.',
      ja: '階層が深く、現在地を示したいとき。',
    },
    avoid: {
      'zh-Hant': '只有一兩層的網站不需要。',
      en: 'Flat sites do not need it.',
      ja: '1〜2 階層なら不要。',
    },
  },
  pagination: {
    use: {
      'zh-Hant': '清單太長，要分頁而且能跳到某一頁。',
      en: 'Long lists split into pages you can jump between.',
      ja: '長い一覧をページに分ける。',
    },
    avoid: {
      'zh-Hant': '想一直往下看的內容用「載入更多」。',
      en: 'For endless reading, offer “load more”.',
      ja: '続けて読む内容は「もっと見る」。',
    },
  },
  dialog: {
    use: {
      'zh-Hant': '需要使用者專心完成一件小事。',
      en: 'A small task that needs full attention.',
      ja: '集中してほしい小さな作業。',
    },
    avoid: {
      'zh-Hant': '刪除等無法復原的確認用 Alert Dialog。',
      en: 'Irreversible confirmations: Alert Dialog.',
      ja: '取り消せない確認は Alert Dialog。',
    },
  },
  'alert-dialog': {
    use: {
      'zh-Hant': '刪除、覆蓋等做了就回不去的事。',
      en: 'Deleting, overwriting and other one-way actions.',
      ja: '削除や上書きなど戻せない操作。',
    },
    avoid: {
      'zh-Hant': '一般訊息用 Toast 或 Dialog。',
      en: 'Ordinary messages: Toast or Dialog.',
      ja: '通常の通知は Toast か Dialog。',
    },
  },
  sheet: {
    use: {
      'zh-Hant': '側邊的設定、篩選、選單。',
      en: 'Settings, filters or menus from the side.',
      ja: '横から出す設定、絞り込み、メニュー。',
    },
    avoid: {
      'zh-Hant': '手機上從下面拉出比較順手的用 Drawer。',
      en: 'On phones a bottom Drawer is often easier.',
      ja: 'スマホでは下からの Drawer が使いやすいことも。',
    },
  },
  drawer: {
    use: {
      'zh-Hant': '手機上的選項和簡短操作。',
      en: 'Choices and short tasks on phones.',
      ja: 'スマホでの選択や短い操作。',
    },
    avoid: {
      'zh-Hant': '桌面上的主要表單用 Dialog。',
      en: 'Main forms on desktop: Dialog.',
      ja: 'デスクトップの主なフォームは Dialog。',
    },
  },
  popover: {
    use: {
      'zh-Hant': '點一下顯示補充內容，裡面可以操作。',
      en: 'Extra content on press that can be interacted with.',
      ja: '押して表示し、中を操作できる補足。',
    },
    avoid: {
      'zh-Hant': '只有一句提示用 Tooltip。',
      en: 'For a one-line hint use Tooltip.',
      ja: '一言のヒントは Tooltip。',
    },
  },
  'hover-card': {
    use: {
      'zh-Hant': '滑過連結時的預覽。',
      en: 'A preview when hovering a link.',
      ja: 'リンクにホバーしたときのプレビュー。',
    },
    avoid: {
      'zh-Hant': '重要資訊不要只放這裡：觸控裝置沒有滑過。',
      en: 'Keep nothing essential here: touch has no hover.',
      ja: '重要な情報は置かない。タッチにはホバーがない。',
    },
  },
  tooltip: {
    use: {
      'zh-Hant': '說明只有圖示的按鈕。',
      en: 'Explain an icon-only button.',
      ja: 'アイコンだけのボタンの説明。',
    },
    avoid: {
      'zh-Hant': '不能放可以按的內容，也別放必要資訊。',
      en: 'No controls and nothing essential inside.',
      ja: '操作要素や必須情報は入れない。',
    },
  },
  'dropdown-menu': {
    use: {
      'zh-Hant': '一組動作收在按鈕裡。',
      en: 'A set of actions behind a button.',
      ja: 'ボタンにまとめた操作。',
    },
    avoid: {
      'zh-Hant': '是在選一個值時用 Select。',
      en: 'Choosing a value: use Select.',
      ja: '値を選ぶなら Select。',
    },
  },
  'context-menu': {
    use: {
      'zh-Hant': '右鍵選單，給熟手的捷徑。',
      en: 'Right-click shortcuts for frequent users.',
      ja: '慣れた人向けの右クリック操作。',
    },
    avoid: {
      'zh-Hant': '這裡的動作要在別處也找得到。',
      en: 'Every action should also be reachable elsewhere.',
      ja: '同じ操作は他の場所にも置く。',
    },
  },
  toast: {
    use: {
      'zh-Hant': '做完某件事的簡短回報。',
      en: 'Short feedback after something happens.',
      ja: '操作後の短い通知。',
    },
    avoid: {
      'zh-Hant': '需要使用者回應的事用 Dialog。',
      en: 'If a reply is needed, use Dialog.',
      ja: '返答が必要なら Dialog。',
    },
  },
};
