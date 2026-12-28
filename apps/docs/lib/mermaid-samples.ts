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
    '사과 말씀',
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
  // Mermaid reads a bare name only without spaces
  const id = (word: string) => word.replaceAll(' ', '_');
  return {
    Flowchart: flowchart,
    Sequence: `sequenceDiagram
  actor A as ${guest}
  participant B as ${shop}
  participant C as ${staff}
  A->>B: ${order}
  B-->>A: ${got}
  Note over B,C: ${daily}
  B->C: ${ticket}
  loop ${daily}
    C->>C: ${daily}
  end
  alt ${inStock}
    C->>A: ${ship}
  else ${soldOut}
    C->>A: ${sorry}
  end
  opt ${pay}
    A->>B: ${pay}
  end`,
    ZenUML: `zenuml
  title ${order}
  @Actor A as "${guest}"
  B as "${shop}"
  A->B: ${order}
  B.check() {
    ok = Stock.query()
    return ok
  }
  if(ok) {
    B->A: ${ship}
  } else {
    B->A: ${sorry}
  }
  new Receipt()`,
    State: `stateDiagram-v2
  [*] --> ${id(unpaid)}
  ${id(unpaid)} --> ${id(paid)}: ${pay}
  state ${id(paid)} {
    [*] --> ${id(queue)}
    ${id(queue)} --> ${id(ship)}
  }
  state check <<choice>>
  ${id(paid)} --> check
  check --> ${id(done)}: ${inStock}
  check --> ${id(sorry)}: ${soldOut}
  ${id(done)} --> [*]
  note right of ${id(unpaid)}: ${daily}`,
    'Entity Relationship': `erDiagram
  CUSTOMER ||--o{ ORDER : "${order}"
  ORDER ||--|{ ITEM : "${ticket}"
  PRODUCT ||..o{ ITEM : "${menu}"
  CUSTOMER {
    int id PK
    string name
  }
  ORDER {
    int id PK
    int customer_id FK
    date created
  }
  ITEM {
    int order_id FK
    int product_id FK
    int count
  }
  PRODUCT {
    int id PK
    string name
    int price
  }`,
    Class: `classDiagram
  class Payable {
    <<interface>>
    +pay()
  }
  class Item {
    +string name
    #int price
    -int stock
    +total() int
  }
  Payable <|.. Order
  Item <|-- Drink
  Item <|-- Sweet
  Order *-- Item : ${ticket}
  Shop o-- Order
  Order ..> Receipt`,
    Mindmap: `mindmap
  ${menu}
    ${sweets}
      ${cake}
        ${inStock}
        ${soldOut}
    ${drinks}
      ${tea}
      ${coffee}
    ${order}
      ${pay}
      ${ship}`,
    Timeline: `timeline
  title ${shop}
  section ${early}
    2022 : ${draft}
    2023 : ${opened} : ${menu}
  section ${grew}
    2024 : ${publish}
    2025 : ${grew} : ${cake}`,
    'User Journey': `journey
  title ${coffee}
  section ${out}
    ${queue}: 2: ${guest}
    ${choose}: 4: ${guest}, ${staff}
  section ${pay}
    ${pay}: 3: ${guest}
    ${got}: 5: ${guest}, ${staff}`,
    Pie: `pie title ${shop}
  "${tea}" : 45
  "${cake}" : 30
  "${coffee}" : 15
  "${menu}" : 10`,
    'XY Chart': `xychart-beta
  title "${shop}"
  x-axis ["${tea}", "${cake}", "${coffee}", "${menu}"]
  bar [45, 30, 15, 10]
  line [30, 35, 25, 20]`,
    Quadrant: `quadrantChart
  x-axis "${todo}" --> "${done}"
  y-axis "${early}" --> "${grew}"
  quadrant-1 "${publish}"
  quadrant-2 "${draft}"
  quadrant-3 "${queue}"
  quadrant-4 "${ship}"
  "${tea}": [0.3, 0.7]
  "${cake}": [0.75, 0.35]
  "${coffee}": [0.8, 0.8]
  "${menu}": [0.2, 0.25]`,
    Treemap: `treemap-beta
"${menu}"
  "${drinks}"
    "${tea}": 40
    "${coffee}": 25
  "${sweets}"
    "${cake}": 30
    "${order}": 15`,
    Packet: `packet-beta
  0-15: "${order}"
  16-31: "${ticket}"
  32-63: "${menu}"
  +8: "${pay}"
  +8: "${paid}"
  +16: "${ship}"`,
    // Mermaid takes only Latin letters and numbers here
    Sankey: `sankey-beta
Menu,Drinks,60
Menu,Sweets,40
Drinks,Tea,35
Drinks,Coffee,25
Sweets,Cake,30
Sweets,Cookie,10`,
    Radar: `radar-beta
  axis a["${tea}"], b["${cake}"], c["${queue}"], d["${staff}"], e["${menu}"], f["${pay}"]
  curve x{5, 3, 2, 4, 4, 3}
  curve y{3, 4, 4, 2, 3, 5}
  max 5`,
    Venn: `venn-beta
  set A["${drinks}"]
  set B["${sweets}"]
  union A,B["${menu}"]`,
    Gantt: `gantt
  title ${shop}
  dateFormat YYYY-MM-DD
  section ${early}
  ${draft} :a, 2026-01-01, 4d
  ${menu} :b, after a, 5d
  section ${opened}
  ${choose} :c, after a, 3d
  ${order} :d, after b, 1w
  ${publish} :milestone, after d, 0d`,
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
  space f["${done}"] space
  block:g:3
    h["${tea}"] i["${cake}"] j["${coffee}"]
  end
  c-->d
  d==>e
  d-->f`,
    C4: `C4Context
  Person(u, "${guest}")
  Person(w, "${staff}")
  System_Boundary(b, "${shop}") {
    System(s, "${order}", "${menu}")
    System(p, "${ticket}", "${queue}")
  }
  System_Ext(m, "${pay}")
  Rel(u, s, "${order}")
  Rel(s, p, "${ticket}")
  Rel(w, p, "${ship}")
  Rel(s, m, "${pay}")`,
    Requirement: `requirementDiagram
  requirement order {
    id: 1
    text: "${order}"
  }
  functionalRequirement payment {
    id: 2
    text: "${pay}"
  }
  element app {
    type: "${shop}"
  }
  element check {
    type: "test"
  }
  app - satisfies -> order
  order - contains -> payment
  check - verifies -> payment`,
    Architecture: `architecture-beta
  group front(cloud)[Front]
  group back(cloud)[Back]
  service user(internet)[User]
  service web(server)[Web] in front
  service api(server)[API] in back
  service db(database)[DB] in back
  service files(disk)[Files] in back
  user:R --> L:web
  web:R --> L:api
  api:R --> L:db
  api:B --> T:files`,
    'Use Case': `usecase-beta
  actor "${guest}"
  "${guest}" --> a["${order}"]
  "${guest}" --> b["${pay}"]
  a --> c["${ship}"]
  b --> d["${got}"]`,
    TreeView: `treeView-beta
  "shop"
    "src"
      "app.ts"
      "menu"
        "tea.ts"
        "cake.ts"
    "public"
      "logo.svg"
    "README.md"`,
    Ishikawa: `ishikawa-beta
  ${soldOut}
    ${staff}
      ${queue}
      ${daily}
    ${menu}
      ${cake}
      ${tea}
    ${ship}
      ${order}`,
    'JSON & YAML': `json-beta
  {"shop": "JIUMARU", "open": true,
   "menu": [{"name": "tea", "price": 40}, {"name": "cake", "price": 90}],
   "pay": {"cash": true, "card": false}}`,
    Railroad: `railroad-ebnf-beta
  order = drink , [ sweet ] ;
  drink = "tea" | "coffee" ;
  sweet = "cake" | "cookie" ;`,
    Wardley: `wardley-beta
  component Guest [0.95, 0.6]
  component Menu [0.75, 0.45]
  component Order [0.6, 0.55]
  component Payment [0.4, 0.8]
  component Kitchen [0.3, 0.3]
  Guest -> Menu
  Menu -> Order
  Order -> Payment
  Order -> Kitchen`,
    Cynefin: `cynefin-beta
  complex
    "${menu}"
    "${grew}"
  complicated
    "${pay}"
    "${ticket}"
  chaotic
    "${soldOut}"
  clear
    "${order}"
    "${ship}"`,
    'Event Modeling': `eventmodeling
  tf 01 ui Menu
  tf 02 cmd PlaceOrder
  tf 03 evt Ordered
  tf 04 rmo Orders
  tf 05 ui Counter
  tf 06 cmd Pay
  tf 07 evt Paid`,
    Agentflow: `agentflow-beta
  a["${order}"] --> b["${ticket}"]
  a --> c["${pay}"]
  b --> d["${ship}"]
  c --> d
  d --> e["${done}"]`,
    Swimlanes: `swimlane-beta LR
  subgraph A [${guest}]
    a["${order}"]
    d["${got}"]
  end
  subgraph B [${shop}]
    b["${pay}"]
  end
  subgraph C [${staff}]
    c["${ship}"]
  end
  a --> b
  b --> c
  c --> d`,
    Kanban: `kanban
  todo[${todo}]
    a[${draft}]
    b[${menu}]
  doing[${queue}]
    d[${order}]
    e[${pay}]
  done[${done}]
    c[${publish}]
    f[${opened}]`,
  };
};
