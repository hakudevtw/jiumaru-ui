import type { Lang } from './i18n';

/** Two to a row on a phone: names of two lines beside each other. */
export const FRAMEWORKS = [
  {
    slug: 'next',
    head: 'app/layout.tsx',
    tested: 'Next.js 16.5.3',
    docs: 'https://nextjs.org/docs/app/api-reference/config/next-config-js/optimizePackageImports',
    docsUpdated: '2025-12-19',
    name: 'Next.js',
    file: 'app/page.tsx',
  },
  {
    slug: 'vite',
    head: 'index.html',
    tested: 'Vite 8.4',
    docs: 'https://vite.dev/config/dep-optimization-options',
    name: 'Vite',
    file: 'src/App.tsx',
  },
  {
    slug: 'tanstack-start',
    head: 'src/routes/__root.tsx',
    tested: 'TanStack Start 1.170.1',
    docs: 'https://vite.dev/config/ssr-options',
    name: 'TanStack Start',
    file: 'src/routes/index.tsx',
    config: {
      file: 'vite.config.ts',
      code: `import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [tanstackStart(), react()],
  ssr: { noExternal: [/^@jiumaru-ui\\//] },
});`,
    },
  },
  {
    slug: 'react-router',
    head: 'app/root.tsx',
    tested: 'React Router 8.5.5',
    docs: 'https://vite.dev/config/ssr-options',
    name: 'React Router',
    file: 'app/routes/home.tsx',
    config: {
      file: 'vite.config.ts',
      code: `import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [reactRouter()],
  ssr: { noExternal: [/^@jiumaru-ui\\//] },
});`,
    },
  },
  {
    slug: 'laravel',
    head: 'resources/views/app.blade.php',
    tested: 'laravel-vite-plugin 3.2.1',
    docs: 'https://laravel.com/docs/vite',
    name: 'Laravel',
    file: 'resources/js/pages/welcome.tsx',
    config: {
      file: 'vite.config.ts',
      code: `export default defineConfig({
  // keep your plugins
  ssr: { noExternal: [/^@jiumaru-ui\\//] },
});`,
    },
  },
  {
    slug: 'astro',
    head: 'src/pages/index.astro',
    tested: 'Astro 7.5.3',
    docs: 'https://docs.astro.build/en/reference/configuration-reference/#vite',
    name: 'Astro',
    file: 'src/components/Demo.tsx',
    config: {
      file: 'astro.config.mjs',
      code: `import react from '@astrojs/react';
import { defineConfig } from 'astro/config';

export default defineConfig({
  integrations: [react()],
  vite: {
    resolve: { noExternal: [/^@jiumaru-ui\\//] },
  },
});`,
    },
  },
] as const;

/** When the framework steps were last checked against the versions above. */
export const CHECKED = '2026-12-24';

export const ASTRO_PAGE = `---
import Demo from '../components/Demo';
---

<Demo client:load />`;

const zh = {
  guides: '指南',
  frameworks: '選擇框架',
  addPackages: '安裝套件',
  config: '加一行設定',
  configText: '伺服器端讀不到元件的 CSS\n需加上 `ssr.noExternal`',
  addReact: '未安裝 React 整合時 先執行',
  createLaravel: '尚無專案時先建立 安裝時選 React',
  laravelConfig: '僅開啟 SSR 時需要 加上 `ssr.noExternal`',
  updated: '更新日期',
  testedWith: '實測版本',
  reference: '參考文件',
  docsUpdated: '文件頁更新於',
  ssrHint: 'Astro、React Router、TanStack Start 與開啟 SSR 的 Laravel 需多一行設定',
  customize: '自訂顏色和字型',
  customizeText: '於主題編輯器調整顏色、字型與尺寸 即時預覽\n完成後複製 CSS 到專案',
  useIt: '使用元件',
  nextNote: '可直接用於 Server Component\n傳入事件處理函式的檔案需加 `use client`',
  astroNote: '互動元件需加 `client:load` 否則只輸出靜態 HTML',
  performance: '效能',
  intro: '手繪線條為圖片 檔案大於一般元件庫',
  sizes: '實際大小',
  sizesText: 'Vite 建置 gzip 後 不含 React',
  what: '引入什麼',
  oneButton: '一個 Button',
  oneIcon: '一個 icon',
  everything: '全部元件',
  limits: '限制',
  limitsList: [
    '`Button` 樣式 gzip 約 44 KB 只用一種也全部載入',
    '列印預設不含背景 手繪線條不會出現',
    '大量元件同頁的效能尚未量測',
    'Windows 高對比模式尚未逐一測試',
  ],
  art: '圖和樣式',
  artText: '圖包含在元件 CSS 中 只打包用到的元件\n建議啟用壓縮與長效快取',
  fonts: '字型',
  fontsText: '套件不含字型 中日韓字型通常大於整套元件',
  fontsList: [
    '只載入需要的語言和字重',
    '使用 `font-display: swap` 先顯示系統字',
    'Google Fonts 自動分片 只下載用到的部分',
    '自行託管字型時 授權允許才做子集',
  ],
};

const en: typeof zh = {
  guides: 'Guides',
  frameworks: 'Pick your framework',
  addPackages: 'Install the packages',
  config: 'Add one setting',
  configText: 'The server cannot load a component’s CSS. Add `ssr.noExternal`',
  addReact: 'If React is not set up yet, run',
  createLaravel: 'No project yet? Create one and pick React',
  laravelConfig: 'Only needed with SSR: add `ssr.noExternal`',
  updated: 'Updated',
  testedWith: 'Tried with',
  reference: 'Documentation',
  docsUpdated: 'page updated',
  ssrHint: 'Astro, React Router, TanStack Start and Laravel with SSR need one more setting',
  customize: 'Change colours and fonts',
  customizeText:
    'Adjust colours, fonts and sizes in the theme editor with a live preview, then copy the CSS',
  useIt: 'Use a component',
  nextNote:
    'Components work inside a Server Component. A file that passes event handlers needs `use client`',
  astroNote: 'Interactive components need `client:load`; without it you get static HTML',
  performance: 'Performance',
  intro: 'Every line is a drawing, so downloads are bigger than a typical component library’s',
  sizes: 'Real sizes',
  sizesText: 'Built with Vite, gzipped, not counting React itself',
  what: 'You import',
  oneButton: 'One Button',
  oneIcon: 'One icon',
  everything: 'Every component',
  limits: 'Limits',
  limitsList: [
    '`Button` styles are about 44 KB gzipped, all loaded even if you use one',
    'Printing skips backgrounds by default, so the lines do not print',
    'Not measured with very many components on one page',
    'Windows high contrast mode is not tested component by component',
  ],
  art: 'Drawings and styles',
  artText:
    'Drawings ship inside each component’s CSS, and only the components you use are bundled. Compress and cache the CSS and JS',
  fonts: 'Fonts',
  fontsText:
    'The packages load no fonts. Chinese, Japanese and Korean fonts are usually bigger than all the components',
  fontsList: [
    'Load only the languages and weights you use',
    'Use `font-display: swap` so text shows before the font arrives',
    'Google Fonts cuts CJK fonts into small slices and the browser downloads only what the page needs',
    'When hosting a font file yourself, subset it only if its license allows',
  ],
};

const ja: typeof zh = {
  guides: 'ガイド',
  frameworks: 'フレームワークを選ぶ',
  addPackages: 'パッケージをインストール',
  config: '設定を一行追加',
  configText:
    'このフレームワークはサーバー側でパッケージを直接読むため、コンポーネントが読み込む CSS を扱えません　`ssr.noExternal` を指定するとアプリと一緒にバンドルされます',
  addReact: 'React の設定がまだなら実行します',
  createLaravel: 'プロジェクトがまだなら作成し、React を選びます',
  laravelConfig:
    'サーバーサイドレンダリング（SSR）を有効にする場合だけ必要です　サーバーはコンポーネントの CSS を読めないため `ssr.noExternal` を指定します',
  updated: '更新日',
  testedWith: '確認したバージョン',
  reference: '参考ドキュメント',
  docsUpdated: 'ページ更新日',
  ssrHint:
    'フレームワークに慣れていれば上の手順で十分です　Astro、React Router、TanStack Start、SSR を使う Laravel は設定が一行必要です',
  customize: '色とフォントを変える',
  customizeText:
    'テーマエディターで色、フォント、サイズを調整するとすぐに反映されます　できた CSS をプロジェクトにコピーしてください',
  useIt: 'コンポーネントを使う',
  nextNote:
    'Server Component でそのまま使えます　イベントハンドラーを渡すファイルには `use client` が必要です',
  astroNote:
    '操作を受け付けるコンポーネントには `client:load` を付けます　付けないと静的な HTML になります',
  performance: 'パフォーマンス',
  intro:
    '手描きの線は画像なので、一般的なコンポーネントライブラリより重めです　以下は実際のサイズと、軽くするためにできることです',
  sizes: '実際のサイズ',
  sizesText: 'Vite でビルドし gzip した値で、React 本体は含みません',
  what: '読み込むもの',
  oneButton: 'Button ひとつ',
  oneIcon: 'アイコンひとつ',
  everything: '全コンポーネント',
  limits: '制限と未解決の点',
  limitsList: [
    '`Button` のスタイルは gzip で約 44 KB：三サイズ、三段階のラフさ、枠線と塗りがあり、一種類しか使わなくても全部読み込まれる',
    '印刷ではブラウザーが初期設定で背景を省くため、手描きの線は印刷されない',
    '大量のコンポーネントを一画面に置いたときの描画コストは未計測のため、ご自身のページで確認してください',
    'Windows のハイコントラストは Chrome のエミュレーションでボタンを確認しただけで、全コンポーネントは未確認',
  ],
  art: '絵とスタイル',
  artText:
    '絵は各コンポーネントの CSS に入っているので、画像をアップロードする必要はありません　使うコンポーネントだけがサイトに含まれます　ビルドした CSS と JS は圧縮して長めにキャッシュしてください　CDN を使うかはサイト次第です',
  fonts: 'フォント',
  fontsText:
    'パッケージはフォントを読み込みません　日中韓のフォントは全コンポーネントより大きいことが多いです',
  fontsList: [
    '使う言語とウェイトだけを読み込む',
    '`font-display: swap` で、届くまではシステムフォントを表示する',
    'Google Fonts は日中韓のフォントを細かく分割していて、必要な部分だけがダウンロードされる',
    'フォントファイルを自分で置く場合、サブセット化はライセンスが許すときだけ',
  ],
};

const ko: typeof zh = {
  guides: '가이드',
  frameworks: '프레임워크 선택',
  addPackages: '패키지 설치',
  config: '설정 한 줄 추가',
  configText:
    '이 프레임워크는 서버에서 패키지를 직접 읽기 때문에 컴포넌트가 불러오는 CSS를 처리하지 못합니다. `ssr.noExternal`을 지정하면 앱과 함께 번들됩니다',
  addReact: 'React를 아직 설정하지 않았다면 먼저 실행하세요',
  createLaravel: '프로젝트가 아직 없다면 먼저 만들고 React를 선택하세요',
  laravelConfig:
    '서버 사이드 렌더링(SSR)을 켤 때만 필요합니다. 서버는 컴포넌트의 CSS를 읽지 못하므로 `ssr.noExternal`을 지정합니다',
  updated: '업데이트',
  testedWith: '확인한 버전',
  reference: '참고 문서',
  docsUpdated: '문서 업데이트',
  ssrHint:
    '프레임워크에 익숙하다면 위의 단계면 충분합니다. Astro, React Router, TanStack Start, SSR을 쓰는 Laravel은 설정 한 줄이 더 필요합니다',
  customize: '색과 글꼴 바꾸기',
  customizeText:
    '테마 편집기에서 색, 글꼴, 크기를 조절하면 바로 반영됩니다. 완성한 CSS를 복사해 프로젝트에 붙여 넣으세요',
  useIt: '컴포넌트 사용',
  nextNote:
    'Server Component 안에서 바로 사용할 수 있습니다. 이벤트 핸들러를 넘기는 파일에는 `use client`가 필요합니다',
  astroNote: '상호작용하는 컴포넌트에는 `client:load`를 붙입니다. 없으면 정적 HTML만 나옵니다',
  performance: '성능',
  intro:
    '손으로 그린 선이 이미지라서 이 패키지는 일반 컴포넌트 라이브러리보다 무겁습니다. 아래에서 실제 크기와 직접 할 수 있는 일을 확인하세요',
  sizes: '실제 크기',
  sizesText: 'Vite로 빌드하고 gzip으로 압축한 크기이며 React는 제외했습니다',
  what: '가져오는 것',
  oneButton: 'Button 하나',
  oneIcon: '아이콘 하나',
  everything: '모든 컴포넌트',
  limits: '제약과 아직 해결하지 못한 점',
  limitsList: [
    '`Button`의 CSS는 gzip 기준 약 44 KB입니다: 세 가지 크기, 세 단계의 거칠기, 외곽선과 채움이 있으며 하나만 써도 전부 불러옵니다',
    '브라우저는 인쇄할 때 기본적으로 배경을 생략하므로 손그림 선이 인쇄되지 않습니다',
    '한 페이지에 아주 많은 컴포넌트를 둘 때의 렌더링 비용은 아직 측정하지 않았으니 직접 확인해 주세요',
    'Windows 고대비 모드는 Chrome 에뮬레이션에서 버튼만 확인했고 모든 컴포넌트를 확인하지는 않았습니다',
  ],
  art: '그림과 스타일',
  artText:
    '그림은 각 컴포넌트의 CSS 안에 들어 있어 따로 올릴 이미지 파일이 없고, 사용하는 컴포넌트만 사이트에 포함됩니다. 빌드한 CSS와 JS는 압축하고 오래 캐시하세요. CDN 사용은 선택입니다',
  fonts: '글꼴',
  fontsText:
    '패키지는 글꼴을 불러오지 않습니다. 한중일 글꼴은 보통 모든 컴포넌트를 합친 것보다 큽니다',
  fontsList: [
    '사용하는 언어와 굵기만 불러오기',
    '`font-display: swap`으로 글꼴이 오기 전에는 시스템 글꼴 표시',
    'Google Fonts는 한중일 글꼴을 작게 나눠 두므로 브라우저가 페이지에 필요한 부분만 내려받습니다',
    '글꼴 파일을 직접 제공한다면 라이선스가 허용할 때만 서브셋 만들기',
  ],
};

export const GUIDE: Record<Lang, typeof zh> = {
  'zh-Hant': zh,
  en,
  ja,
  ko,
};
