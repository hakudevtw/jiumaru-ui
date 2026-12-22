import type { Lang } from './i18n';

type Text = Record<Lang, string>;

/** When to reach for a component and when to use something else. */
export const GUIDANCE: Record<string, { use: Text; avoid: Text }> = {
  'checkbox-group': {
    use: {
      'zh-Hant': '同一個問題可以勾好幾個答案。',
      en: 'One question with several possible answers.',
      ja: '1 つの質問に複数の答えがあるとき。',
    },
    avoid: {
      'zh-Hant': '只能選一個時用 Radio。',
      en: 'Use Radio when only one can be chosen.',
      ja: '1 つだけ選ぶなら Radio。',
    },
  },
  'number-field': {
    use: {
      'zh-Hant': '數量這類小範圍、需要微調的數字。',
      en: 'Small numbers people nudge, such as a quantity.',
      ja: '数量など、少しずつ調整する数値。',
    },
    avoid: {
      'zh-Hant': '大範圍的概略值用 Slider；電話號碼用 Input。',
      en: 'Use Slider for rough amounts and Input for phone numbers.',
      ja: 'おおよその値は Slider、電話番号は Input。',
    },
  },
  'otp-field': {
    use: {
      'zh-Hant': '簡訊或 email 寄來的短驗證碼。',
      en: 'A short code sent by text or email.',
      ja: 'SMS やメールで届く短いコード。',
    },
    avoid: {
      'zh-Hant': '密碼或長序號用 Input。',
      en: 'Use Input for passwords and long keys.',
      ja: 'パスワードや長いキーは Input。',
    },
  },
  autocomplete: {
    use: {
      'zh-Hant': '有常見答案、但不限於清單的欄位。',
      en: 'There are common answers but others are fine.',
      ja: 'よくある答えはあるが、それ以外も可。',
    },
    avoid: {
      'zh-Hant': '必須從清單選時用 Combobox。',
      en: 'Use Combobox when the value must come from the list.',
      ja: '一覧から必ず選ぶなら Combobox。',
    },
  },
  'button-group': {
    use: {
      'zh-Hant': '幾個同一層級的相關動作。',
      en: 'A few related actions of equal weight.',
      ja: '同じ重みの関連操作が数個あるとき。',
    },
    avoid: {
      'zh-Hant': '要表示開關狀態時用 Toggle Group。',
      en: 'Use Toggle Group to show what is on.',
      ja: 'オン／オフを示すなら Toggle Group。',
    },
  },
  'input-group': {
    use: {
      'zh-Hant': '輸入內容需要前後文，例如網址開頭或幣別。',
      en: 'The value needs context, such as a currency.',
      ja: '通貨など、入力値に補足が必要なとき。',
    },
    avoid: {
      'zh-Hant': '說明文字較長時用 Field 的說明。',
      en: 'Use a Field description for longer help.',
      ja: '長い説明は Field の説明文に。',
    },
  },
  alert: {
    use: {
      'zh-Hant': '使用者需要一直看得到的注意事項或結果。',
      en: 'Something people need to keep seeing.',
      ja: 'ずっと見えている必要がある注意や結果。',
    },
    avoid: {
      'zh-Hant': '短暫的回饋用 Toast。',
      en: 'Use Toast for passing feedback.',
      ja: '一時的な通知は Toast。',
    },
  },
  collapsible: {
    use: {
      'zh-Hant': '次要細節，想看的人再打開。',
      en: 'Details only some people want.',
      ja: '必要な人だけが見る詳細。',
    },
    avoid: {
      'zh-Hant': '好幾段並列時用 Accordion。',
      en: 'Use Accordion for several sections.',
      ja: '複数並ぶなら Accordion。',
    },
  },
  meter: {
    use: {
      'zh-Hant': '容量、額度等目前的量。',
      en: 'Storage, quota and other current amounts.',
      ja: '容量や利用枠などの現在値。',
    },
    avoid: {
      'zh-Hant': '進行中的工作用 Progress。',
      en: 'Use Progress for a task under way.',
      ja: '進行中の処理は Progress。',
    },
  },
  spinner: {
    use: {
      'zh-Hant': '等待時間不確定的小區塊。',
      en: 'A small area with an unknown wait.',
      ja: '待ち時間が分からない小さな領域。',
    },
    avoid: {
      'zh-Hant': '按鈕用 loading 屬性；整塊內容用 Skeleton。',
      en: 'Use Button’s loading, or Skeleton for content.',
      ja: 'ボタンは loading、内容全体は Skeleton。',
    },
  },
  kbd: {
    use: { 'zh-Hant': '說明快捷鍵。', en: 'Naming a shortcut.', ja: 'ショートカットの説明。' },
    avoid: {
      'zh-Hant': '一般標籤用 Badge。',
      en: 'Use Badge for labels.',
      ja: 'ラベルには Badge。',
    },
  },
  empty: {
    use: {
      'zh-Hant': '清單、搜尋結果是空的時候。',
      en: 'An empty list or search.',
      ja: '一覧や検索結果が空のとき。',
    },
    avoid: {
      'zh-Hant': '還在載入時用 Skeleton。',
      en: 'Use Skeleton while loading.',
      ja: '読み込み中は Skeleton。',
    },
  },
  'navigation-menu': {
    use: {
      'zh-Hant': '網站頂部的分類導覽。',
      en: 'Top-level navigation of a site.',
      ja: 'サイト上部のナビゲーション。',
    },
    avoid: {
      'zh-Hant': '操作指令用 Menubar 或 Dropdown Menu。',
      en: 'Use Menubar or Dropdown Menu for commands.',
      ja: 'コマンドは Menubar か Dropdown Menu。',
    },
  },
  menubar: {
    use: {
      'zh-Hant': '編輯器這類指令很多的工具。',
      en: 'Editors and tools with many commands.',
      ja: 'エディタなど操作の多いツール。',
    },
    avoid: {
      'zh-Hant': '網站導覽用 Navigation Menu。',
      en: 'Use Navigation Menu for site links.',
      ja: 'サイトの移動は Navigation Menu。',
    },
  },
  toolbar: {
    use: {
      'zh-Hant': '畫面上常用的一組工具。',
      en: 'Frequent tools for what is on screen.',
      ja: '画面の内容をよく操作するツール。',
    },
    avoid: {
      'zh-Hant': '只有兩三個按鈕時用 Button Group。',
      en: 'Use Button Group for two or three buttons.',
      ja: '2〜3 個なら Button Group。',
    },
  },
  'scroll-area': {
    use: {
      'zh-Hant': '版面裡需要獨立捲動的清單。',
      en: 'A list that scrolls inside a layout.',
      ja: 'レイアウト内で個別にスクロールする一覧。',
    },
    avoid: {
      'zh-Hant': '整頁捲動維持瀏覽器原生的。',
      en: 'Leave page scrolling to the browser.',
      ja: 'ページ全体はブラウザ標準のままに。',
    },
  },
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
