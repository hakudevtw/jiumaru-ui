import type { Lang } from './i18n';

/** The words in the samples, so that each language reads its own. */
const WORDS = {
  'zh-Hant': [
    '客人',
    '商店',
    '下單',
    '收到',
    '有貨',
    '沒貨',
    '出貨',
    '道歉',
    '每天檢查庫存',
    '待付款',
    '已付款',
    '付款',
    '訂單',
    '點心',
    '飲料',
    '紅茶',
    '蛋糕',
    '出門',
    '排隊',
    '點餐',
    '店員',
    '買咖啡',
    '早期',
    '開店',
    '擴建',
    '待辦',
    '寫稿',
    '完成',
    '發布',
    '菜單',
  ],
  en: [
    'Guest',
    'Shop',
    'Order',
    'Got it',
    'In stock',
    'Sold out',
    'Ship',
    'Apologise',
    'Check stock daily',
    'Unpaid',
    'Paid',
    'Pay',
    'Order',
    'Sweets',
    'Drinks',
    'Tea',
    'Cake',
    'Going out',
    'Queue',
    'Order',
    'Staff',
    'Buying coffee',
    'Early days',
    'Opened',
    'Grew',
    'To do',
    'Draft',
    'Done',
    'Publish',
    'Menu',
  ],
  ja: [
    'お客さん',
    'お店',
    '注文',
    '了解',
    '在庫あり',
    '在庫なし',
    '発送',
    'お詫び',
    '毎日在庫を確認',
    '未払い',
    '支払済',
    '支払う',
    '注文票',
    'お菓子',
    '飲み物',
    '紅茶',
    'ケーキ',
    '外出',
    '並ぶ',
    '注文する',
    '店員',
    'コーヒーを買う',
    '初期',
    '開店',
    '拡張',
    '未着手',
    '執筆',
    '完了',
    '公開',
    'メニュー',
  ],
  ko: [
    '손님',
    '가게',
    '주문',
    '확인',
    '재고 있음',
    '품절',
    '발송',
    '사과',
    '매일 재고 확인',
    '미결제',
    '결제 완료',
    '결제',
    '주문서',
    '간식',
    '음료',
    '홍차',
    '케이크',
    '외출',
    '줄 서기',
    '주문하기',
    '점원',
    '커피 사기',
    '초기',
    '개점',
    '확장',
    '할 일',
    '원고',
    '완료',
    '발행',
    '메뉴',
  ],
} satisfies Record<Lang, string[]>;

/** The kinds she has been through, by the name the table gives them: theirs are no longer drafts. */
export const FINISHED = new Set<string>([]);

/** One sample for each kind drawn by hand, by the name the table gives it. */
export const samples = (lang: Lang, flowchart: string): Record<string, string> => {
  const [
    guest,
    shop,
    order,
    got,
    inStock,
    soldOut,
    ship,
    sorry,
    daily,
    unpaid,
    paid,
    pay,
    ticket,
    sweets,
    drinks,
    tea,
    cake,
    out,
    queue,
    choose,
    staff,
    coffee,
    early,
    opened,
    grew,
    todo,
    draft,
    done,
    publish,
    menu,
  ] = WORDS[lang];
  return {
    Flowchart: flowchart,
    Sequence: `sequenceDiagram
  actor A as ${guest}
  participant B as ${shop}
  A->>B: ${order}
  B-->>A: ${got}
  loop ${daily}
    B->>B: ${daily}
  end
  alt ${inStock}
    B->>A: ${ship}
  else ${soldOut}
    B->>A: ${sorry}
  end`,
    State: `stateDiagram-v2
  [*] --> ${unpaid.replaceAll(' ', '_')}
  ${unpaid.replaceAll(' ', '_')} --> ${paid.replaceAll(' ', '_')}: ${pay}
  ${paid.replaceAll(' ', '_')} --> [*]`,
    'Entity Relationship': `erDiagram
  CUSTOMER ||--o{ ORDER : "${order}"
  CUSTOMER {
    int id PK
    string name
  }
  ORDER {
    int id PK
    date created
  }`,
    Class: `classDiagram
  Item <|-- Drink
  Order *-- Item : ${ticket}
  class Item {
    +int price
    +total()
  }`,
    Mindmap: `mindmap
  ${menu}
    ${sweets}
      ${cake}
    ${drinks}
      ${tea}`,
    Timeline: `timeline
  title ${shop}
  section ${early}
    2024 : ${opened}
    2025 : ${grew} : ${menu}`,
    'User Journey': `journey
  title ${coffee}
  section ${out}
    ${queue}: 2: ${guest}
    ${choose}: 4: ${guest}, ${staff}
    ${pay}: 5: ${guest}`,
    Pie: `pie title ${shop}
  "${tea}" : 45
  "${cake}" : 30
  "${menu}" : 25`,
    'XY Chart': `xychart-beta
  title "${shop}"
  x-axis ["${tea}", "${cake}", "${menu}"]
  bar [45, 30, 25]`,
    Quadrant: `quadrantChart
  x-axis "${todo}" --> "${done}"
  y-axis "${early}" --> "${grew}"
  quadrant-1 "${publish}"
  quadrant-2 "${draft}"
  "${tea}": [0.3, 0.7]
  "${cake}": [0.75, 0.35]`,
    Treemap: `treemap-beta
"${menu}"
  "${drinks}"
    "${tea}": 40
  "${sweets}"
    "${cake}": 30`,
    Packet: `packet-beta
  0-15: "${order}"
  16-31: "${paid}"
  32-63: "${menu}"`,
    // Mermaid takes only Latin letters and numbers here
    Sankey: `sankey-beta
Menu,Drinks,60
Menu,Sweets,40
Drinks,Tea,60`,
    Radar: `radar-beta
  axis a["${tea}"], b["${cake}"], c["${queue}"], d["${staff}"], e["${menu}"]
  curve x{5, 3, 2, 4, 4}
  curve y{3, 4, 4, 2, 3}
  max 5`,
    Venn: `venn-beta
  set A["${drinks}"]
  set B["${sweets}"]
  union A,B["${menu}"]`,
    Gantt: `gantt
  title ${shop}
  dateFormat YYYY-MM-DD
  section ${early}
  ${draft} :a, 2026-01-01, 3d
  ${menu} :after a, 4d
  ${publish} :milestone, 2026-01-10, 0d`,
    GitGraph: `gitGraph
  commit id: "init"
  branch develop
  commit
  branch feature
  commit
  commit type: HIGHLIGHT id: "api"
  checkout develop
  merge feature
  checkout main
  branch hotfix
  commit id: "fix"
  checkout main
  merge hotfix tag: "v1.0.1"
  checkout develop
  cherry-pick id: "fix"
  commit type: REVERSE
  checkout main
  merge develop tag: "v1.1"`,
    Block: `block-beta
  columns 3
  a["${guest}"] b["${shop}"]:2
  c["${order}"] d["${pay}"] e["${ship}"]
  c-->d`,
    C4: `C4Context
  Person(u, "${guest}")
  System_Boundary(b, "${shop}") {
    System(s, "${order}", "${menu}")
    System(p, "${pay}")
  }
  Rel(u, s, "${order}")
  Rel(s, p, "${pay}")`,
    Requirement: `requirementDiagram
  requirement order {
    id: 1
    text: "${order}"
  }
  element app {
    type: "${shop}"
  }
  app - satisfies -> order`,
    Architecture: `architecture-beta
  group g(cloud)[Cloud]
  service web(server)[Web] in g
  service db(database)[DB] in g
  web:R --> L:db`,
    'Use Case': `usecase-beta
  actor "${guest}"
  "${guest}" --> o["${order}"]
  "${guest}" --> p["${pay}"]`,
    TreeView: `treeView-beta
  "src"
    "app.ts"
    "menu.ts"
  "README.md"`,
    Ishikawa: `ishikawa-beta
  ${soldOut}
    ${staff}
      ${queue}
    ${menu}
      ${cake}`,
    'JSON & YAML': `json-beta
  {"menu": {"tea": 40, "cake": 30}, "open": true}`,
    Railroad: `railroad-ebnf-beta
  order = "tea" | "cake" ;`,
    Wardley: `wardley-beta
  component Guest [0.9, 0.6]
  component Menu [0.6, 0.4]
  component Payment [0.3, 0.8]
  Guest -> Menu
  Menu -> Payment`,
    Cynefin: `cynefin-beta
  complex
    "${menu}"
  complicated
    "${pay}"
  chaotic
    "${soldOut}"
  clear
    "${order}"`,
    'Event Modeling': `eventmodeling
  tf 01 ui Menu
  tf 02 cmd Order
  tf 03 evt Ordered`,
    Agentflow: `agentflow-beta
  a["${order}"] --> b["${pay}"] --> c["${ship}"]`,
    Swimlanes: `swimlane-beta LR
  subgraph A [${guest}]
    a["${order}"]
  end
  subgraph B [${shop}]
    b["${ship}"]
  end
  a --> b`,
    Kanban: `kanban
  todo[${todo}]
    a[${draft}]
    b[${menu}]
  done[${done}]
    c[${publish}]`,
  };
};
