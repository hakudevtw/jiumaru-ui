import type { Lang } from './i18n';
import { GROUPS } from './mermaid-kinds';
import { docsUrl, GUIDE, GUIDE_LABELS } from './mermaid-guide';
import { samples } from './mermaid-samples';

export { GROUPS };

const zh = {
  title: 'Mermaid',
  intro: '用 Mermaid 語法寫圖 畫出來是手繪的',
  when: '什麼時候用',
  whenList: [
    '文件或部落格裡的流程、決策、系統之間的關係',
    '原本就在用 Mermaid 想換成手繪的樣子',
    '圖的內容常改 改文字比改圖檔快',
  ],
  limits: '目前的限制',
  limitList: [
    '手繪版目前是草稿 各圖種只做了常見寫法',
    '平行四邊形、六角形等形狀還沒有圖 先畫成方框',
    '圖很大時 線可能重疊 請拆成幾張',
    '`classDef` `style` `linkStyle` 只會套用顏色 Mermaid 的主題設定和 `click` 連結不會套用',
    '標籤裡的圖示和粗體斜體不會顯示',
    '很多線連到分組時會繞得比較亂',
  ],
  install: '安裝',
  installNote: '套件還沒發到 npm',
  component: '當元件用',
  componentNote:
    '`aria-label` 要寫這張圖在說什麼 給看不到畫面的人\n想強調的線寫 `==>` 會畫成雙線 想改用顏色就加 `emphasis="color"` 顏色用 CSS 的 `--sk-flow-emphasis` 換',
  auto: '原本就在用 Mermaid',
  autoNote:
    '加一行 import 頁面上的 `.mermaid` 區塊就會換成手繪版 沒有手繪版的圖照舊用 Mermaid 原本的畫法\n需要打包工具和 React 目前不能只用 CDN 的 script 標籤',
  later: '之後才加進畫面的區塊 再呼叫一次 `drawMermaid()`',
  choose: '該用哪一種圖',
  want: '想讓人看懂什麼',
  kind: '用哪一種',
  draft: '草稿',
  see: '看範例',
  close: '關閉',
  status: '手繪版',
  supported: '草稿',
  groups: ['流程與互動', '資料與系統', '時間與工作', '數字', '整理想法'],
  chooseRows: [
    ['做事的步驟 中間有判斷', 'Flowchart'],
    ['誰和誰依序傳什麼', 'Sequence'],
    ['一樣東西有哪些狀態 怎麼切換', 'State'],
    ['資料表之間的關係', 'Entity Relationship'],
    ['程式的類別和繼承', 'Class'],
    ['工作排在什麼時候 誰卡住誰', 'Gantt'],
    ['事情按時間發生的順序', 'Timeline'],
    ['從一個主題往外發想和分類', 'Mindmap'],
    ['AI 代理之間的任務和資料怎麼走', 'Agentflow'],
    ['雲端或部署的服務怎麼連', 'Architecture'],
    ['自己排位置的方塊圖', 'Block'],
    ['軟體架構分層說明', 'C4'],
    ['把問題分到五種情境', 'Cynefin'],
    ['系統裡的資訊隨時間怎麼變', 'Event Modeling'],
    ['分支和合併', 'GitGraph'],
    ['一個問題有哪些原因（魚骨圖）', 'Ishikawa'],
    ['資料的巢狀結構（beta）', 'JSON & YAML'],
    ['待辦現在在哪一欄', 'Kanban'],
    ['網路封包的欄位', 'Packet'],
    ['各部分佔多少', 'Pie'],
    ['兩個軸分四格', 'Quadrant'],
    ['幾個面向的比較', 'Radar'],
    ['語法規則', 'Railroad'],
    ['需求和它們的關聯', 'Requirement'],
    ['數量從哪裡流到哪裡', 'Sankey'],
    ['分欄看誰負責哪一步', 'Swimlanes'],
    ['用面積比大小的階層', 'Treemap'],
    ['資料夾那樣的階層', 'TreeView'],
    ['誰能用系統做什麼', 'Use Case'],
    ['使用者一路上的感受', 'User Journey'],
    ['集合的重疊', 'Venn'],
    ['策略地圖', 'Wardley'],
    ['長條和折線', 'XY Chart'],
    ['用程式碼的寫法寫呼叫順序', 'ZenUML'],
  ],
  chooseNotes: [
    '三到五步又沒有分支 寫成編號清單就好',
    '兩個以上的角色來回溝通 用 Sequence 不要硬畫成流程圖',
    '想講現在是什麼狀態 用 State　想講接下來做什麼 用流程圖',
  ],
  write: '流程圖怎麼寫得清楚',
  writeList: [
    '方向固定一種 由上往下 `TD` 或由左往右 `LR`',
    '判斷的每一條出口都寫字 例如 `-->|有|`',
    '開始和結束用藥丸 `A([開始])` 判斷用菱形 `B{有貨嗎？}`',
    '一張圖只畫一個層次 超過大約 15 個框就拆開',
    '文字有括號等符號時用引號包起來 `A["付款 (信用卡)"]` 換行用 `<br>`',
  ],
  mistakes: '流程圖的常見錯誤',
  mistakeList: [
    '小寫的 `end` 是分組的結尾 框裡要寫就改成 `End`',
    '`A---oB` 和 `A---xB` 會被當成圓點和叉叉的線頭 `---` 後面留一個空格',
    '同一個代號給兩次文字 只有後面那次算數',
    '拿流程圖畫很複雜的程式（例如遞迴）通常看不懂 換別種圖或直接看程式',
  ],
  syntax: 'Mermaid 官方的流程圖語法',
  down: '由上往下',
};

const en: typeof zh = {
  title: 'Mermaid',
  intro: 'Write diagrams in Mermaid syntax and get them drawn by hand',
  when: 'When to use it',
  whenList: [
    'Processes, decisions and how systems connect, in docs or a blog',
    'You already use Mermaid and want a hand-drawn look',
    'The diagram changes often, and editing text beats editing an image',
  ],
  limits: 'Limits for now',
  limitList: [
    'The hand-drawn versions are drafts that cover the common syntax of each kind',
    'Parallelograms, hexagons and some other shapes have no drawings yet, so they are boxes',
    'Lines can overlap in very large diagrams, so split them up',
    '`classDef`, `style` and `linkStyle` only set colours. Mermaid themes and `click` links are not applied',
    'Icons, bold and italics in labels are not shown',
    'Many lines into groups can take untidy routes',
  ],
  install: 'Install',
  installNote: 'The package is not on npm yet',
  component: 'As a component',
  componentNote:
    'Use `aria-label` to say what the diagram shows to someone who cannot see it\nA line written `==>` stands out as a double line. Add `emphasis="color"` for a coloured one, and set the colour with `--sk-flow-emphasis` in CSS',
  auto: 'Already using Mermaid',
  autoNote:
    'Add one import and the `.mermaid` blocks on the page are drawn by hand. Anything with no hand-drawn version keeps Mermaid’s own look\nIt needs a bundler and React; a CDN script tag does not work yet',
  later: 'For blocks added later, call `drawMermaid()` again',
  choose: 'Which diagram to use',
  want: 'To show',
  kind: 'Use',
  draft: 'Draft',
  see: 'Sample',
  close: 'Close',
  status: 'Drawn by hand',
  supported: 'Draft',
  groups: [
    'Processes and interaction',
    'Data and systems',
    'Time and work',
    'Numbers',
    'Sorting out ideas',
  ],
  chooseRows: [
    ['Steps of a task, with decisions', 'Flowchart'],
    ['Who sends what to whom, in order', 'Sequence'],
    ['The states of one thing and what changes them', 'State'],
    ['How database tables relate', 'Entity Relationship'],
    ['Classes and inheritance in code', 'Class'],
    ['When work happens and what blocks what', 'Gantt'],
    ['Events in the order they happened', 'Timeline'],
    ['Ideas branching from one topic', 'Mindmap'],
    ['How work and data move between AI agents', 'Agentflow'],
    ['How services in a cloud or deployment connect', 'Architecture'],
    ['Blocks whose positions you set yourself', 'Block'],
    ['Software architecture at several levels', 'C4'],
    ['Sorting problems into five domains', 'Cynefin'],
    ['How a system’s information changes over time', 'Event Modeling'],
    ['Branches and merges', 'GitGraph'],
    ['The causes of one problem (fishbone)', 'Ishikawa'],
    ['The nesting of a data file (beta)', 'JSON & YAML'],
    ['Which column each task is in', 'Kanban'],
    ['The fields of a network packet', 'Packet'],
    ['Parts of a whole', 'Pie'],
    ['Items on two axes, in four quadrants', 'Quadrant'],
    ['Several measures around one centre', 'Radar'],
    ['Grammar rules', 'Railroad'],
    ['Requirements and what they link to', 'Requirement'],
    ['How much flows from where to where', 'Sankey'],
    ['Steps in lanes, one per owner', 'Swimlanes'],
    ['Nested rectangles sized by value', 'Treemap'],
    ['A folder-like hierarchy', 'TreeView'],
    ['Who can do what with a system', 'Use Case'],
    ['How each step feels to a user', 'User Journey'],
    ['Where sets overlap', 'Venn'],
    ['A strategy map', 'Wardley'],
    ['Bars and lines', 'XY Chart'],
    ['Call order, written like code', 'ZenUML'],
  ],
  chooseNotes: [
    'Three to five steps with no branch: a numbered list is enough',
    'Two or more parties going back and forth: use Sequence, not a flowchart',
    'Use State when the point is what it is now, a flowchart when the point is what happens next',
  ],
  write: 'Writing a clear flowchart',
  writeList: [
    'Keep one direction: top to bottom `TD` or left to right `LR`',
    'Label every exit of a decision, such as `-->|Yes|`',
    'Use a pill for the start and end, `A([Start])`, and a diamond for a decision, `B{In stock?}`',
    'Keep one level of detail, and split past about 15 nodes',
    'Quote text with brackets or symbols: `A["Pay (card)"]`. Break lines with `<br>`',
  ],
  mistakes: 'Common flowchart mistakes',
  mistakeList: [
    'Lowercase `end` closes a subgraph. Write `End` inside a node',
    '`A---oB` and `A---xB` become circle and cross line ends, so leave a space after `---`',
    'When one ID gets two labels, only the last one counts',
    'Flowcharts suit simple processes. For something like recursion, use another diagram or read the code',
  ],
  syntax: 'Mermaid’s official flowchart syntax',
  down: 'Top to bottom',
};

const ja: typeof zh = {
  title: 'Mermaid',
  intro: 'Mermaid の書き方で図を書くと 手描きで表示されます',
  when: '使いどころ',
  whenList: [
    'ドキュメントやブログの 手順、分岐、システムのつながり',
    'すでに Mermaid を使っていて 手描きの見た目にしたい',
    '図がよく変わり 画像より文字を直すほうが早い',
  ],
  limits: '今の制限',
  limitList: [
    '手描き版はまだ下書きで よく使う書き方だけに対応しています',
    '平行四辺形や六角形などの絵はまだないため 四角で表示されます',
    '大きな図では線が重なることがあるので 分けてください',
    '`classDef` `style` `linkStyle` で変わるのは色だけです　Mermaid のテーマと `click` のリンクは反映されません',
    'ラベル内のアイコン、太字、斜体は表示されません',
    'グループにつながる線が多いと 経路が乱れることがあります',
  ],
  install: 'インストール',
  installNote: 'パッケージはまだ npm にありません',
  component: 'コンポーネントとして使う',
  componentNote:
    '`aria-label` には 画面が見えない人のために図の内容を書いてください\n目立たせたい線は `==>` と書くと二重線になります　色で目立たせるなら `emphasis="color"` を付け 色は CSS の `--sk-flow-emphasis` で変えます',
  auto: 'すでに Mermaid を使っている場合',
  autoNote:
    'import を一行足すと ページの `.mermaid` が手描きになります　手描き版がない図は Mermaid 本来の表示のままです\nバンドラーと React が必要で CDN の script タグだけではまだ使えません',
  later: 'あとから追加した図には `drawMermaid()` をもう一度呼びます',
  choose: 'どの図を使うか',
  want: '伝えたいこと',
  kind: '図の種類',
  draft: '下書き',
  see: '例を見る',
  close: '閉じる',
  status: '手描き',
  supported: '下書き',
  groups: ['流れとやり取り', 'データとシステム', '時間と作業', '数値', '考えの整理'],
  chooseRows: [
    ['判断を含む作業の手順', 'Flowchart'],
    ['誰が誰に何を順に送るか', 'Sequence'],
    ['ひとつのものの状態と その切り替わり', 'State'],
    ['データベースのテーブル同士の関係', 'Entity Relationship'],
    ['プログラムのクラスと継承', 'Class'],
    ['作業の時期と 何が何を待つか', 'Gantt'],
    ['出来事の起きた順番', 'Timeline'],
    ['ひとつのテーマから広げる発想と分類', 'Mindmap'],
    ['AI エージェント間の作業とデータの流れ', 'Agentflow'],
    ['クラウドやデプロイ先のサービス構成', 'Architecture'],
    ['位置を自分で決めるブロック図', 'Block'],
    ['ソフトウェア構成を段階ごとに説明', 'C4'],
    ['問題を五つの領域に分ける', 'Cynefin'],
    ['システムの情報の移り変わり', 'Event Modeling'],
    ['ブランチとマージ', 'GitGraph'],
    ['ひとつの問題の原因（特性要因図）', 'Ishikawa'],
    ['データの入れ子構造（beta）', 'JSON & YAML'],
    ['タスクが今どの列にあるか', 'Kanban'],
    ['ネットワークパケットの構成', 'Packet'],
    ['全体に占める割合', 'Pie'],
    ['二軸で四つに分ける', 'Quadrant'],
    ['複数の観点の比較', 'Radar'],
    ['文法規則', 'Railroad'],
    ['要件とそのつながり', 'Requirement'],
    ['量がどこからどこへ流れるか', 'Sankey'],
    ['担当ごとのレーンで手順を見る', 'Swimlanes'],
    ['面積で大きさを示す階層', 'Treemap'],
    ['フォルダーのような階層', 'TreeView'],
    ['誰がシステムで何をできるか', 'Use Case'],
    ['利用者の体験を順に見る', 'User Journey'],
    ['集合の重なり', 'Venn'],
    ['戦略マップ', 'Wardley'],
    ['棒と折れ線', 'XY Chart'],
    ['コードのように書く呼び出し順', 'ZenUML'],
  ],
  chooseNotes: [
    '分岐のない 3〜5 ステップなら番号付きリストで十分',
    '二者以上がやり取りするなら フローチャートではなく Sequence',
    '今どの状態かが大事なら State　次に何をするかが大事ならフローチャート',
  ],
  write: 'わかりやすいフローチャートの書き方',
  writeList: [
    '向きはひとつに決める　上から下の `TD` か左から右の `LR`',
    '判断の出口にはすべてラベルを付ける　例 `-->|はい|`',
    '開始と終了はカプセル形 `A([開始])`　判断はひし形 `B{在庫あり？}`',
    '一枚は同じ細かさにそろえ 15 個ほどを超えたら分ける',
    'かっこや記号を含む文字は引用符で囲む `A["支払い (カード)"]`　改行は `<br>`',
  ],
  mistakes: 'フローチャートのよくある間違い',
  mistakeList: [
    '小文字の `end` はグループの終わり　ノード内では `End` にする',
    '`A---oB` と `A---xB` は丸と×の線端になるので `---` の後に空白を入れる',
    '同じ ID に二回文字を付けると 後のものだけが使われる',
    'フローチャートは単純な流れ向き　再帰などは別の図かコードで',
  ],
  syntax: 'Mermaid 公式のフローチャート構文',
  down: '上から下',
};

const ko: typeof zh = {
  title: 'Mermaid',
  intro: 'Mermaid 문법으로 그림을 작성하면 손그림으로 그려집니다',
  when: '언제 쓰나요',
  whenList: [
    '문서나 블로그의 절차, 분기, 시스템 간의 관계',
    '이미 Mermaid를 쓰고 있고 손그림 모양으로 바꾸고 싶을 때',
    '그림이 자주 바뀌어 이미지보다 글자를 고치는 편이 빠를 때',
  ],
  limits: '지금의 제한',
  limitList: [
    '손그림 버전은 아직 초안이며 자주 쓰는 문법만 지원합니다',
    '평행사변형, 육각형 같은 모양은 아직 그림이 없어 네모로 나옵니다',
    '아주 큰 그림은 선이 겹칠 수 있으니 나눠 주세요',
    '`classDef`, `style`, `linkStyle`은 색만 적용됩니다. Mermaid 테마와 `click` 링크는 적용되지 않습니다',
    '레이블의 아이콘, 굵게, 기울임은 표시되지 않습니다',
    '그룹에 연결된 선이 많으면 경로가 어지러울 수 있습니다',
  ],
  install: '설치',
  installNote: '패키지는 아직 npm에 없습니다',
  component: '컴포넌트로 쓰기',
  componentNote:
    '`aria-label`에는 화면을 볼 수 없는 사람을 위해 그림의 내용을 적어 주세요\n강조할 선은 `==>`로 쓰면 이중선이 됩니다. 색으로 강조하려면 `emphasis="color"`를 넣고, 색은 CSS의 `--sk-flow-emphasis`로 바꿉니다',
  auto: '이미 Mermaid를 쓰고 있다면',
  autoNote:
    'import 한 줄을 넣으면 페이지의 `.mermaid` 블록이 손그림이 됩니다. 손그림 버전이 없는 그림은 Mermaid 원래 모양 그대로입니다\n번들러와 React가 필요하며 CDN script 태그만으로는 아직 쓸 수 없습니다',
  later: '나중에 추가한 블록은 `drawMermaid()`를 다시 호출하세요',
  choose: '어떤 그림을 쓸까',
  want: '보여 주려는 것',
  kind: '그림 종류',
  draft: '초안',
  see: '예시 보기',
  close: '닫기',
  status: '손그림',
  supported: '초안',
  groups: ['흐름과 상호작용', '데이터와 시스템', '시간과 작업', '숫자', '생각 정리'],
  chooseRows: [
    ['판단이 있는 작업 절차', 'Flowchart'],
    ['누가 누구에게 무엇을 차례로 보내는지', 'Sequence'],
    ['한 대상의 상태와 전환', 'State'],
    ['데이터베이스 테이블 간의 관계', 'Entity Relationship'],
    ['코드의 클래스와 상속', 'Class'],
    ['작업 일정과 선후 관계', 'Gantt'],
    ['사건이 일어난 순서', 'Timeline'],
    ['한 주제에서 뻗는 아이디어와 분류', 'Mindmap'],
    ['AI 에이전트 사이의 작업과 데이터 흐름', 'Agentflow'],
    ['클라우드나 배포 환경의 서비스 연결', 'Architecture'],
    ['위치를 직접 정하는 블록도', 'Block'],
    ['단계별 소프트웨어 구조', 'C4'],
    ['문제를 다섯 영역으로 분류', 'Cynefin'],
    ['시간에 따른 시스템 정보의 변화', 'Event Modeling'],
    ['브랜치와 병합', 'GitGraph'],
    ['한 문제의 원인(어골도)', 'Ishikawa'],
    ['데이터의 중첩 구조(beta)', 'JSON & YAML'],
    ['작업이 어느 열에 있는지', 'Kanban'],
    ['네트워크 패킷의 필드', 'Packet'],
    ['전체에서 차지하는 비율', 'Pie'],
    ['두 축으로 나눈 사분면', 'Quadrant'],
    ['여러 항목의 비교', 'Radar'],
    ['문법 규칙', 'Railroad'],
    ['요구 사항과 연결 관계', 'Requirement'],
    ['양이 어디에서 어디로 흐르는지', 'Sankey'],
    ['담당자별 레인으로 보는 절차', 'Swimlanes'],
    ['면적으로 크기를 나타내는 계층', 'Treemap'],
    ['폴더 같은 계층', 'TreeView'],
    ['누가 시스템에서 무엇을 할 수 있는지', 'Use Case'],
    ['사용자가 단계마다 느끼는 것', 'User Journey'],
    ['집합의 겹침', 'Venn'],
    ['전략 지도', 'Wardley'],
    ['막대와 꺾은선', 'XY Chart'],
    ['코드처럼 쓰는 호출 순서', 'ZenUML'],
  ],
  chooseNotes: [
    '갈림길 없는 3~5단계라면 번호 목록으로 충분합니다',
    '둘 이상이 주고받는다면 순서도 말고 Sequence를 쓰세요',
    '지금 어떤 상태인지가 중요하면 State, 다음에 할 일이 중요하면 순서도',
  ],
  write: '알아보기 쉬운 순서도 쓰기',
  writeList: [
    '방향은 하나로: 위에서 아래 `TD` 또는 왼쪽에서 오른쪽 `LR`',
    '판단에서 나가는 선마다 글자를 붙입니다. 예: `-->|예|`',
    '시작과 끝은 알약 `A([시작])`, 판단은 마름모 `B{재고 있음?}`로 씁니다',
    '한 장은 같은 수준으로, 15개쯤 넘으면 나눕니다',
    '괄호나 기호가 있는 글은 따옴표로: `A["결제 (카드)"]`. 줄바꿈은 `<br>`',
  ],
  mistakes: '순서도의 흔한 실수',
  mistakeList: [
    '소문자 `end`는 그룹의 끝입니다. 노드 안에서는 `End`로 쓰세요',
    '`A---oB`와 `A---xB`는 원과 X 모양 선끝이 되므로 `---` 뒤에 공백을 두세요',
    '같은 ID에 글을 두 번 주면 마지막 것만 적용됩니다',
    '순서도는 단순한 흐름에 알맞습니다. 재귀 같은 것은 다른 그림이나 코드를 보세요',
  ],
  syntax: 'Mermaid 공식 순서도 문법',
  down: '위에서 아래로',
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
  D --> F[出貨]`,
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
  D --> F[Ship]`,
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
  D --> F[発送]`,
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
  D --> F[발송]`,
    across: `flowchart LR
  A[원고] --> B[편집]
  subgraph 검토
    B --> C[교정]
  end
  C --> D[발행]`,
  },
};

export const SYNTAX_URL = 'https://mermaid.js.org/syntax/flowchart.html';

/** The page as plain Markdown, for llms.txt and the copy button. In English. */
export function mermaidMarkdown() {
  const list = (items: string[]) => items.map((item) => `- ${item}`).join('\n');
  const drawn = samples('en', DIAGRAMS.en.across);
  const rows = en.chooseRows
    .map(([want, kind]) => `| ${want} | ${kind} | ${en.supported} |`)
    .join('\n');
  const labels = GUIDE_LABELS.en;
  const kinds = en.chooseRows
    .filter(([, kind]) => kind in drawn)
    .map(([, kind]) => {
      const [when, avoid, draws, missing] = GUIDE.en[kind];
      return `#### ${kind}

- ${labels.when}: ${when}
- ${labels.avoid}: ${avoid}
- ${labels.draws}: ${draws}
- ${labels.missing}: ${missing}
- ${labels.official}: ${docsUrl(kind)}

\`\`\`mermaid
${drawn[kind]}
\`\`\``;
    })
    .join('\n\n');
  return `## ${en.title}

${en.intro}. The package is @jiumaru-ui/mermaid: \`<Mermaid code={...} aria-label="..." />\`, or
\`import '@jiumaru-ui/mermaid/auto'\` to draw the \`.mermaid\` blocks already on a page.
Official syntax: ${SYNTAX_URL}

### ${en.choose}

| ${en.want} | ${en.kind} | ${en.status} |
| --- | --- | --- |
${rows}

${list(en.chooseNotes)}

### ${en.write}

${list(en.writeList)}

### ${en.mistakes}

${list(en.mistakeList)}

### ${en.limits}

${list(en.limitList)}

### Each kind

${kinds}

### Example

\`\`\`mermaid
${DIAGRAMS.en.down}
\`\`\`
`;
}
