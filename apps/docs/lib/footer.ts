import type { Lang } from './i18n';

const zh = {
  intro: '手繪風格的 React 元件、圖表和 icon',
  explore: '逛逛',
  work: '喜歡我們的作品嗎？',
  pill: '合作 請喝咖啡',
  workText:
    '我們是工程師和 UI/UX 設計師\n網站設計、插畫等需求 歡迎寫信詢問\n或是請我們喝杯咖啡 支持我們！',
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
    pill: 'Hire us or buy a coffee',
    workText:
      'We are an engineer and a UI/UX designer\nWeb design or illustration? Email us\nOr buy us a coffee to support us!',
    coffee: 'Buy us a coffee',
    drawings: 'Art by',
    code: 'Code by',
  },
  ja: {
    intro: '手描き風の React コンポーネント、グラフ、アイコン',
    explore: '見てまわる',
    work: '作品を気に入りましたか？',
    pill: 'お仕事のご依頼・コーヒー',
    workText:
      'エンジニアと UI/UX デザイナーの二人組です\nWeb デザインやイラストのご依頼はメールで\nコーヒー一杯の応援もうれしいです！',
    coffee: 'コーヒーをおごる',
    drawings: '絵',
    code: 'コード',
  },
  ko: {
    intro: '손그림 스타일의 React 컴포넌트, 차트, 아이콘',
    explore: '둘러보기',
    work: '작품이 마음에 드시나요?',
    pill: '협업 문의 · 커피',
    workText:
      '개발자와 UI/UX 디자이너 두 사람이에요\n웹 디자인, 일러스트 의뢰는 메일로 주세요\n커피 한 잔으로 응원해 주셔도 좋아요!',
    coffee: '커피 한 잔 사주기',
    drawings: '그림',
    code: '코드',
  },
};
