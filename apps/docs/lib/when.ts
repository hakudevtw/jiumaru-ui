import type { Lang } from './i18n';

/** The page on when a hand-drawn look helps, and when it does not. */
export const WHEN: Record<
  Lang,
  {
    title: string;
    intro: string;
    yes: string;
    yesList: string[];
    no: string;
    noList: string[];
    how: string;
    howText: string;
  }
> = {
  'zh-Hant': {
    title: '什麼時候用手繪風格',
    intro: '手繪（草圖、塗鴉）風格讓畫面比較親近 但不是每個產品都適合',
    yes: '適合',
    yesList: [
      '作品集、個人網站、部落格',
      '活動頁、品牌小站、想讓人記住的產品',
      '教學和給孩子用的內容',
      '原型和線框稿 看起來還沒定案 大家比較敢提意見',
    ],
    no: '不太適合',
    noList: [
      '資料很密的後台和長時間盯著看的工具',
      '金融、醫療等需要嚴肅可信的畫面',
      '很小的尺寸 線條細節會看不清楚',
    ],
    how: '和程式產生的草圖線有什麼不同',
    howText:
      'rough.js、wired-elements 這類做法是用演算法把直線畫得歪歪的 這裡的線條是人一筆一筆畫的圖 元件本身則建立在 Base UI 上 鍵盤和螢幕閱讀器照常可用',
  },
  en: {
    title: 'When to use a hand-drawn style',
    intro:
      'A hand-drawn, sketch or doodle look feels friendlier, but it does not suit every product',
    yes: 'A good fit',
    yesList: [
      'Portfolios, personal sites and blogs',
      'Event pages, small brand sites and products that want to be remembered',
      'Teaching material and things made for children',
      'Prototypes and wireframes: they look unfinished, so people speak up',
    ],
    no: 'Not a good fit',
    noList: [
      'Dense dashboards and tools people stare at all day',
      'Banking, health and other screens that must feel serious',
      'Very small sizes, where the detail of a line is lost',
    ],
    how: 'How it differs from sketch lines made by code',
    howText:
      'Libraries such as rough.js and wired-elements make straight lines wobbly with an algorithm. Here every component line is art a person drew, on top of Base UI, so keyboard and screen reader use stay as usual',
  },
  ja: {
    title: '手描き風が合う場面',
    intro: '手描き（ラフスケッチ）風の画面は親しみやすいですが、どの製品にも合うわけではありません',
    yes: '向いている',
    yesList: [
      'ポートフォリオ、個人サイト、ブログ',
      'イベントページ、小さなブランドサイト、覚えてもらいたい製品',
      '教材や子ども向けのコンテンツ',
      'プロトタイプやワイヤーフレーム　未完成に見えるので意見が出やすくなります',
    ],
    no: 'あまり向いていない',
    noList: [
      '情報量の多い管理画面や、長時間見続けるツール',
      '金融や医療など、堅実さが必要な画面',
      'とても小さいサイズ　線の細部が見えなくなります',
    ],
    how: 'コードで作るスケッチ線との違い',
    howText:
      'rough.js や wired-elements は、アルゴリズムで直線を揺らします　このライブラリの線は人が描いた絵で、土台は Base UI なので、キーボードやスクリーンリーダーは普段どおり使えます',
  },
  ko: {
    title: '손그림 스타일이 어울릴 때',
    intro: '손그림(스케치, 낙서) 스타일은 친근하지만 모든 제품에 어울리지는 않습니다',
    yes: '어울리는 곳',
    yesList: [
      '포트폴리오, 개인 사이트, 블로그',
      '이벤트 페이지, 작은 브랜드 사이트, 기억에 남고 싶은 제품',
      '교육 자료와 어린이를 위한 콘텐츠',
      '프로토타입과 와이어프레임: 미완성처럼 보여 의견을 내기 쉽습니다',
    ],
    no: '어울리지 않는 곳',
    noList: [
      '정보가 빽빽한 관리 화면과 오래 들여다보는 도구',
      '금융, 의료처럼 진중해야 하는 화면',
      '선의 세부가 보이지 않는 아주 작은 크기',
    ],
    how: '코드로 만든 스케치 선과의 차이',
    howText:
      'rough.js, wired-elements 같은 방식은 알고리즘으로 직선을 흔듭니다. 여기의 선은 사람이 그린 그림이고 Base UI 위에 만들어 키보드와 화면 낭독기를 평소처럼 쓸 수 있습니다',
  },
};
