import type { Lang } from './i18n';

const zh = {
  title: 'Mermaid',
  intro: '用 Mermaid 語法寫流程圖 畫出來是手繪的',
  when: '什麼時候用',
  whenList: [
    '文件或部落格裡的流程、決策、系統之間的關係',
    '原本就在用 Mermaid 想換成手繪的樣子',
    '圖的內容常改 改文字比改圖檔快',
  ],
  limits: '目前的限制',
  limitList: [
    '只有流程圖（flowchart 和 graph）其他圖種之後慢慢補',
    '菱形、圓形等形狀還在畫 目前都是方框',
    'classDef 和 style 指定的顏色不會套用',
    '很大的圖線可能重疊 請拆成幾張',
  ],
  install: '安裝',
  installNote: '套件還沒發到 npm',
  component: '當元件用',
  componentNote: '`aria-label` 要寫這張圖在說什麼 給看不到畫面的人',
  auto: '原本就在用 Mermaid',
  autoNote:
    '加一行 import 頁面上的 `.mermaid` 區塊就會換成手繪版 其他圖種照舊用 Mermaid 原本的畫法\n需要打包工具和 React 目前不能只用 CDN 的 script 標籤',
  later: '之後才加進畫面的區塊 再呼叫一次 `drawMermaid()`',
  examples: '範例',
  syntax: 'Mermaid 官方的流程圖語法',
  down: '由上往下',
  across: '由左往右和分組',
};

const en: typeof zh = {
  title: 'Mermaid',
  intro: 'Write flowcharts in Mermaid syntax and get them drawn by hand',
  when: 'When to use it',
  whenList: [
    'Processes, decisions and how systems connect, in docs or a blog',
    'You already use Mermaid and want a hand-drawn look',
    'The diagram changes often, and editing text beats editing an image',
  ],
  limits: 'Limits for now',
  limitList: [
    'Flowcharts only (flowchart and graph); other kinds will follow',
    'Diamonds, circles and other shapes are still being drawn, so every node is a box',
    'Colours set with classDef or style are not applied',
    'Lines can overlap in very large diagrams, so split them up',
  ],
  install: 'Install',
  installNote: 'The package is not on npm yet',
  component: 'As a component',
  componentNote: 'Use `aria-label` to say what the diagram shows to someone who cannot see it',
  auto: 'Already using Mermaid',
  autoNote:
    'Add one import and the `.mermaid` blocks on the page are drawn by hand. Other kinds of diagram keep Mermaid’s own look\nIt needs a bundler and React; a CDN script tag does not work yet',
  later: 'For blocks added later, call `drawMermaid()` again',
  examples: 'Examples',
  syntax: 'Mermaid’s official flowchart syntax',
  down: 'Top to bottom',
  across: 'Left to right, with a group',
};

const ja: typeof zh = {
  title: 'Mermaid',
  intro: 'Mermaid の書き方でフローチャートを書くと 手描きで表示されます',
  when: '使いどころ',
  whenList: [
    'ドキュメントやブログの 手順、分岐、システムのつながり',
    'すでに Mermaid を使っていて 手描きの見た目にしたい',
    '図がよく変わり 画像より文字を直すほうが早い',
  ],
  limits: '今の制限',
  limitList: [
    'フローチャート（flowchart と graph）のみ ほかの図は順次追加します',
    'ひし形や円などは作画中のため すべて四角で表示されます',
    'classDef や style で指定した色は反映されません',
    '大きな図では線が重なることがあるので 分けてください',
  ],
  install: 'インストール',
  installNote: 'パッケージはまだ npm にありません',
  component: 'コンポーネントとして使う',
  componentNote: '`aria-label` には 画面が見えない人のために図の内容を書いてください',
  auto: 'すでに Mermaid を使っている場合',
  autoNote:
    'import を一行足すと ページの `.mermaid` が手描きになります ほかの図は Mermaid 本来の表示のままです\nバンドラーと React が必要で CDN の script タグだけではまだ使えません',
  later: 'あとから追加した図には `drawMermaid()` をもう一度呼びます',
  examples: '例',
  syntax: 'Mermaid 公式のフローチャート構文',
  down: '上から下',
  across: '左から右とグループ',
};

const ko: typeof zh = {
  title: 'Mermaid',
  intro: 'Mermaid 문법으로 순서도를 쓰면 손그림으로 그려집니다',
  when: '언제 쓰나요',
  whenList: [
    '문서나 블로그의 절차, 분기, 시스템 간의 관계',
    '이미 Mermaid를 쓰고 있고 손그림 모양으로 바꾸고 싶을 때',
    '그림이 자주 바뀌어 이미지보다 글자를 고치는 편이 빠를 때',
  ],
  limits: '지금의 제한',
  limitList: [
    '순서도(flowchart, graph)만 지원하며 다른 그림은 차차 추가합니다',
    '마름모, 원 같은 모양은 그리는 중이라 모두 네모로 나옵니다',
    'classDef나 style로 지정한 색은 적용되지 않습니다',
    '아주 큰 그림은 선이 겹칠 수 있으니 나눠 주세요',
  ],
  install: '설치',
  installNote: '패키지는 아직 npm에 없습니다',
  component: '컴포넌트로 쓰기',
  componentNote: '`aria-label`에는 화면을 볼 수 없는 사람을 위해 그림의 내용을 적어 주세요',
  auto: '이미 Mermaid를 쓰고 있다면',
  autoNote:
    'import 한 줄을 넣으면 페이지의 `.mermaid` 블록이 손그림이 됩니다 다른 그림은 Mermaid 원래 모양 그대로입니다\n번들러와 React가 필요하며 CDN script 태그만으로는 아직 쓸 수 없습니다',
  later: '나중에 추가한 블록은 `drawMermaid()`를 다시 호출하세요',
  examples: '예시',
  syntax: 'Mermaid 공식 순서도 문법',
  down: '위에서 아래로',
  across: '왼쪽에서 오른쪽, 그룹 포함',
};

export const MERMAID_PAGE: Record<Lang, typeof zh> = { 'zh-Hant': zh, en, ja, ko };

/** The diagrams the page shows, in each language. */
export const DIAGRAMS: Record<Lang, { down: string; across: string }> = {
  'zh-Hant': {
    down: `flowchart TD
  A[客人下單] --> B[確認庫存]
  B --> C{有貨嗎？}
  C -->|有| D[付款]
  C -->|沒有| E[通知補貨]
  E -.-> B
  D ==> F[出貨]`,
    across: `flowchart LR
  A[寫稿] --> B[排版]
  subgraph 檢查
    B --> C[校對]
  end
  C --> D[發布]`,
  },
  en: {
    down: `flowchart TD
  A[Order placed] --> B[Check stock]
  B --> C{In stock?}
  C -->|Yes| D[Pay]
  C -->|No| E[Restock]
  E -.-> B
  D ==> F[Ship]`,
    across: `flowchart LR
  A[Draft] --> B[Layout]
  subgraph Review
    B --> C[Proofread]
  end
  C --> D[Publish]`,
  },
  ja: {
    down: `flowchart TD
  A[注文] --> B[在庫確認]
  B --> C{在庫あり？}
  C -->|はい| D[支払い]
  C -->|いいえ| E[入荷依頼]
  E -.-> B
  D ==> F[発送]`,
    across: `flowchart LR
  A[執筆] --> B[組版]
  subgraph 確認
    B --> C[校正]
  end
  C --> D[公開]`,
  },
  ko: {
    down: `flowchart TD
  A[주문] --> B[재고 확인]
  B --> C{재고 있음?}
  C -->|예| D[결제]
  C -->|아니요| E[입고 요청]
  E -.-> B
  D ==> F[발송]`,
    across: `flowchart LR
  A[원고] --> B[편집]
  subgraph 검토
    B --> C[교정]
  end
  C --> D[발행]`,
  },
};
