import type { Lang } from './i18n';

const zh = {
  intro: '一筆一筆畫出來的 React 元件庫',
  explore: '逛逛',
  work: '歡迎合作',
  workText: '喜歡這個畫風 想做一個這樣的網站 或想拿掉署名 寫信給我們',
  drawings: '圖',
  code: '程式',
};

export const FOOTER: Record<Lang, typeof zh> = {
  'zh-Hant': zh,
  en: {
    intro: 'A React component library, drawn by hand line by line',
    explore: 'Explore',
    work: 'Work with us',
    workText:
      'Like the drawings, want a site like this one, or need the credit line gone? Write to us',
    drawings: 'Drawings by',
    code: 'Code by',
  },
  ja: {
    intro: '一本一本の線を手で描いた React コンポーネント集',
    explore: '見てまわる',
    work: 'お仕事のご相談',
    workText:
      'この絵が好き　こんなサイトを作りたい　クレジット表記を外したい　そんなときはメールをください',
    drawings: 'イラスト',
    code: 'コード',
  },
  ko: {
    intro: '한 획 한 획 손으로 그린 React 컴포넌트 라이브러리',
    explore: '둘러보기',
    work: '함께 일해요',
    workText:
      '그림이 마음에 들거나, 이런 사이트를 만들고 싶거나, 출처 표시를 빼고 싶다면 메일을 보내 주세요',
    drawings: '그림',
    code: '코드',
  },
};
