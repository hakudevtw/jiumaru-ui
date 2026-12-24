# 文件站 SEO 檢查（2026-12-25）

目標：讓 React 開發者搜尋得到。只看原始碼，沒有開線上站（還鎖著），沒有跑建置。
下面的路徑除非另外註明，都在 `apps/docs/` 底下。

**整體：底子是好的。** 四種語言各有網址，每頁有指向自己的 canonical，HTML 和 sitemap 的 hreflang 都有列四種語言（含自己），robots.txt 全部放行。問題主要在「搜尋結果上寫什麼」：很多頁沒寫出 React、元件名稱或框架名稱。

## 最該處理的 5 件事（都是現在可以做）

### 1. 首頁標題只有「JIUMARU UI」（影響：高）

- 證據：`app/[lang]/page.tsx:18` 標題寫死 `'JIUMARU UI'`。這是還沒人認識的名字，沒有人會搜。
- 頁面上看得到的字也沒有 React：H1 是名字（`app/[lang]/page.tsx:40`），標語是「UI, drawn by hand」（`lib/i18n.ts:133`），`lib/i18n.ts` 裡提到 React 的只有 `seo*` 那幾個搜尋用的欄位。
- 改法：四種語言各寫一個標題，品牌要自己寫在字串裡（這頁不會套 `%s · JIUMARU UI`）。例如英文 `Hand-drawn React UI Components & Icons | JIUMARU UI`、中文 `手繪風格 React UI 元件庫與 icon｜JIUMARU UI`。不要直接用 `seoComponents`，會和元件總覽頁的標題重複。標語或下方文字加一次「React」；H1 是吉祥物畫面的一部分，可以不動。

### 2. 元件頁的摘要太短，大多沒寫元件名稱（影響：高）

- 證據：`app/[lang]/(docs)/components/[slug]/page.tsx:34-39` 直接拿頁面上的短說明當 description。`lib/components.ts` 的 57 個英文說明平均約 32 字元，0 個有 React，大多數也沒出現元件名稱。例如 Button 是「Six looks, three sizes, and a loading state」。
- 改法：只改 `generateMetadata`，組成像 `Button – hand-drawn React component. Six looks, three sizes, and a loading state. Examples and props.`（各語言一個樣板）。頁面上的字不用動。一次改到 57 × 4 = 228 頁。

### 3. 框架安裝頁的摘要和首頁一模一樣（影響：高）

- 證據：`app/[lang]/(docs)/installation/[framework]/page.tsx:31` 用 `t.seoHome`。6 個框架 × 4 語言 = 24 頁，摘要都和首頁相同。H1 只有框架名（同檔第 51 行，例如「Next.js」）。
- 改法：每個框架一句自己的摘要，例如 `Install hand-drawn React components in a Next.js project: packages, config and a first Button.` 標題和 H1 寫成「在 Next.js 安裝」這種完整說法，標題帶上 React。

### 4. `llms.txt` 有一個不存在的連結（影響：中，一行就好）

- 證據：`app/llms.txt/route.ts:22` 列了 `getting-started`。`app/[lang]/(docs)/getting-started/` 是空資料夾，沒有頁面，`public/_redirects` 也沒有轉址，所以 `/en/getting-started` 會是 404。
- 改法：刪掉那一行（下一行已經是 Installation）。

### 5. 網域根目錄 `/` 是空白轉址頁（影響：中）

- 證據：`public/index.html` 只有標題和 JavaScript 轉址（第 6-21 行；沒有 JavaScript 時第 22 行會轉到 `/en`，預覽程式多半也不會跟），沒有摘要、沒有分享資訊、沒有任何連結。別人貼網址時通常貼的就是這個，而聊天軟體、社群的預覽程式多半不執行 JavaScript。
- 改法：加 `<meta name="description">`、`og:title`、`og:description`，以及四個語言首頁的一般連結。`og:image` 要完整網址，這個檔案讀不到 `SITE_URL`，等網域定了再加。

## 其他現在可以做的

- **x-default（低）**：確認沒有。`lib/seo.ts:15` 和 `app/sitemap.ts:24` 只列四種語言。這是建議項目，缺了不會讓其他 hreflang 失效。兩個地方都加 `x-default` 指到 `/en` 的同一頁（和 `public/index.html:19` 的預設一致），兩邊的值要相同。
- **主題、更新紀錄頁標題太泛（低）**：例如「Theme editor · JIUMARU UI」，可加上 React 或「CSS variables」。
- **icon 頁摘要（低）**：`app/[lang]/icons/page.tsx:11` 用 `. ` 接兩句，中文和日文會出現英文句點，句子也短。
- **套件沒寫原始碼位置（低）**：`packages/*/package.json` 沒有 `repository`，發 npm 前補上。
- **結構化資料（低）**：原始碼裡沒有 JSON-LD。對元件庫幫助有限，不急。

## 公開後才能做（含公開當天）

1. **網址要對（沒做到的話影響最大）**：`lib/site.ts:2-6` 沒有 `SITE_URL` 時會用 `http://localhost:3457`，canonical、hreflang、sitemap、robots.txt、分享圖都跟著錯。`docs/打包與安裝.md` 已寫要在 Cloudflare 設，但我看不到後台有沒有設。先決定要不要買網域，設好 `SITE_URL` 重新部署，打開 `/sitemap.xml` 確認不是 localhost。
2. 拿掉 Access 後，到 Google Search Console 送 sitemap（已在待辦裡）。順便加 Bing Webmaster Tools。
3. **外部連結是新函式庫最缺的**：發 npm 時在三個 `package.json` 加 `homepage` 指到文件站；GitHub repo 的網站欄位和 README 放連結。
4. 發布後更新「還沒有發布」的文字（`lib/i18n.ts:57, 140, 223, 311`、`app/llms.txt/route.ts:12`）。
5. **速度**：沒有重量。沿用 `給工程師.md:27` 的紀錄：12/25 線上手機版首頁 Lighthouse 82、LCP 3.1 秒（超過 2.5 秒的標準），原因和做法已寫在那裡。
6. 有搜尋數據後再決定：哪些元件頁值得寫更多內容、要不要讓單一 icon 有自己的網址（現在 141 個 icon 只有一頁）。
7. 韓文是機器翻譯、還沒校對（頁面上有註明），校對已在待辦裡。

## 這次沒檢查到的

- 線上的狀態碼、轉址、HTTPS、404 頁、快取標頭。
- Cloudflare 上實際的 `SITE_URL`。
- Core Web Vitals 的真實使用者數據、手機版面。
- 搜尋量、關鍵字熱度、競爭對手：上面建議的標題是依常見說法寫的，沒有數據佐證。
- 日文、韓文的翻譯品質。
- GitHub repo 是不是公開的。網站頁首每頁都連過去（`lib/repo.ts`），建議加的 `repository` 也會指到那裡；如果還是私有，公開網站前要改成公開，不然訪客會看到 404。
- `apps/docs/out` 不存在。只拿 `apps/docs/.next`（12/24 的本機建置，比最近的 SEO commit 舊）對照過標題和 hreflang 的輸出格式。
