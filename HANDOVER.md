# 交接：請妳看畫面、一起改

這是我們的手繪 UI 元件庫 tegaki-ui（還沒公開）。程式的部分做到一個段落了，剩下的要妳看過、決定、或補圖。
妳可以直接叫自己的 Claude 讀這份文件，一邊看畫面一邊改。

## 開始

先把 repo 拉下來。這是私人 repo，要先接受 GitHub 寄給妳的協作邀請。沒用過 `gh` 的話，請 Claude 帶妳登入。

```bash
gh repo clone hakudevtw/tegaki-ui
```

需要：Node 22.18 以上（或 24.11 以上）、Google Chrome、pnpm 12。

```bash
pnpm install
```

```bash
pnpm build
```

```bash
pnpm docs:dev
```

文件站在 <http://localhost:3457>（每個元件一頁，可切中／英／日、深淺色）。
想調粗糙度、大小這些參數，另外開 `pnpm storybook`（<http://localhost:6006>）。

電腦裡是 pnpm 10 的話，把指令裡的 `pnpm` 換成 `npx -y pnpm@12.30.1`。

可以這樣跟 Claude 開場：

> 讀 HANDOVER.md，幫我把專案跑起來。我要一個一個看元件，看到不對的地方會告訴你，一起改。
> 不要自己畫圖或用其他圖代替，缺的圖列出來給我畫。

## 要妳確認的

### 1. 每個元件看一次

在文件站照左邊選單一頁一頁看，深色和手機寬度也看一下。下面這些是沒有問過妳、先決定的做法，請特別看：

- [ ] **Combobox**（可搜尋的下拉）：直接用輸入框的底線、下拉的箭頭、選單的框和勾勾拼起來。
- [ ] **Drawer**（從下面拉出來）：用對話框的框和四顆螺絲，**沒有**可拖曳的小橫條。
- [ ] **表單錯誤**：標籤、框線和訊息變紅色。
- [ ] **focus 框**：輸入框和按鈕的收緊了，比一開始小。
- [ ] **按鈕文字**：為了看起來置中，上下左右留白不是對稱的。
- [ ] **Select 打開時**：箭頭是整個轉 180°，妳畫的朝上版只用了陰影，本體沒用到。要改用朝上版嗎？
- [ ] **尺寸**：按鈕高度、字級、卡片內距、表單間距可以用 CSS 變數改（`packages/core/src/tokens.css`）。改太多線條會變形，可接受的範圍是多少？
- [ ] **字型**：中文 LXGW WenKai Mono TC、日文 Klee One、英文 Shantell Sans；字距中文 0.05em、日文 0.02em。日、英文這樣選可以嗎？
- [ ] **文件站的中文內文**改用非等寬的 LXGW WenKai TC 了（元件仍是 Mono），這樣可以嗎？
- [ ] **日文、英文的文案**：網站上的翻譯順不順（`apps/docs/lib/`）。

### 2. 可以補的圖（不畫也能用）

- [ ] 彈出框指向按鈕的小箭頭（目前沒有）。
- [ ] 便利貼粗糙度 3 的外框（目前和 2 一樣）。
- [ ] 雙頭滑桿中間標示「已選範圍」的線（目前沒有）。
- [ ] Drawer 頂端的拖曳小橫條（如果想要）。
- [ ] 紙紋：一張靜態的紙張紋理（規格書原本列的，還沒畫）。
- [ ] 網站用圖：favicon、hero、banner、OG image（見下面「網站用圖」）。
- [ ] Avatar 範例的頭像圖（想順便宣傳妳的 LINE 貼圖，可以直接用貼圖的角色）。
- [ ] 印章（Stamp）、迴紋針（PaperClip）：還是候選，想做的話要畫。
- [ ] Stepper（步驟條）：想做的話，數字圓圈（未完成、目前、已完成）和連接線要畫。
- [ ] 勾勾、紅筆這類記號的「畫出來」動畫：想要的話，每一筆要分一個圖層、照下筆順序命名（1、2、3），用 Procreate「分享圖層 → PNG」交檔。

### 網站用圖

尺寸是起點，版面需要時可以改。深淺色兩種模式都會用到：單色線稿、透明背景的圖可以由程式換色；有上色的圖要在白底和黑底都看得清楚。能給原始檔（SVG 或分層檔）最好。

| 圖       | 是什麼、出現在哪                                        | 建議規格                                                               |
| -------- | ------------------------------------------------------- | ---------------------------------------------------------------------- |
| favicon  | 瀏覽器分頁、書籤上的小圖示                              | 正方形 SVG，另附 512×512 PNG。縮到 16×16 還要認得出來，所以圖要很簡單  |
| 手機圖示 | 手機「加到主畫面」時的圖示（和 favicon 同一個圖案就好） | 180×180 PNG，不透明背景，四周留白                                      |
| hero     | 首頁打開第一眼看到的主視覺，旁邊或下面是標題和按鈕      | 約 2400×1200、透明背景，元素分層，手機版才能重新排                     |
| banner   | 橫幅：GitHub README 最上面、「插畫／合作」頁的頁首      | 約 1600×400                                                            |
| OG image | 把網址貼到 LINE、Facebook、Slack 時跳出的預覽圖         | 1200×630 PNG，重點放中間（有些平台會裁邊）。字少一點，因為三種語言共用 |

### 3. 想一起討論的

- [ ] 膠帶／貼紙：很適合加在各種 UI 上，但畫面縮放或 RWD 時，位置、數量、大小要怎麼變？要不要讓使用者選有或沒有？
- [ ] 哪些元件看起來不像妳的風格，或是不需要。
- [ ] 接下來要不要做這些（還沒做）。挑想要的、排順序；有些可能需要新的圖。（Radio Group、Toggle Group、Label、Field 已經有了。）
  - 表單：Checkbox Group、Number Field、OTP 驗證碼、Autocomplete、Input Group、Button Group、Calendar、Date Picker
  - 顯示：Alert、Collapsible、Meter、Spinner、Kbd、Empty（空狀態）、Data Table、Carousel、Chart、Aspect Ratio
  - 導覽和版面：Stepper（步驟條）、Navigation Menu、Menubar、Toolbar、Sidebar、Command、Scroll Area、Resizable
- [ ] 預設的主題：顏色和粗糙度要用哪一組。
- [ ] 文件站的畫面：架構已經照[研究](文件站研究.md)改好（首頁、開始使用、元件、icon 分開），外觀還只是骨架。
- [ ] 「插畫／合作」頁：讓喜歡妳的圖和 icon 的人能找到妳，連 LINE 貼圖一起推廣。以下是建議，做不做、做到哪都由妳決定。
  - 想不想接案、做周邊？接哪些（插畫委託、icon 客製、周邊）？
  - 頁面放：自我介紹、幾張作品、LINE 貼圖連結、可接的項目、聯絡方式。用什麼名字、哪個聯絡方式、放哪些作品？
  - 入口：header 或頁尾；Icon 頁底部加一句「喜歡這些圖？找她合作」；Avatar 範例旁放貼圖連結。
  - 先只放 email 或社群連結。合作表單要接寄信服務、擋垃圾訊息、處理別人的個資，等有人詢問再加。
  - 授權一起寫清楚：圖不可自行取用或商用，要用請找妳。
  - 如果想認真經營，之後可以做自己的作品頁，這個站只放連結過去。
- [ ] 首頁的設計理念：現在寫著「還在寫」。要我們自己講：為什麼是手繪、想給人什麼感覺、什麼時候不適合用。
- [ ] 每個元件頁的「什麼時候用、什麼時候不用」是 Claude 先寫的，看看對不對（`apps/docs/lib/guidance.ts`）。

### 4. 公開之前一定要決定

- [ ] 名字怎麼寫（本名或筆名、要不要附連結）。
- [ ] [LICENSE](LICENSE) 的內容：目前是「保留所有權利、不可使用、不可商用」的草稿。
- [ ] 要不要公開、公開到什麼程度。公開的 repo 或網站，圖一定抓得到，聲明只能禁止、擋不住。
- [ ] 要不要放 Buy me a coffee，用誰的帳號。
- [ ] 要不要讓別人用一個指令安裝元件（像 shadcn 的 `npx shadcn add`）、發到 npm、把文件站放上網。這些都會讓圖流出去。
- [ ] 正式名稱要不要沿用 tegaki-ui。
- [ ] 要不要公開貼文介紹；示範圖和截圖一起做。

## 網站上暫用、等妳設計的地方

畫面上看不出來；程式碼裡搜尋 `data-placeholder` 就找得到。換完一塊就把那個屬性刪掉。

| `data-placeholder`  | 現在是什麼                                                                    | 換的位置                                                            |
| ------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `callout`           | 元件頁的「適合／不適合」提示框：一般 Card 框加勾、叉 icon，文字是 Claude 寫的 | `apps/docs/components/callout.tsx`、`apps/docs/lib/guidance.ts`     |
| `sidebar`           | 純文字清單，間距由 Claude 暫定；分組、字級、選中狀態                          | `apps/docs/components/sidebar.tsx`、`globals.css` 的 `.sidebar`     |
| `mobile-menu`       | 手機版漢堡選單：左側 Sheet，裡面是搜尋和清單                                  | `apps/docs/components/site-menu.tsx`                                |
| `theme-toggle`      | 深色／淺色是一個文字按鈕、直接切換。想做切換動畫                              | `apps/docs/components/site-header.tsx`                              |
| `theme-panel`       | 「開始使用」頁的調色面板：瀏覽器內建的顏色選擇器                              | `apps/docs/components/theme-panel.tsx`                              |
| `design-principles` | 首頁的設計理念，只有「還在寫」                                                | `apps/docs/app/[lang]/page.tsx`                                     |
| `avatar-photo`      | Avatar 頁最上面的範例，只顯示名字首字；要換成妳的頭像圖並附 LINE 貼圖連結     | `apps/docs/components/playground.tsx`、`apps/docs/examples/avatar/` |

另外 favicon、hero、banner、OG image 都還沒有。

## 改圖要改哪裡

| 要改什麼           | 位置                                                  |
| ------------------ | ----------------------------------------------------- |
| 元件的圖           | `packages/core/assets/*.svg`                          |
| 哪張圖用在哪個元件 | `packages/core/scripts/build-css.mjs`                 |
| 位置、間距、顏色   | `packages/core/src/*.css`                             |
| Icon               | `packages/icons/assets/<名字>.svg`、`-thin`、`-thick` |

新圖請用和原本一樣的方式匯出（描圖出來的 SVG）：

- 元件圖：每 16 個 viewBox 單位等於畫面上 1px。
- Icon：`viewBox="0 0 384 384"`，三種粗細各一張。

格式不一樣的話 `pnpm build` 可能報錯、或圖的大小跑掉，交給 Claude 調整就好。改完圖要重新 `pnpm build`。

## 給 Claude 的規則

- 不要自己畫圖、生圖或拿別的圖庫代替她的圖；缺圖就列出來。
- 不要發布到 npm、不要部署、不要把 repo 改成公開。
- 修改保持小範圍，沿用現有寫法。只有使用者要求時才 commit。
- 改完跑 `pnpm build`、`pnpm check`、`pnpm test`（測試在第一次載入新的 Base UI 元件時可能失敗，再跑一次）。
- `apps/docs` 用的 Next.js 版本較新，先看 `apps/docs/AGENTS.md`。
- 文件站顯示的程式碼就是 `apps/docs/examples/` 裡實際執行的檔案。

## 還沒做、還沒驗證的

- 只在電腦上模擬過手機寬度，沒有用真的手機點過。
- 參數測試沒有涵蓋：彈出框的碰撞避讓相關參數、開關延遲、loopFocus、toast 的 expand／limit 等。
- AI 支援只有 `/llms.txt`；Storybook MCP、完整的 props 說明還沒做。
- 一個指令安裝、打包發佈、上線部署都還沒做，等上面「公開之前」的事決定。
- 主題面板只能調顏色和複製 CSS，沒有粗糙度、字型、線條粗細的控制。
- **建立 Figma design system**（要做就做完整）：是 roadmap 的一個步驟，還沒開始。需要先授權 Figma 連接器。

其他之後的點子在 [之後的想法.md](之後的想法.md)。
