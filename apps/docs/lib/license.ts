import type { Lang } from './i18n';

/** The one line LICENSE asks for, in English in every language. */
export const CREDIT = 'JIUMARU UI, drawings by jiumaru, code by maomaru';
export const CONTACT = 'kiarao13945@gmail.com';

const zh = {
  title: '授權',
  intro: '免費使用 商用也可以 只要寫上署名',
  authoritative: '這一頁是白話說明 以英文的 LICENSE 全文為準',
  can: '可以',
  canList: [
    '個人網站、作品集、課堂作業',
    '公司的網站、產品和內部工具',
    '接案幫客戶做的網站',
    '改程式和樣式',
  ],
  cannot: '不可以',
  cannotList: [
    '把這套元件庫拿去賣',
    '把圖拿出來單獨用（素材包、貼紙、周邊、字型、icon 包、別的元件庫）',
    '把吉祥物當自己的角色、標誌或品牌',
    '拿圖訓練 AI',
  ],
  credit: '署名怎麼放',
  creditText:
    '放在使用你網站或 app 的人看得到的地方 下面三種擇一就好\n沒有網站的公開專案才能只寫在 README',
  footer: '頁尾',
  about: '關於頁',
  aboutLead: '關於這個 app',
  buy: '不想署名',
  buyText: '一次付清買斷就可以拿掉署名 其他條款一樣要遵守\n價格請來信詢問',
  write: '寫信給我們',
};

const en: typeof zh = {
  title: 'License',
  intro: 'Free to use, commercially too, as long as you show the credit line',
  authoritative: 'This page is a summary. The full LICENSE text is what applies',
  can: 'You can',
  canList: [
    'Use it on a personal site, a portfolio or coursework',
    'Use it in a company’s site, product or internal tool',
    'Use it in work done for a client',
    'Change the code and the styles',
  ],
  cannot: 'You can’t',
  cannotList: [
    'Sell the library itself',
    'Use the drawings on their own (asset packs, stickers, merchandise, fonts, icon sets or another component library)',
    'Use the mascot as your own character, logo or brand',
    'Train machine learning models on the drawings',
  ],
  credit: 'Showing the credit',
  creditText:
    'Put it where the people who use your site or app can see it. Any one of these is enough\nOnly a public project with no site can leave it in the README',
  footer: 'Footer',
  about: 'About page',
  aboutLead: 'About this app',
  buy: 'Without the credit',
  buyText:
    'A one-time payment removes the credit line. Every other term still applies\nWrite to us for the price',
  write: 'Email us',
};

const ja: typeof zh = {
  title: 'ライセンス',
  intro: 'クレジットを表記すれば　商用利用も無料です',
  authoritative: 'このページは要約です　正式な内容は英語の LICENSE 全文をご確認ください',
  can: 'できること',
  canList: [
    '個人サイト、ポートフォリオ、授業の課題で使う',
    '会社のサイト、製品、社内ツールで使う',
    '受託制作で使う',
    'コードやスタイルを変更する',
  ],
  cannot: 'できないこと',
  cannotList: [
    'このライブラリそのものを販売する',
    'イラストだけを取り出して使う（素材集、ステッカー、グッズ、フォント、アイコンセット、別のコンポーネントライブラリなど）',
    'マスコットを自分のキャラクター、ロゴ、ブランドとして使う',
    'イラストを機械学習の学習データにする',
  ],
  credit: 'クレジットの表記例',
  creditText:
    'サイトやアプリを使う人に見える場所に表記してください　次のいずれか一つで大丈夫です\nサイトのない公開プロジェクトに限り、README への記載でもかまいません',
  footer: 'フッター',
  about: 'このアプリについて',
  aboutLead: 'このアプリについて',
  buy: 'クレジットを表記しない場合',
  buyText:
    '一度お支払いいただくと、クレジット表記が不要になります　その他の条件は変わりません\n料金はメールでお問い合わせください',
  write: 'メールを送る',
};

const ko: typeof zh = {
  title: '라이선스',
  intro: '출처를 밝히면 상업적 이용도 무료입니다',
  authoritative: '이 페이지는 요약입니다. 정확한 내용은 영문 LICENSE 전문을 따릅니다',
  can: '할 수 있는 것',
  canList: [
    '개인 사이트, 포트폴리오, 수업 과제에 사용',
    '회사의 사이트, 제품, 사내 도구에 사용',
    '외주 작업에 사용',
    '코드와 스타일 수정',
  ],
  cannot: '할 수 없는 것',
  cannotList: [
    '이 라이브러리 자체를 판매',
    '그림만 따로 사용 (소재 모음, 스티커, 굿즈, 글꼴, 아이콘 세트, 다른 컴포넌트 라이브러리 등)',
    '마스코트를 자신의 캐릭터, 로고, 브랜드로 사용',
    '그림을 머신러닝 학습에 사용',
  ],
  credit: '출처 표시 방법',
  creditText:
    '사이트나 앱을 쓰는 사람이 볼 수 있는 곳에 표시해 주세요. 아래 중 하나면 됩니다\n사이트가 없는 공개 프로젝트만 README에 적어도 됩니다',
  footer: '푸터',
  about: '소개 페이지',
  aboutLead: '이 앱에 대하여',
  buy: '출처를 표시하지 않으려면',
  buyText:
    '한 번만 결제하면 출처 표시를 뺄 수 있습니다. 나머지 조건은 그대로 적용됩니다\n가격은 이메일로 문의해 주세요',
  write: '이메일 보내기',
};

export const LICENSE_PAGE: Record<Lang, typeof zh> = { 'zh-Hant': zh, en, ja, ko };
