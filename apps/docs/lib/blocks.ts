import type { Lang } from './i18n';

const zh = {
  title: '頁面範例',
  intro: '幾個常見畫面 整段複製就能改',
  login: '登入',
  settings: '設定',
  order: '訂單',
};

export const BLOCKS: Record<Lang, typeof zh> = {
  'zh-Hant': zh,
  en: {
    title: 'Page examples',
    intro: 'Common screens, ready to copy and change',
    login: 'Sign in',
    settings: 'Settings',
    order: 'Order',
  },
  ja: {
    title: '画面の例',
    intro: 'よくある画面　コピーしてそのまま直せます',
    login: 'ログイン',
    settings: '設定',
    order: '注文',
  },
  ko: {
    title: '화면 예제',
    intro: '자주 쓰는 화면. 그대로 복사해서 고쳐 쓰세요',
    login: '로그인',
    settings: '설정',
    order: '주문',
  },
};
