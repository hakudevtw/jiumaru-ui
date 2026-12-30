import type { Lang } from './i18n';

type Text = Record<Lang, string>;

/** When to reach for a component and when to use something else. */
export const GUIDANCE: Record<string, { use: Text; avoid: Text }> = {
  'checkbox-group': {
    use: {
      'zh-Hant': '同一個問題可以勾好幾個答案',
      en: 'One question with several possible answers',
      ja: '1 つの質問に複数の答えがあるとき',
      ko: '한 질문에 답을 여러 개 고를 수 있을 때',
    },
    avoid: {
      'zh-Hant': '只能選一個時用 Radio',
      en: 'Use Radio when only one can be chosen',
      ja: '1 つだけ選ぶなら Radio',
      ko: '하나만 고를 수 있으면 Radio를 사용합니다',
    },
  },
  'number-field': {
    use: {
      'zh-Hant': '數量這類小範圍、需要微調的數字',
      en: 'Small numbers people nudge, such as a quantity',
      ja: '数量など、少しずつ調整する数値',
      ko: '수량처럼 조금씩 조절하는 작은 숫자',
    },
    avoid: {
      'zh-Hant': '大範圍的概略值用 Slider 電話號碼用 Input',
      en: 'Use Slider for rough amounts and Input for phone numbers',
      ja: 'おおよその値は Slider、電話番号は Input',
      ko: '대략적인 값은 Slider, 전화번호는 Input을 사용합니다',
    },
  },
  'otp-field': {
    use: {
      'zh-Hant': '簡訊或 email 寄來的短驗證碼',
      en: 'A short code sent by text or email',
      ja: 'SMS やメールで届く短いコード',
      ko: '문자나 이메일로 받은 짧은 인증 코드',
    },
    avoid: {
      'zh-Hant': '密碼或長序號用 Input',
      en: 'Use Input for passwords and long keys',
      ja: 'パスワードや長いキーは Input',
      ko: '비밀번호나 긴 일련번호는 Input을 사용합니다',
    },
  },
  autocomplete: {
    use: {
      'zh-Hant': '有常見答案、但不限於清單的欄位',
      en: 'Fields with common answers that also accept others',
      ja: 'よくある答えはあるが、それ以外も可',
      ko: '자주 쓰는 답이 있지만 다른 값도 입력할 수 있는 항목',
    },
    avoid: {
      'zh-Hant': '必須從清單選時用 Combobox',
      en: 'Use Combobox when the value must come from the list',
      ja: '一覧から必ず選ぶなら Combobox',
      ko: '값이 목록에 있어야 하면 Combobox를 사용합니다',
    },
  },
  'button-group': {
    use: {
      'zh-Hant': '幾個同一層級的相關動作',
      en: 'A few related actions of equal weight',
      ja: '同じくらい重要な関連操作がいくつかあるとき',
      ko: '중요도가 같은 관련 작업 몇 가지',
    },
    avoid: {
      'zh-Hant': '要表示開關狀態時用 Toggle Group',
      en: 'Use Toggle Group to show what is on',
      ja: 'オン／オフを示すなら Toggle Group',
      ko: '켜진 상태를 보여 주려면 Toggle Group을 사용합니다',
    },
  },
  'input-group': {
    use: {
      'zh-Hant': '輸入內容需要前後文 例如網址開頭或幣別',
      en: 'The value needs context, such as a currency',
      ja: '通貨など、入力値に補足が必要なとき',
      ko: '통화 단위처럼 입력값에 부가 정보가 필요할 때',
    },
    avoid: {
      'zh-Hant': '說明文字較長時用 Field 的說明',
      en: 'Use a Field description for longer help',
      ja: '長い説明は Field の説明文に',
      ko: '긴 설명에는 Field의 설명을 사용합니다',
    },
  },
  alert: {
    use: {
      'zh-Hant': '使用者需要一直看得到的注意事項或結果',
      en: 'Something people need to keep seeing',
      ja: 'ずっと見えている必要がある注意や結果',
      ko: '계속 보여야 하는 주의 사항이나 결과',
    },
    avoid: {
      'zh-Hant': '短暫的回饋用 Toast',
      en: 'Use Toast for passing feedback',
      ja: '一時的な通知は Toast',
      ko: '잠깐 보여 주는 피드백에는 Toast를 사용합니다',
    },
  },
  collapsible: {
    use: {
      'zh-Hant': '次要細節 想看的人再打開',
      en: 'Details only some people want',
      ja: '必要な人だけが見る詳細',
      ko: '일부 사람에게만 필요한 자세한 내용',
    },
    avoid: {
      'zh-Hant': '好幾段並列時用 Accordion',
      en: 'Use Accordion for several sections',
      ja: '複数並ぶなら Accordion',
      ko: '섹션이 여러 개면 Accordion을 사용합니다',
    },
  },
  meter: {
    use: {
      'zh-Hant': '容量、額度等目前的量',
      en: 'Storage, quota and other current amounts',
      ja: '容量や利用枠などの現在値',
      ko: '저장 공간, 할당량 같은 현재 수치',
    },
    avoid: {
      'zh-Hant': '進行中的工作用 Progress',
      en: 'Use Progress for a task under way',
      ja: '進行中の処理は Progress',
      ko: '진행 중인 작업은 Progress를 사용합니다',
    },
  },
  spinner: {
    use: {
      'zh-Hant': '等待時間不確定的小區塊',
      en: 'A small area with an unknown wait',
      ja: '待ち時間が分からない小さな領域',
      ko: '대기 시간을 알 수 없는 작은 영역',
    },
    avoid: {
      'zh-Hant': '按鈕用 loading 屬性 整塊內容用 Skeleton',
      en: 'Use Button’s loading state, or Skeleton for content',
      ja: 'ボタンは loading、内容全体は Skeleton',
      ko: '버튼에는 loading을, 전체 콘텐츠에는 Skeleton을 사용합니다',
    },
  },
  kbd: {
    use: {
      'zh-Hant': '說明快捷鍵',
      en: 'Naming a shortcut',
      ja: 'ショートカットの説明',
      ko: '단축키를 표시할 때',
    },
    avoid: {
      'zh-Hant': '一般標籤用 Badge',
      en: 'Use Badge for labels',
      ja: 'タグには Badge',
      ko: '일반 태그에는 Badge를 사용합니다',
    },
  },
  empty: {
    use: {
      'zh-Hant': '清單、搜尋結果是空的時候',
      en: 'An empty list or search',
      ja: '一覧や検索結果が空のとき',
      ko: '목록이나 검색 결과가 비었을 때',
    },
    avoid: {
      'zh-Hant': '還在載入時用 Skeleton',
      en: 'Use Skeleton while loading',
      ja: '読み込み中は Skeleton',
      ko: '로딩 중에는 Skeleton을 사용합니다',
    },
  },
  'navigation-menu': {
    use: {
      'zh-Hant': '網站頂部的分類導覽',
      en: 'Top-level navigation of a site',
      ja: 'サイト上部のナビゲーション',
      ko: '사이트의 최상위 내비게이션',
    },
    avoid: {
      'zh-Hant': '操作指令用 Menubar 或 Dropdown Menu 另外 黃色螢光筆建議一個畫面只用在一處',
      en: 'Use Menubar or Dropdown Menu for commands, and keep the yellow highlighter to one place on a screen',
      ja: 'コマンドには Menubar か Dropdown Menu を使う　黄色の蛍光ペンは1画面に1か所がおすすめ',
      ko: '명령에는 Menubar나 Dropdown Menu를 사용하고, 노란 형광펜 표시는 한 화면에 한 곳에만 쓰는 것이 좋습니다',
    },
  },
  menubar: {
    use: {
      'zh-Hant': '編輯器這類指令很多的工具',
      en: 'Editors and tools with many commands',
      ja: 'エディターなど操作の多いツール',
      ko: '명령이 많은 편집기와 도구',
    },
    avoid: {
      'zh-Hant': '網站導覽用 Navigation Menu',
      en: 'Use Navigation Menu for site links',
      ja: 'サイトの移動は Navigation Menu',
      ko: '사이트 링크에는 Navigation Menu를 사용합니다',
    },
  },
  toolbar: {
    use: {
      'zh-Hant': '畫面上常用的一組工具',
      en: 'Frequent tools for what is on screen',
      ja: '表示中の内容に対してよく使うツール一式',
      ko: '화면에서 자주 쓰는 도구 모음',
    },
    avoid: {
      'zh-Hant': '只有一組開關時用 Toggle Group 只有一組動作時用 Button Group',
      en: 'Use Toggle Group for one set of toggles, Button Group for one set of actions',
      ja: 'オン／オフが 1 組だけなら Toggle Group、操作が 1 組だけなら Button Group',
      ko: '토글 한 묶음에는 Toggle Group, 작업 한 묶음에는 Button Group을 사용합니다',
    },
  },
  'scroll-area': {
    use: {
      'zh-Hant': '版面裡需要獨立捲動的清單',
      en: 'A list that scrolls inside a layout',
      ja: 'レイアウト内で個別にスクロールする一覧',
      ko: '레이아웃 안에서 따로 스크롤되는 목록',
    },
    avoid: {
      'zh-Hant': '整頁捲動維持瀏覽器原生的',
      en: 'Leave page scrolling to the browser',
      ja: 'ページ全体のスクロールはブラウザー標準のままに',
      ko: '페이지 스크롤은 브라우저에 맡깁니다',
    },
  },
  button: {
    use: {
      'zh-Hant': '送出、確認、打開某個東西等動作 最主要的那顆放最右邊',
      en: 'Actions such as submit, confirm or open, with the primary one on the far right',
      ja: '送信、確定、何かを開くなどの操作　いちばん大事なボタンは右端に',
      ko: '제출, 확인, 열기 같은 작업. 가장 중요한 버튼은 맨 오른쪽에 둡니다',
    },
    avoid: {
      'zh-Hant': '要換頁時用連結 不要用按鈕',
      en: 'To go to another page, use a link',
      ja: 'ページ移動にはリンクを使う',
      ko: '다른 페이지로 이동할 때는 링크를 사용합니다',
    },
  },
  field: {
    use: {
      'zh-Hant': '表單欄位需要標籤、說明或錯誤訊息時',
      en: 'A form control needs a label, help text or an error',
      ja: 'ラベル、説明、エラーが必要な入力項目',
      ko: '입력 요소에 레이블, 도움말, 오류가 필요할 때',
    },
    avoid: {
      'zh-Hant': '只有一個搜尋框這種情況 直接用 Input',
      en: 'A lone search box only needs Input',
      ja: '検索欄だけなら Input で十分',
      ko: '검색창 하나만 있으면 Input으로 충분합니다',
    },
  },
  input: {
    use: {
      'zh-Hant': '一行的文字、Email、密碼',
      en: 'One line of text, an email, a password',
      ja: '1 行の文字、メール、パスワード',
      ko: '한 줄 텍스트, 이메일, 비밀번호',
    },
    avoid: {
      'zh-Hant': '很多行用 Textarea 固定選項用 Select',
      en: 'Use Textarea for long text and Select for fixed options',
      ja: '長文は Textarea、決まった選択肢は Select',
      ko: '긴 글은 Textarea, 정해진 선택지는 Select를 사용합니다',
    },
  },
  textarea: {
    use: {
      'zh-Hant': '留言、自我介紹這類多行文字',
      en: 'Comments, bios and other long text',
      ja: 'コメントや自己紹介などの長文',
      ko: '의견, 자기소개 같은 긴 글',
    },
    avoid: {
      'zh-Hant': '一行就夠的資料用 Input',
      en: 'Use Input when one line is enough',
      ja: '1 行で足りるなら Input',
      ko: '한 줄이면 Input을 사용합니다',
    },
  },
  select: {
    use: {
      'zh-Hant': '從固定清單選一個 選項大約五個以上',
      en: 'Pick one from a fixed list of about five or more',
      ja: 'およそ 5 個以上の決まった項目から 1 つ選ぶ',
      ko: '대략 다섯 개 이상의 정해진 목록에서 하나를 고를 때',
    },
    avoid: {
      'zh-Hant': '只有兩三個選項用 Radio 選項很多要搜尋用 Combobox',
      en: 'Two or three options: Radio. Long lists that need search: Combobox',
      ja: '2〜3 個なら Radio、多くて検索したいなら Combobox',
      ko: '두세 개면 Radio, 검색이 필요한 긴 목록은 Combobox',
    },
  },
  combobox: {
    use: {
      'zh-Hant': '清單很長 使用者打字比較快時',
      en: 'The list is long and typing is faster',
      ja: '項目が多く、入力した方が早いとき',
      ko: '목록이 길어서 입력하는 편이 빠를 때',
    },
    avoid: {
      'zh-Hant': '不能輸入清單以外的值 選項很少用 Select',
      en: 'It does not accept free text. For short lists use Select',
      ja: '一覧にない値は入力できない　項目が少ないなら Select',
      ko: '자유 입력은 받지 않습니다. 짧은 목록에는 Select를 사용합니다',
    },
  },
  checkbox: {
    use: {
      'zh-Hant': '可以同時選多個 或同意某件事',
      en: 'Several choices at once, or agreeing to something',
      ja: '複数選択や同意の確認',
      ko: '여러 개를 고르거나 어떤 항목에 동의할 때',
    },
    avoid: {
      'zh-Hant': '立刻生效的設定用 Switch',
      en: 'For a setting that applies immediately, use Switch',
      ja: 'すぐ反映される設定は Switch',
      ko: '바로 적용되는 설정에는 Switch를 사용합니다',
    },
  },
  radio: {
    use: {
      'zh-Hant': '少數幾個選項只能選一個 而且想全部看到',
      en: 'One of a few options, all visible',
      ja: '少数の選択肢を全部見せて 1 つ選ぶ',
      ko: '적은 선택지를 모두 보여 주고 하나를 고를 때',
    },
    avoid: {
      'zh-Hant': '選項多用 Select',
      en: 'Use Select for many options',
      ja: '選択肢が多いときは Select',
      ko: '선택지가 많으면 Select를 사용합니다',
    },
  },
  switch: {
    use: {
      'zh-Hant': '開或關一個設定 切了立刻生效',
      en: 'Turn a setting on or off, effective at once',
      ja: '設定のオン／オフ　すぐに反映',
      ko: '설정을 켜거나 끄면 바로 적용될 때',
    },
    avoid: {
      'zh-Hant': '要按送出才生效的用 Checkbox',
      en: 'If it waits for a submit button, use Checkbox',
      ja: '送信ボタンで反映するなら Checkbox',
      ko: '제출 버튼을 눌러야 적용되면 Checkbox를 사용합니다',
    },
  },
  slider: {
    use: {
      'zh-Hant': '大概的數值就好 例如音量、價格範圍',
      en: 'A rough value is fine, like volume or a price range',
      ja: '音量や価格帯など、おおよその値',
      ko: '음량이나 가격대처럼 대략적인 값이면 충분할 때',
    },
    avoid: {
      'zh-Hant': '需要精確數字時用 Input',
      en: 'Use Input for exact numbers',
      ja: '正確な数値は Input',
      ko: '정확한 숫자는 Input을 사용합니다',
    },
  },
  toggle: {
    use: {
      'zh-Hant': '工具列上按下後保持按住的選項 例如粗體、對齊',
      en: 'Toolbar options that stay pressed, like bold or alignment',
      ja: '太字や文字揃えなど、押した状態が続く操作',
      ko: '굵게, 정렬처럼 눌린 상태가 유지되는 도구 모음 옵션',
    },
    avoid: {
      'zh-Hant': '表單裡的是非題用 Checkbox 或 Switch',
      en: 'Yes/no questions in forms: Checkbox or Switch',
      ja: 'フォームの「はい・いいえ」は Checkbox か Switch',
      ko: '양식의 예/아니요 질문은 Checkbox나 Switch를 사용합니다',
    },
  },
  card: {
    use: {
      'zh-Hant': '把相關的內容框在一起',
      en: 'Group related content in a frame',
      ja: '関連する内容を枠でまとめる',
      ko: '관련 내용을 테두리로 묶을 때',
    },
    avoid: {
      'zh-Hant': '整頁只有一塊內容時不需要框',
      en: 'A page with a single block needs no frame',
      ja: '内容が 1 つだけなら枠は不要',
      ko: '블록이 하나뿐인 페이지에는 테두리가 필요 없습니다',
    },
  },
  'sticky-note': {
    use: {
      'zh-Hant': '提醒、隨手記、想引人注意的一小段話',
      en: 'Reminders, jottings, a short note to notice',
      ja: 'メモや目立たせたい短い文',
      ko: '알림, 메모, 눈에 띄어야 하는 짧은 글',
    },
    avoid: {
      'zh-Hant': '長文或正式內容用 Card',
      en: 'Use Card for long or formal content',
      ja: '長文や正式な内容は Card',
      ko: '길거나 격식 있는 내용은 Card를 사용합니다',
    },
  },
  tape: {
    use: {
      'zh-Hant': '裝飾 讓某個東西像貼上去的',
      en: 'Decoration that makes something look stuck on',
      ja: '貼り付けたように見せる飾り',
      ko: '무언가를 붙여 놓은 듯 보이게 하는 장식',
    },
    avoid: {
      'zh-Hant': '它沒有功能 不要用它標示狀態 一頁太多會亂',
      en: 'Purely decorative: don’t use it to show status, and use it sparingly',
      ja: '機能はない　状態表示には使わず、多用しない',
      ko: '기능이 없으니 상태 표시에 쓰지 말고, 너무 많이 붙이지도 마세요',
    },
  },
  badge: {
    use: {
      'zh-Hant': '狀態、分類、數量這類短標記',
      en: 'Short marks for status, category or count',
      ja: '状態、分類、件数などの短い印',
      ko: '상태, 분류, 개수를 나타내는 짧은 표시',
    },
    avoid: {
      'zh-Hant': '可以按的東西用 Button',
      en: 'If it can be pressed, use Button',
      ja: '押せるものは Button',
      ko: '누를 수 있어야 하면 Button을 사용합니다',
    },
  },
  avatar: {
    use: {
      'zh-Hant': '代表一個人 照片用 `src` 傳入 沒有照片時顯示名字的第一個字',
      en: 'Stands for a person. Pass a photo as src; without one it shows their initial',
      ja: '人を表すとき　写真は `src` で渡し、ないときは名前の頭文字を表示',
      ko: '사람을 나타낼 때. `src`에 사진을 넣고, 없으면 이름 첫 글자가 보입니다',
    },
    avoid: {
      'zh-Hant': '風景、商品等其他圖片 直接用 `img`',
      en: 'For scenery, products and other pictures, use `img`',
      ja: '風景や商品などの画像は `img` を使う',
      ko: '풍경, 상품 등 다른 이미지는 `img`를 사용합니다',
    },
  },
  separator: {
    use: {
      'zh-Hant': '分開兩段不同的內容',
      en: 'Divide two different parts',
      ja: '内容の区切り',
      ko: '서로 다른 두 부분을 나눌 때',
    },
    avoid: {
      'zh-Hant': '只是要留空白時用間距就好',
      en: 'For space alone, use spacing',
      ja: '余白だけなら margin で',
      ko: '간격만 필요하면 여백을 사용합니다',
    },
  },
  skeleton: {
    use: {
      'zh-Hant': '內容還沒載入 但已經知道版面長相',
      en: 'Content is loading and you know its shape',
      ja: '読み込み前でレイアウトが分かるとき',
      ko: '콘텐츠를 불러오는 중이고 모양을 알 때',
    },
    avoid: {
      'zh-Hant': '很快就好的操作不用 按鈕裡用 loading',
      en: 'Skip it for quick actions; Button has its own loading state',
      ja: 'すぐ終わる処理には不要　ボタン内では loading を使う',
      ko: '금방 끝나는 동작에는 쓰지 마세요. 버튼에는 loading이 있습니다',
    },
  },
  progress: {
    use: {
      'zh-Hant': '上傳、處理這類要等的工作',
      en: 'Uploads and other work you wait for',
      ja: 'アップロードなどの待ち時間',
      ko: '업로드처럼 기다려야 하는 작업',
    },
    avoid: {
      'zh-Hant': '不知道進度時用 Spinner',
      en: 'If progress is unknown, use Spinner',
      ja: '進捗が不明なら Spinner',
      ko: '진행률을 모르면 Spinner를 사용합니다',
    },
  },
  table: {
    use: {
      'zh-Hant': '多筆資料、每筆欄位相同 需要比較',
      en: 'Rows with the same columns that people compare',
      ja: '同じ項目を持つ複数の行を比べる',
      ko: '같은 열을 가진 행을 비교할 때',
    },
    avoid: {
      'zh-Hant': '排版用途不要用表格',
      en: 'Do not use it for layout',
      ja: 'レイアウト目的には使わない',
      ko: '레이아웃 용도로 쓰지 마세요',
    },
  },
  tabs: {
    use: {
      'zh-Hant': '同一個地方切換幾組內容',
      en: 'Switch between views in the same place',
      ja: '同じ場所で内容を切り替える',
      ko: '같은 자리에서 화면을 전환할 때',
    },
    avoid: {
      'zh-Hant': '要換網址的導覽用連結',
      en: 'Navigation that changes the URL should be links',
      ja: 'URL が変わる移動はリンクで',
      ko: 'URL이 바뀌는 이동은 링크로 만듭니다',
    },
  },
  accordion: {
    use: {
      'zh-Hant': '常見問題這類大家只看其中幾段的內容',
      en: 'FAQs and other content people dip into',
      ja: 'よくある質問など、一部だけ読む内容',
      ko: 'FAQ처럼 골라서 읽는 내용',
    },
    avoid: {
      'zh-Hant': '每個人都要看的內容不要收起來',
      en: 'Do not hide what everyone must read',
      ja: '全員が読むべき内容は隠さない',
      ko: '누구나 읽어야 하는 내용은 숨기지 마세요',
    },
  },
  stepper: {
    use: {
      'zh-Hant': '結帳、註冊這類要照順序走的三到五步',
      en: 'Three to five steps in order, such as checkout or sign-up',
      ja: '購入や登録など、順番に進む 3〜5 の手順',
      ko: '결제나 가입처럼 순서대로 하는 3~5단계',
    },
    avoid: {
      'zh-Hant': '可以隨意切換的內容用 Tabs',
      en: 'Use Tabs for parts people open in any order',
      ja: '自由に切り替える内容は Tabs',
      ko: '순서 없이 오가는 내용은 Tabs를 사용합니다',
    },
  },
  breadcrumb: {
    use: {
      'zh-Hant': '層級很深 使用者需要知道自己在哪',
      en: 'Deep hierarchies where people need their bearings',
      ja: '階層が深く、現在地を示したいとき',
      ko: '계층이 깊어 현재 위치를 알아야 할 때',
    },
    avoid: {
      'zh-Hant': '只有一兩層的網站不需要',
      en: 'Flat sites do not need it',
      ja: '1〜2 階層なら不要',
      ko: '단순한 사이트에는 필요 없습니다',
    },
  },
  pagination: {
    use: {
      'zh-Hant': '清單太長 要分頁而且能跳到某一頁',
      en: 'Long lists split into pages you can jump between',
      ja: '長い一覧をページに分け、好きなページに移動できるようにする',
      ko: '긴 목록을 페이지로 나눠 원하는 곳으로 이동할 때',
    },
    avoid: {
      'zh-Hant': '想一直往下看的內容用「載入更多」',
      en: 'For endless reading, offer “load more”',
      ja: '続けて読む内容は「もっと見る」',
      ko: '계속 이어서 읽는 목록에는 ‘더 보기’를 제공합니다',
    },
  },
  dialog: {
    use: {
      'zh-Hant': '需要使用者專心完成一件小事',
      en: 'A small task that needs full attention',
      ja: '集中してほしい小さな作業',
      ko: '집중해서 처리해야 하는 작은 작업',
    },
    avoid: {
      'zh-Hant': '刪除等無法復原的確認用 Alert Dialog',
      en: 'Irreversible confirmations: Alert Dialog',
      ja: '取り消せない操作の確認は Alert Dialog',
      ko: '되돌릴 수 없는 작업을 확인할 때는 Alert Dialog를 사용합니다',
    },
  },
  'alert-dialog': {
    use: {
      'zh-Hant': '刪除、覆蓋等做了就回不去的事',
      en: 'Deleting, overwriting and other one-way actions',
      ja: '削除や上書きなど戻せない操作',
      ko: '삭제, 덮어쓰기 등 되돌릴 수 없는 작업',
    },
    avoid: {
      'zh-Hant': '一般訊息用 Toast 或 Dialog',
      en: 'Ordinary messages: Toast or Dialog',
      ja: '通常の通知は Toast か Dialog',
      ko: '일반 메시지는 Toast나 Dialog를 사용합니다',
    },
  },
  sheet: {
    use: {
      'zh-Hant': '側邊的設定、篩選、選單',
      en: 'Settings, filters or menus from the side',
      ja: '横から出す設定、絞り込み、メニュー',
      ko: '옆에서 나오는 설정, 필터, 메뉴',
    },
    avoid: {
      'zh-Hant': '手機上從下面拉出比較順手的用 Drawer',
      en: 'On phones a bottom Drawer is often easier',
      ja: 'スマホでは下からの Drawer が使いやすいことも',
      ko: '휴대폰에서는 아래쪽 Drawer가 더 편할 때가 많습니다',
    },
  },
  drawer: {
    use: {
      'zh-Hant': '手機上的選項和簡短操作',
      en: 'Choices and short tasks on phones',
      ja: 'スマホでの選択や短い操作',
      ko: '휴대폰에서의 선택과 짧은 작업',
    },
    avoid: {
      'zh-Hant': '桌面上的主要表單用 Dialog',
      en: 'Main forms on desktop: Dialog',
      ja: 'デスクトップの主なフォームは Dialog',
      ko: '데스크톱의 주요 양식은 Dialog를 사용합니다',
    },
  },
  popover: {
    use: {
      'zh-Hant': '點一下顯示補充內容 裡面可以操作',
      en: 'Extra content on press that can be interacted with',
      ja: '押して表示し、中を操作できる補足',
      ko: '눌러서 보고 조작할 수 있는 추가 내용',
    },
    avoid: {
      'zh-Hant': '只有一句提示用 Tooltip',
      en: 'For a one-line hint use Tooltip',
      ja: '一言のヒントは Tooltip',
      ko: '한 줄 도움말은 Tooltip을 사용합니다',
    },
  },
  'hover-card': {
    use: {
      'zh-Hant': '滑過連結時的預覽',
      en: 'A preview when hovering a link',
      ja: 'リンクにホバーしたときのプレビュー',
      ko: '링크에 마우스를 올렸을 때의 미리보기',
    },
    avoid: {
      'zh-Hant': '重要資訊不要只放這裡：觸控裝置看不到',
      en: 'Keep nothing essential here: touch has no hover',
      ja: '重要な情報は置かない　タッチにはホバーがない',
      ko: '터치 기기에는 호버가 없으니 꼭 필요한 내용은 넣지 마세요',
    },
  },
  tooltip: {
    use: {
      'zh-Hant': '說明只有圖示的按鈕',
      en: 'Explain an icon-only button',
      ja: 'アイコンだけのボタンの説明',
      ko: '아이콘만 있는 버튼을 설명할 때',
    },
    avoid: {
      'zh-Hant': '不能放可以按的內容 也別放必要資訊',
      en: 'No controls and nothing essential inside',
      ja: '操作要素や必須情報は入れない',
      ko: '조작 요소나 꼭 필요한 내용은 넣지 마세요',
    },
  },
  'dropdown-menu': {
    use: {
      'zh-Hant': '一組動作收在按鈕裡',
      en: 'A set of actions behind a button',
      ja: 'ボタンにまとめた操作',
      ko: '버튼 뒤에 모아 둔 작업들',
    },
    avoid: {
      'zh-Hant': '是在選一個值時用 Select',
      en: 'Choosing a value: use Select',
      ja: '値を選ぶなら Select',
      ko: '값을 고를 때는 Select를 사용합니다',
    },
  },
  'context-menu': {
    use: {
      'zh-Hant': '右鍵選單 給熟手的捷徑',
      en: 'Right-click shortcuts for frequent users',
      ja: '慣れた人向けの右クリック操作',
      ko: '자주 쓰는 사람을 위한 오른쪽 클릭 단축 메뉴',
    },
    avoid: {
      'zh-Hant': '這裡的動作要在別處也找得到',
      en: 'Every action should also be reachable elsewhere',
      ja: '同じ操作は他の場所にも置く',
      ko: '여기 있는 기능은 다른 곳에서도 쓸 수 있어야 합니다',
    },
  },
  toast: {
    use: {
      'zh-Hant': '做完某件事的簡短回報',
      en: 'Short feedback after something happens',
      ja: '操作後の短い通知',
      ko: '작업 후의 짧은 알림',
    },
    avoid: {
      'zh-Hant': '一般錯誤寫在出錯的地方 需要回應的事用 Dialog',
      en: 'Show errors where they happen. If a reply is needed, use Dialog',
      ja: 'エラーは起きた場所に表示し、返答が必要なら Dialog',
      ko: '오류는 문제가 생긴 곳에 표시하고, 답이 필요하면 Dialog를 사용합니다',
    },
  },
  calendar: {
    use: {
      'zh-Hant': '日期要直接攤開來選',
      en: 'The days should be in view to pick from',
      ja: '日付を並べて見せて選んでもらうとき',
      ko: '날짜를 펼쳐 놓고 고르게 할 때',
    },
    avoid: {
      'zh-Hant': '表單裡空間不多時用 Date Picker',
      en: 'In a form with little room, use Date Picker',
      ja: 'フォームで場所がないときは Date Picker',
      ko: '양식에 자리가 부족하면 Date Picker를 사용합니다',
    },
  },
  'date-picker': {
    use: {
      'zh-Hant': '在表單裡選一個日期',
      en: 'One date in a form',
      ja: 'フォームで日付を1つ選ぶとき',
      ko: '양식에서 날짜 하나를 고를 때',
    },
    avoid: {
      'zh-Hant': '生日這種很久以前的日期用 Input 打字比較快',
      en: 'For a date long ago, such as a birthday, typing in an Input is faster',
      ja: '誕生日のような昔の日付は Input に入力する方が早い',
      ko: '생일처럼 오래된 날짜는 Input에 입력하는 편이 빠릅니다',
    },
  },
  'data-table': {
    use: {
      'zh-Hant': '資料很多列 要自己找和整理',
      en: 'Many rows to look through and sort',
      ja: '行が多く、探したり並べ替えたりするとき',
      ko: '행이 많아 찾고 정렬해야 할 때',
    },
    avoid: {
      'zh-Hant': '只是列出幾筆資料用 Table',
      en: 'For a few rows to read, use Table',
      ja: '数行を見せるだけなら Table',
      ko: '몇 행만 보여 준다면 Table을 사용합니다',
    },
  },
  carousel: {
    use: {
      'zh-Hant': '一組同類的圖片或卡片 不必全部看完',
      en: 'A set of pictures or cards nobody has to see all of',
      ja: '同じ種類の画像やカードで、全部見なくてもよいとき',
      ko: '모두 볼 필요는 없는 같은 종류의 이미지나 카드',
    },
    avoid: {
      'zh-Hant': '重要的內容不要藏在後面幾張',
      en: 'Keep anything important off the later slides',
      ja: '大事な内容を後ろのスライドに置かない',
      ko: '중요한 내용은 뒤쪽 슬라이드에 두지 마세요',
    },
  },
  command: {
    use: {
      'zh-Hant': '功能和頁面很多 讓熟悉的人打幾個字就能跳過去',
      en: 'Many pages and actions, for people who know what they want',
      ja: '機能やページが多く、慣れた人が入力で直接移動するとき',
      ko: '기능과 페이지가 많아 익숙한 사용자가 바로 찾아갈 때',
    },
    avoid: {
      'zh-Hant': '不要是唯一的入口 選單裡也要找得到',
      en: 'Never the only way in: keep the same things in a menu',
      ja: '唯一の入口にせず、メニューにも置く',
      ko: '유일한 입구로 쓰지 말고 메뉴에도 넣으세요',
    },
  },
  sidebar: {
    use: {
      'zh-Hant': '頁面很多的後台或工具',
      en: 'An app or back office with many pages',
      ja: 'ページの多い管理画面やツール',
      ko: '페이지가 많은 관리 화면이나 도구',
    },
    avoid: {
      'zh-Hant': '頁面不多的網站用 Navigation Menu',
      en: 'For a site with few pages, use Navigation Menu',
      ja: 'ページが少ないサイトは Navigation Menu',
      ko: '페이지가 적은 사이트에는 Navigation Menu를 사용합니다',
    },
  },
  resizable: {
    use: {
      'zh-Hant': '兩塊內容並排 想看哪邊多一點由使用者決定',
      en: 'Two things side by side, and the reader decides which gets more room',
      ja: '並べた2つのどちらを広く見るか、使う人が決めるとき',
      ko: '나란히 놓인 두 내용 중 어느 쪽을 넓게 볼지 사용자가 정할 때',
    },
    avoid: {
      'zh-Hant': '手機上不好拖 改成上下排列',
      en: 'Hard to drag on a phone: stack the parts instead',
      ja: 'スマホではドラッグしにくいので縦に並べる',
      ko: '휴대폰에서는 끌기 어려우니 위아래로 배치합니다',
    },
  },
  'bar-chart': {
    use: {
      'zh-Hant': '比較幾樣東西 每一類最多放四組 名稱長或超過八類用 `horizontal`',
      en: 'Comparing things, with at most four series; add `horizontal` for long names or more than eight categories',
      ja: '項目の比較　系列は 4 つまで　名前が長いか 8 個を超えるなら `horizontal`',
      ko: '항목을 비교할 때. 계열은 네 개까지, 이름이 길거나 여덟 개가 넘으면 `horizontal`',
    },
    avoid: {
      'zh-Hant': '類別幾十個就改用 Table 看時間的變化用 Line Chart',
      en: 'With dozens of things, use Table. For change over time, use Line Chart',
      ja: '何十個もあるなら Table　時間の変化は Line Chart',
      ko: '수십 개면 Table, 시간에 따른 변화는 Line Chart를 사용합니다',
    },
  },
  'line-chart': {
    use: {
      'zh-Hant': '一段時間裡的變化 最多五條線',
      en: 'Change over time, with up to five lines',
      ja: '時間による変化　線は 5 本まで',
      ko: '시간에 따른 변화. 선은 다섯 개까지',
    },
    avoid: {
      'zh-Hant': '沒有先後順序的類別用 Bar Chart 要看精確數字就附上 Table',
      en: 'Use Bar Chart for things with no order. Add a Table when the exact numbers matter',
      ja: '順番のないものは Bar Chart　正確な数字が要るなら Table も添える',
      ko: '순서가 없는 항목은 Bar Chart를 사용합니다. 정확한 숫자가 필요하면 Table도 함께 둡니다',
    },
  },
  'area-chart': {
    use: {
      'zh-Hant': '總量隨時間怎麼變 或幾個部分加起來多少',
      en: 'An amount over time, or parts that add up to one',
      ja: '総量の変化や、足し合わせた合計',
      ko: '시간에 따른 총량이나 여러 부분을 더한 합계',
    },
    avoid: {
      'zh-Hant': '要比較幾條線誰高誰低就用 Line Chart',
      en: 'To compare several lines with each other, use Line Chart',
      ja: '系列どうしを比べるなら Line Chart',
      ko: '여러 선을 서로 비교하려면 Line Chart를 사용합니다',
    },
  },
  histogram: {
    use: {
      'zh-Hant': '一堆量出來的數字 想看大多落在哪裡',
      en: 'Many measurements, to see where most of them fall',
      ja: 'たくさんの測定値がどこに集まるかを見る',
      ko: '많은 측정값이 어디에 몰리는지 볼 때',
    },
    avoid: {
      'zh-Hant': '比幾個項目的大小用 Bar Chart',
      en: 'To compare separate things, use Bar Chart',
      ja: '項目どうしを比べるなら Bar Chart',
      ko: '항목끼리 비교하려면 Bar Chart를 사용합니다',
    },
  },
  'pareto-chart': {
    use: {
      'zh-Hant': '原因很多 想先處理影響最大的幾個',
      en: 'Many causes, to deal with the largest ones first',
      ja: '原因が多いとき、大きいものから手をつける',
      ko: '원인이 많을 때 큰 것부터 다루고 싶을 때',
    },
    avoid: {
      'zh-Hant': '有時間順序的資料用 Line Chart',
      en: 'For data in time order, use Line Chart',
      ja: '時間順のデータは Line Chart',
      ko: '시간 순서가 있는 자료는 Line Chart를 사용합니다',
    },
  },
  heatmap: {
    use: {
      'zh-Hant': '兩個方向交叉的數字 像風險矩陣或一週的人潮',
      en: 'Numbers that cross two ways, like a risk matrix or a busy week',
      ja: '2 つの軸が交わる数字　リスク表や曜日ごとの混み具合',
      ko: '두 방향이 만나는 숫자. 위험 매트릭스나 요일별 혼잡도',
    },
    avoid: {
      'zh-Hant': '要精準比大小用 Bar Chart',
      en: 'To compare numbers exactly, use Bar Chart',
      ja: '正確に比べるなら Bar Chart',
      ko: '정확히 비교하려면 Bar Chart를 사용합니다',
    },
  },
  sparkline: {
    use: {
      'zh-Hant': '數字旁邊或表格裡 只看往上還是往下',
      en: 'Beside a number or in a table, to see if it goes up or down',
      ja: '数字の横や表の中で、上がり下がりだけを見る',
      ko: '숫자 옆이나 표 안에서 오르내림만 볼 때',
    },
    avoid: {
      'zh-Hant': '需要讀出每一點的數字就用 Line Chart',
      en: 'When each number has to be read, use Line Chart',
      ja: 'それぞれの数字を読むなら Line Chart',
      ko: '각 숫자를 읽어야 하면 Line Chart를 사용합니다',
    },
  },
  'scatter-chart': {
    use: {
      'zh-Hant': '一筆資料有兩個數字 想看它們有沒有一起變',
      en: 'Two numbers for each thing, to see if they move together',
      ja: '1 件に数字が 2 つあり、一緒に変わるかを見る',
      ko: '항목마다 숫자가 두 개이고 함께 변하는지 볼 때',
    },
    avoid: {
      'zh-Hant': '時間的變化用 Line Chart 點疊到看不清楚就分成幾張',
      en: 'For change over time, use Line Chart. Split it up when the points cover each other',
      ja: '時間の変化は Line Chart　点が重なるなら分ける',
      ko: '시간에 따른 변화는 Line Chart를 사용합니다. 점이 너무 겹치면 나눕니다',
    },
  },
  'pie-chart': {
    use: {
      'zh-Hant': '一個整體分成 2 到 5 塊 看某塊大約佔多少',
      en: 'One whole in 2 to 5 parts, to see roughly how big one is',
      ja: '全体を 2〜5 個に分け、おおよその割合を見る',
      ko: '전체를 2~5개로 나누고 한 부분의 비율을 대략 볼 때',
    },
    avoid: {
      'zh-Hant': '要比誰大誰小用 Bar Chart 長度比角度好比',
      en: 'To compare the parts, use Bar Chart: lengths are easier than angles',
      ja: '大小を比べるなら Bar Chart　角度より長さのほうが比べやすい',
      ko: '크기를 비교하려면 Bar Chart를 사용합니다. 각도보다 길이가 비교하기 쉽습니다',
    },
  },
  'donut-chart': {
    use: {
      'zh-Hant': '跟圓餅圖一樣 但總數也重要',
      en: 'Like a pie, when the total matters too',
      ja: '円グラフと同じで、合計も大事なとき',
      ko: '원그래프와 같지만 합계도 중요할 때',
    },
    avoid: {
      'zh-Hant': '超過五塊就合併成「其他」 或改用 Bar Chart',
      en: 'With more than five parts, put the rest in "Other" or use Bar Chart',
      ja: '5 個を超えたら「その他」にまとめるか Bar Chart',
      ko: '다섯 개가 넘으면 ‘기타’로 묶거나 Bar Chart를 사용합니다',
    },
  },
  'radial-chart': {
    use: {
      'zh-Hant': '一個目標完成幾 % 放在儀表板上',
      en: 'How much of one goal is done, on a dashboard',
      ja: '1 つの目標が何 % 進んだか　ダッシュボードに',
      ko: '대시보드에서 한 가지 목표가 몇 % 됐는지',
    },
    avoid: {
      'zh-Hant': '正在跑的進度用 Progress 好幾個要互相比就用 Bar Chart',
      en: 'For something still running, use Progress. To compare several, use Bar Chart',
      ja: '進行中の処理は Progress　いくつも比べるなら Bar Chart',
      ko: '진행 중인 작업은 Progress, 여러 개를 비교하려면 Bar Chart를 사용합니다',
    },
  },
  'back-to-top': {
    use: {
      'zh-Hant': '要滑好幾個畫面的長頁面、長清單',
      en: 'A page or list several screens long',
      ja: '何画面も続く長いページや一覧',
      ko: '여러 화면에 걸친 긴 페이지나 목록',
    },
    avoid: {
      'zh-Hant': '一兩個畫面就看完的短頁面 會擋到內容',
      en: 'A page of a screen or two, where it only covers things',
      ja: '1、2画面で終わる短いページでは内容に重なるだけ',
      ko: '한두 화면이면 끝나는 짧은 페이지에서는 내용만 가립니다',
    },
  },
};
