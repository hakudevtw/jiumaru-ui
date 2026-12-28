import type { Lang } from './i18n';

/** In the order shadcn lists them. */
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
  unpublished: '套件還沒有發布到 npm 下面是發布後的步驟',
  addPackages: '安裝套件',
  config: '加一行設定',
  configText:
    '這個框架在伺服器端會直接讀套件 讀不了元件引入的 CSS\n加上 `ssr.noExternal` 讓它跟著你的程式一起打包',
  addReact: '還沒裝 React 整合的話先執行',
  createLaravel: '還沒有專案的話先建立 安裝時選 React',
  laravelConfig:
    '只有開啟伺服器端渲染（SSR）才需要 伺服器讀不了元件引入的 CSS 加上 `ssr.noExternal` 就可以',
  optimize: '套件優化設定',
  optimizeNext:
    'Next.js 的 `optimizePackageImports`（實驗性）實測打包大小沒有差別 `transpilePackages` 是給沒編譯過的套件用的 兩個都不用設',
  optimizeVite: 'Vite 的 `optimizeDeps` 只影響開發伺服器 這套元件不需要設定',
  optimizeRest: '除了上面那行 不需要其他套件優化設定',
  updated: '更新日期',
  testedWith: '實測版本',
  reference: '參考文件',
  docsUpdated: '文件頁更新於',
  ssrHint:
    '已經熟悉你的框架的話 照上面裝好就能用\nAstro、React Router、TanStack Start 和開 SSR 的 Laravel 要多一行設定',
  customize: '自訂顏色和字型',
  customizeText: '在主題編輯器調顏色、字型和尺寸 畫面會馬上跟著變\n調好後複製 CSS 貼進你的專案',
  useIt: '使用元件',
  nextNote: 'Server Component 裡可以直接用\n要傳事件處理函式時 那個檔案要加 `use client`',
  astroNote: '需要互動的元件要加 `client:load` 沒加只會輸出靜態 HTML',
  performance: '效能',
  intro: '手繪線條是圖 所以這套比一般元件庫重一些 下面是實際大小和可以做的事',
  sizes: '實際大小',
  sizesText: '用 Vite 建置、gzip 之後、不含 React 本身',
  what: '引入什麼',
  oneButton: '一個 Button',
  oneIcon: '一個 icon',
  everything: '全部元件',
  drawings: '插圖怎麼處理',
  drawingsText: '手繪線條描成向量後路徑很長 直接拿來用會很重 建置時做了這些事',
  drawingsList: [
    '座標格從每個像素約 160 單位降到 6 單位重畫：全部原圖 2.3 MB（gzip 601 KB） 處理後路徑是 880 KB（gzip 167 KB）',
    '會伸縮的框切成三塊或九塊 四角固定、只拉中間 所以一套圖可以用在任何寬高\n每一塊只留看得到的筆畫',
    '圖當成 CSS `mask` 用 顏色由 CSS 給 換色和深色模式不用另一套圖',
    '每個元件一個 CSS 檔 只帶自己用到的圖',
    '畫線不用 SVG 濾鏡 也不靠 JavaScript 逐格重畫',
  ],
  tradeoffs: '取捨',
  tradeoffsList: [
    '用真的手繪圖 不用程式或濾鏡模擬：保留筆觸、執行時較省 但下載比一般元件庫大 每種粗糙度都要多一張圖',
    '圖包在 CSS 裡 不另外放檔案：不用多發請求、線條不會晚到 但 CSS 變大 改一張圖整個檔案要重新下載',
    '一張圖切塊後伸縮：任何寬高都能用 但尺寸差太多時中段的線會被拉長或壓扁',
    '座標取整到每像素 6 單位：小很多 但放得很大時細節比原圖少',
  ],
  limits: '限制和還沒解決的',
  limitsList: [
    '`Button` 的樣式 gzip 後約 44 KB：三種尺寸、各三種粗糙度、還分外框和實心 只用一種也會全部載入',
    '列印時瀏覽器預設不印背景 手繪線條不會出現',
    '很多元件放在同一頁的繪製成本還沒量過 請用你的頁面實測',
    'Windows 高對比模式只在 Chrome 模擬環境看過按鈕 沒有逐一測過所有元件',
  ],
  art: '圖和樣式',
  artText:
    '圖直接包在各元件的 CSS 裡 不用另外上傳圖檔\n只有用到的元件會進到你的網站\n把建置出來的 CSS、JS 開啟壓縮和長效快取就好 放不放 CDN 看你的網站',
  fonts: '字型',
  fontsText: '套件不載入任何字型 由你決定 中日韓字型通常比整套元件還大',
  fontsList: [
    '只載會用到的語言和字重',
    '用 `font-display: swap` 字型到之前先用系統字顯示',
    'Google Fonts 會把中日韓字型切成很多小塊 瀏覽器只下載頁面用到的部分',
    '自己放字型檔時 授權允許才做子集',
    '文件站的中文標題用辰宇落雁體 整個檔案約 5.4 MB（壓縮後的下載量） 所以只切出標題用到的字',
  ],
};

const en: typeof zh = {
  guides: 'Guides',
  frameworks: 'Pick your framework',
  unpublished: 'The packages are not on npm yet. These steps will work once they are',
  addPackages: 'Install the packages',
  config: 'Add one setting',
  configText:
    'This framework reads packages directly on the server, where the CSS a component imports cannot be loaded. `ssr.noExternal` bundles them with your code instead',
  addReact: 'If React is not set up yet, run',
  createLaravel: 'No project yet? Create one and pick React',
  laravelConfig:
    'Only needed with server rendering (SSR) turned on: the server cannot load the CSS a component imports, and `ssr.noExternal` fixes that',
  optimize: 'Package optimization',
  optimizeNext:
    'Next.js `optimizePackageImports` (experimental) made no difference to the build size when tried, and `transpilePackages` is for packages that ship uncompiled. Neither is needed',
  optimizeVite:
    'Vite’s `optimizeDeps` only affects the dev server, and these packages need nothing there',
  optimizeRest: 'Nothing beyond the setting above is needed',
  updated: 'Updated',
  testedWith: 'Tried with',
  reference: 'Documentation',
  docsUpdated: 'page updated',
  ssrHint:
    'If you know your framework, the steps above are enough. Astro, React Router, TanStack Start and Laravel with SSR need one more setting',
  customize: 'Change colours and fonts',
  customizeText:
    'Adjust colours, fonts and sizes in the theme editor and see it change at once, then copy the CSS into your project',
  useIt: 'Use a component',
  nextNote:
    'Components work inside a Server Component. A file that passes event handlers needs `use client`',
  astroNote: 'Interactive components need `client:load`; without it you get static HTML',
  performance: 'Performance',
  intro:
    'Every hand-drawn line is a drawing, so this is heavier than a typical component library. Here are the real sizes and what you can do',
  sizes: 'Real sizes',
  sizesText: 'Built with Vite, gzipped, not counting React itself',
  what: 'You import',
  oneButton: 'One Button',
  oneIcon: 'One icon',
  everything: 'Every component',
  drawings: 'How the drawings are handled',
  drawingsText:
    'Traced hand-drawn lines make very long vector paths, too heavy to use as they are. So the build',
  drawingsList: [
    'Redraws them on a coarser grid, from about 160 units per pixel to 6: all the originals are 2.3 MB (601 KB gzipped), the resulting paths 880 KB (167 KB gzipped)',
    'Cuts stretchable frames into three or nine pieces with fixed corners, so one drawing fits any size, and keeps in each piece only the strokes it shows',
    'Uses the drawings as CSS `mask`, so colour comes from CSS and dark mode needs no second set',
    'Gives each component its own CSS file with only its own drawings',
    'Draws lines with no SVG filters and no JavaScript redrawing each frame',
  ],
  tradeoffs: 'Tradeoffs',
  tradeoffsList: [
    'Real drawings instead of generated or filtered lines: the hand stays visible and running costs less, but the download is bigger than a usual library and each roughness needs another drawing',
    'Drawings live inside the CSS: no extra requests and no late lines, but the CSS is bigger and changing one drawing means downloading the file again',
    'One drawing is cut up and stretched: it fits any size, but at very different sizes the middle lines look pulled or squashed',
    'Coordinates are rounded to 6 units per pixel: much smaller, with less detail than the original when zoomed far in',
  ],
  limits: 'Limits and open problems',
  limitsList: [
    '`Button` styles are about 44 KB gzipped: three sizes, three levels of roughness, outlined and solid, and all of it loads even if you use one',
    'Browsers skip backgrounds when printing by default, so the hand-drawn lines do not print',
    'Painting cost with very many components on one page has not been measured, so test your own page',
    'Windows high contrast was only checked on buttons, in Chrome’s emulation, not on every component',
  ],
  art: 'Drawings and styles',
  artText:
    'The drawings are inside each component’s CSS, so there are no image files to upload, and only the components you use reach your site. Serve the built CSS and JS compressed with long caching. A CDN is up to you',
  fonts: 'Fonts',
  fontsText:
    'The packages load no fonts, so the choice is yours. Chinese, Japanese and Korean fonts are usually bigger than all the components',
  fontsList: [
    'Load only the languages and weights you use',
    'Use `font-display: swap` so text shows before the font arrives',
    'Google Fonts cuts CJK fonts into small slices and the browser downloads only what the page needs',
    'When hosting a font file yourself, subset it only if its license allows',
    'The whole file of this site’s Chinese heading font, ChenYuluoyan, is about 5.4 MB (compressed download), so it is cut down to the characters the headings use',
  ],
};

const ja: typeof zh = {
  guides: 'ガイド',
  frameworks: 'フレームワークを選ぶ',
  unpublished: 'パッケージは npm にまだ公開していません　以下は公開後の手順です',
  addPackages: 'パッケージをインストール',
  config: '設定を一行追加',
  configText:
    'このフレームワークはサーバー側でパッケージを直接読むため、コンポーネントが読み込む CSS を扱えません　`ssr.noExternal` を指定するとアプリと一緒にバンドルされます',
  addReact: 'React の設定がまだなら実行します',
  createLaravel: 'プロジェクトがまだなら作成し、React を選びます',
  laravelConfig:
    'サーバーサイドレンダリング（SSR）を有効にする場合だけ必要です　サーバーはコンポーネントの CSS を読めないため `ssr.noExternal` を指定します',
  optimize: 'パッケージ最適化の設定',
  optimizeNext:
    'Next.js の `optimizePackageImports`（実験的）は試してもビルドサイズが変わりませんでした　`transpilePackages` は未コンパイルのパッケージ用で、どちらも不要です',
  optimizeVite: 'Vite の `optimizeDeps` は開発サーバーにだけ影響し、このパッケージでは設定不要です',
  optimizeRest: '上の一行のほかに必要な設定はありません',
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
  drawings: '絵の扱い方',
  drawingsText:
    '手描きの線をトレースするとパスがとても長くなり、そのままでは重くなります　ビルド時に次の処理をしています',
  drawingsList: [
    '座標の細かさを 1 ピクセルあたり約 160 単位から 6 単位に落として描き直す：元の絵は全部で 2.3 MB（gzip 601 KB）、処理後のパスは 880 KB（gzip 167 KB）',
    '伸び縮みする枠は三分割か九分割にして角を固定し、一枚の絵をどんな大きさにも使う　各部分には見える線だけを残す',
    '絵は CSS の `mask` として使い、色は CSS で指定するので、ダークモード用の絵は要らない',
    'コンポーネントごとの CSS ファイルに、そのコンポーネントの絵だけを入れる',
    '線の描画に SVG フィルターも JavaScript の毎フレーム再描画も使わない',
  ],
  tradeoffs: 'トレードオフ',
  tradeoffsList: [
    'プログラムやフィルターで再現せず本物の手描きを使う：筆づかいが残り実行時は軽いが、ダウンロードは一般的なライブラリより大きく、ラフさごとに絵が必要',
    '絵は CSS の中に入れる：追加のリクエストがなく線が遅れて出ることもないが、CSS が大きくなり、絵を一枚直すとファイル全体を再ダウンロードする',
    '一枚の絵を分割して伸ばす：どんな大きさにも使えるが、大きさが違いすぎると中央の線が伸びたり潰れたりする',
    '座標を 1 ピクセル 6 単位に丸める：ずっと小さくなるが、大きく拡大すると元の絵より粗い',
  ],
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
    'このサイトの中国語の見出しフォント、辰宇落雁体は全体で約 5.4 MB（圧縮後）あるため、見出しに使う文字だけに絞っている',
  ],
};

const ko: typeof zh = {
  guides: '가이드',
  frameworks: '프레임워크 선택',
  unpublished: '패키지는 아직 npm에 배포하지 않았습니다. 아래는 배포 후의 절차입니다',
  addPackages: '패키지 설치',
  config: '설정 한 줄 추가',
  configText:
    '이 프레임워크는 서버에서 패키지를 직접 읽기 때문에 컴포넌트가 불러오는 CSS를 처리하지 못합니다. `ssr.noExternal`을 지정하면 앱과 함께 번들됩니다',
  addReact: 'React를 아직 설정하지 않았다면 먼저 실행하세요',
  createLaravel: '프로젝트가 아직 없다면 먼저 만들고 React를 선택하세요',
  laravelConfig:
    '서버 사이드 렌더링(SSR)을 켤 때만 필요합니다. 서버는 컴포넌트의 CSS를 읽지 못하므로 `ssr.noExternal`을 지정합니다',
  optimize: '패키지 최적화 설정',
  optimizeNext:
    'Next.js의 `optimizePackageImports`(실험적 기능)는 직접 확인해 보니 빌드 크기에 차이가 없었고, `transpilePackages`는 컴파일되지 않은 패키지용입니다. 둘 다 필요 없습니다',
  optimizeVite:
    'Vite의 `optimizeDeps`는 개발 서버에만 영향을 주며 이 패키지에는 설정이 필요 없습니다',
  optimizeRest: '위의 설정 한 줄 외에는 필요한 것이 없습니다',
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
  drawings: '그림 처리 방법',
  drawingsText:
    '손으로 그린 선을 벡터로 옮기면 경로가 매우 길어져 그대로 쓰면 무겁습니다. 빌드할 때 다음과 같이 처리합니다',
  drawingsList: [
    '좌표 단위를 픽셀당 약 160에서 6으로 줄여 다시 그립니다: 원본 전체는 2.3 MB(gzip 601 KB), 처리한 경로는 880 KB(gzip 167 KB)입니다',
    '늘어나는 테두리는 세 조각이나 아홉 조각으로 나눠 모서리를 고정하므로 그림 하나가 모든 크기에 맞고, 조각마다 보이는 획만 남깁니다',
    '그림을 CSS `mask`로 사용해 색은 CSS가 정하며, 다크 모드용 그림이 따로 필요 없습니다',
    '컴포넌트마다 CSS 파일이 있고 자기 그림만 담습니다',
    '선을 그릴 때 SVG 필터나 프레임마다 다시 그리는 JavaScript를 쓰지 않습니다',
  ],
  tradeoffs: '트레이드오프',
  tradeoffsList: [
    '코드나 필터로 흉내 내지 않고 실제 손그림을 사용합니다: 필치가 살아 있고 실행 비용은 적지만, 일반 라이브러리보다 다운로드가 크고 거칠기마다 그림이 더 필요합니다',
    '그림을 CSS 안에 넣습니다: 추가 요청이 없고 선이 늦게 나타나지 않지만, CSS가 커지고 그림 하나만 바꿔도 파일을 다시 받아야 합니다',
    '그림 하나를 잘라 늘입니다: 어떤 크기에도 맞지만, 크기 차이가 크면 가운데 선이 늘어나거나 눌려 보입니다',
    '좌표를 픽셀당 6단위로 반올림합니다: 훨씬 작아지지만 크게 확대하면 원본보다 세부가 적습니다',
  ],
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
    '이 사이트의 중국어 제목 글꼴 ChenYuluoyan은 전체 파일이 약 5.4 MB(압축 전송량)라서 제목에 쓰는 글자만 남겼습니다',
  ],
};

export const GUIDE: Record<Lang, typeof zh> = {
  'zh-Hant': zh,
  en,
  ja,
  ko,
};
