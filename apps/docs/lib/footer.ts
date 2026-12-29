import type { Lang } from './i18n';

const zh = {
  intro: '手繪風格的 React 元件、圖表和 icon',
  explore: '逛逛',
  work: '歡迎合作',
  workText: '喜歡這個畫風\n想做一個網站 或想拿掉署名\n歡迎寫信諮詢我們～！',
  coffee: '請我們喝杯咖啡',
  close: '關閉',
  outside: '在 Ko-fi 開啟',
  drawings: '圖',
  code: '程式',
};

export const FOOTER: Record<Lang, typeof zh> = {
  'zh-Hant': zh,
  en: {
    intro: 'Hand-drawn style React components, charts and icons',
    explore: 'Explore',
    work: 'Work with us',
    workText: 'Like the drawings?\nWant a website, or the credit line gone?\nWrite to us and ask!',
    coffee: 'Buy us a coffee',
    close: 'Close',
    outside: 'Open on Ko-fi',
    drawings: 'Drawings by',
    code: 'Code by',
  },
  ja: {
    intro: '手描き風の React コンポーネント、グラフ、アイコン',
    explore: '見てまわる',
    work: 'お仕事のご相談',
    workText:
      'この絵が好き\nサイトを作りたい　クレジット表記を外したい\nお気軽にメールでご相談ください～！',
    coffee: 'コーヒーをごちそうする',
    close: '閉じる',
    outside: 'Ko-fi で開く',
    drawings: 'イラスト',
    code: 'コード',
  },
  ko: {
    intro: '손그림 스타일의 React 컴포넌트, 차트, 아이콘',
    explore: '둘러보기',
    work: '함께 일해요',
    workText:
      '그림이 마음에 드시나요?\n웹사이트를 만들고 싶거나 출처 표시를 빼고 싶다면\n편하게 메일로 문의해 주세요~!',
    coffee: '커피 한 잔 사주기',
    close: '닫기',
    outside: 'Ko-fi에서 열기',
    drawings: '그림',
    code: '코드',
  },
};
