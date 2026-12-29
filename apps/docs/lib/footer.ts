import type { Lang } from './i18n';

const zh = {
  intro: '手繪風格的 React 元件、圖表和 icon',
  explore: '逛逛',
  work: '喜歡我們的作品嗎？',
  workText:
    '我們是工程師和 UI/UX 設計師的組合\n可以接網站、設計、icon 和角色插畫等\n想拿掉署名或任何需求歡迎寫信詢問～\n或是請我們喝杯咖啡 支持我們！',
  coffee: '請我們喝杯咖啡',
  drawings: '圖',
  code: '程式',
};

export const FOOTER: Record<Lang, typeof zh> = {
  'zh-Hant': zh,
  en: {
    intro: 'Hand-drawn style React components, charts and icons',
    explore: 'Explore',
    work: 'Like our work?',
    workText:
      'We are an engineer and a UI/UX designer\nWe do websites, design, icons, characters and more\nTo drop the credit line, or for anything else, email us\nOr buy us a coffee to support us!',
    coffee: 'Buy us a coffee',
    drawings: 'Drawings by',
    code: 'Code by',
  },
  ja: {
    intro: '手描き風の React コンポーネント、グラフ、アイコン',
    explore: '見てまわる',
    work: '作品を気に入りましたか？',
    workText:
      'エンジニアと UI/UX デザイナーの二人組です\nサイト、デザイン、アイコン、キャラクターなどを作ります\nクレジット表記なしのご希望やご相談はメールで～\nコーヒー一杯の応援もうれしいです！',
    coffee: 'コーヒーをおごる',
    drawings: 'イラスト',
    code: 'コード',
  },
  ko: {
    intro: '손그림 스타일의 React 컴포넌트, 차트, 아이콘',
    explore: '둘러보기',
    work: '작품이 마음에 드시나요?',
    workText:
      '개발자와 UI/UX 디자이너 두 사람이에요\n웹사이트, 디자인, 아이콘, 캐릭터 등을 만들어 드려요\n출처 표시를 빼고 싶거나 다른 문의가 있으면 메일 주세요~\n커피 한 잔으로 응원해 주셔도 좋아요!',
    coffee: '커피 한 잔 사주기',
    drawings: '그림',
    code: '코드',
  },
};
