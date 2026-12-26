import type { ChartGuide } from './chart-guides';

/** Telling apart what opens over a page: the same list on each of those pages. */
const CHOOSE: ChartGuide = {
  id: 'choose',
  title: {
    'zh-Hant': '彈出層怎麼選',
    en: 'Choosing between overlays',
    ja: 'オーバーレイの選び方',
    ko: '오버레이 고르기',
  },
  items: {
    'zh-Hant': [
      '先問需不需要打斷 不用回應的訊息用 `Toast` 或頁面上的 `Alert`',
      '不能復原或很重要的決定用 `Alert Dialog` 按鈕寫出動作 例如「刪除」',
      '掛在某個按鈕上的少量內容用 `Popover` 選動作用 `Dropdown Menu`',
      '要專心做完的一件小事用 `Dialog`',
      '一邊對照原本頁面一邊處理 例如篩選、設定、導覽 用 `Sheet`',
      '手機上短而快的選擇用 `Drawer` 同樣的內容在電腦上用 `Dialog`',
      '要讀很久的內容、多步驟流程 用整頁',
      '一定要有看得到的關閉方式 不能只靠下滑或點外面',
      '不要視窗疊視窗 剛進頁面不要自動彈出',
    ],
    en: [
      'First ask whether to interrupt at all: news that needs no answer is a `Toast` or an `Alert` on the page',
      'A decision that matters or cannot be undone is an `Alert Dialog`, with the action on its button, such as "Delete"',
      'A little content tied to a button is a `Popover`; a list of actions is a `Dropdown Menu`',
      'One small task that needs full attention is a `Dialog`',
      'Work done while looking back at the page, such as filters, settings or navigation, is a `Sheet`',
      'A short, quick choice on a phone is a `Drawer`; the same thing on a desktop is a `Dialog`',
      'Long reading and flows of several steps get a page of their own',
      'Always give a way to close that can be seen, not only a swipe or a press outside',
      'Do not stack one on another, and do not open one as the page arrives',
    ],
    ja: [
      'まず中断が必要かを考える　返事のいらない知らせは `Toast` かページ上の `Alert`',
      '重要な決定や元に戻せない操作は `Alert Dialog`　ボタンには「削除」のように操作を書く',
      'ボタンに付く少しの内容は `Popover`　操作の一覧は `Dropdown Menu`',
      '集中して終わらせる小さな作業は `Dialog`',
      '元のページを見ながら行う作業（絞り込み、設定、ナビ）は `Sheet`',
      'スマホでの短い選択は `Drawer`　同じ内容はデスクトップでは `Dialog`',
      '長く読む内容や何段階もある流れは別ページにする',
      '閉じる方法は必ず見えるようにする　スワイプや外側タップだけにしない',
      '重ねて開かない　ページを開いた直後に自動で出さない',
    ],
    ko: [
      '먼저 흐름을 끊어야 하는지 생각합니다. 답이 필요 없는 알림은 `Toast`나 페이지의 `Alert`',
      '중요하거나 되돌릴 수 없는 결정은 `Alert Dialog`. 버튼에는 ‘삭제’처럼 동작을 씁니다',
      '버튼에 붙는 적은 내용은 `Popover`, 동작 목록은 `Dropdown Menu`',
      '집중해서 끝내는 작은 작업은 `Dialog`',
      '원래 페이지를 보면서 하는 작업(필터, 설정, 내비게이션)은 `Sheet`',
      '휴대폰의 짧고 빠른 선택은 `Drawer`, 같은 내용이 데스크톱에서는 `Dialog`',
      '오래 읽는 내용이나 여러 단계의 흐름은 별도 페이지로 만듭니다',
      '닫는 방법은 항상 보여야 합니다. 밀기나 바깥 누르기만으로는 안 됩니다',
      '겹쳐 열지 않고, 페이지에 들어오자마자 띄우지 않습니다',
    ],
  },
  links: [
    ['NN/g: Bottom sheets', 'https://www.nngroup.com/articles/bottom-sheet/'],
    ['NN/g: Modal and nonmodal dialogs', 'https://www.nngroup.com/articles/modal-nonmodal-dialog/'],
    ['NN/g: Popups', 'https://www.nngroup.com/articles/popups/'],
  ],
};

export const OVERLAY_GUIDES: Record<string, ChartGuide[]> = Object.fromEntries(
  ['dialog', 'alert-dialog', 'sheet', 'drawer', 'popover'].map((slug) => [slug, [CHOOSE]]),
);
