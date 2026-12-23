# 交接給妳：jiumaru-ui

## 改名了（先做這個，做完刪掉這一段）

`tegaki-ui` 改名為 **JIUMARU UI**，repo 是 `hakudevtw/jiumaru-ui`，套件是 `@jiumaru-ui/*`。以下給已經 clone 過舊版的電腦，請 Claude 照做：

1. 關掉正在跑的文件站和 Storybook。
2. 自己還沒 commit 的修改先 commit。
3. `git remote set-url origin https://github.com/hakudevtw/jiumaru-ui.git`（GitHub 會轉址，但本機的 origin 不會自己改）。
4. `git pull --rebase`。如果自己的修改裡還有 `tegaki`，一起改成 `jiumaru`。
5. 把資料夾改名：在上一層執行 `mv tegaki-ui jiumaru-ui`。
6. 在新資料夾執行 `rm -rf apps/docs/.next && pnpm install && pnpm build`。
7. Claude Code 的記憶跟著資料夾路徑走：把 `~/.claude/projects/` 裡結尾是 `tegaki-ui` 的資料夾中的 `memory/`，複製到結尾是 `jiumaru-ui` 的同名位置。然後在新資料夾開新的對話。

README 橫幅和 OG image 上的名字只換了字（Shantell Sans），圖沒動，妳想重排可以直接換掉。

## 這是什麼

我們在做一套**手繪風格的 UI 元件庫**：按鈕、輸入框、彈窗這些網站常用的零件，全部用妳畫的線條組成。工程師裝了它，做出來的網站就是妳的畫風。

它同時是我們兩個的作品集：**圖是妳的，程式是我（和 Claude）寫的**。目前還沒公開，別人看不到，圖也不開放別人使用或商用。

## 目前做到哪

- **做好了**：50 個元件、141 個 icon（各有細、一般、粗）、有中英日韓四語的文件網站、一個調主題的頁面、自動檢查。
- **等妳**：看過覺得哪裡不對、網站的視覺設計、吉祥物和名字、幾張新圖。
- **還沒做**：公開和發佈（要等我們先決定授權），以及幾個比較複雜的元件。

## 名詞

| 名詞          | 白話                                                                                 |
| ------------- | ------------------------------------------------------------------------------------ |
| 元件          | 網站上可以重複使用的零件，例如一顆按鈕                                               |
| repo          | 放全部檔案和修改紀錄的資料夾，放在 GitHub 上。妳已經受邀                             |
| clone／拉下來 | 把 repo 複製一份到妳的電腦                                                           |
| commit        | 存一個版本點，可以回頭。push 是把版本點傳回 GitHub                                   |
| 文件站        | 介紹這套元件的網站，使用者看的就是它。**妳主要看這個**                               |
| Storybook     | 給做元件的人用的工作台：一次看一個元件，可以切換各種參數和狀態。要細看某個狀態時再開 |
| token         | 共用的設定值，例如主要顏色、按鈕高度。改一個地方，全部一起變                         |
| SVG           | 向量圖格式。妳的線條就是用它放進元件的                                               |
| CI            | 每次傳到 GitHub 時，自動幫忙檢查有沒有改壞                                           |
| placeholder   | 先暫時放著、等妳設計的東西                                                           |

分給工程師做的事在[給工程師的交接](給工程師.md)。

## 建議的順序

不用一次做完。每一步看到什麼就跟 Claude 說，或直接寫在這份文件裡。

1. **打開來看看**（照下面「開始」）。
2. **我們先聊三件事**，它們會影響後面全部：授權和公開範圍、吉祥物和名字、妳想不想接案和做周邊。
3. **看 icon**：[icon-檢查清單.md](icon-檢查清單.md)。
4. **看元件**：文件站一頁一頁看。
5. **畫網站要的圖、設計網站**。
6. 有興趣再看「之後可以討論的」。

## 開始

先把 repo 拉下來。沒用過 `gh` 或終端機的話，直接請 Claude 帶妳做。

```bash
gh repo clone hakudevtw/jiumaru-ui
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

文件站在 <http://localhost:3457>（每個元件一頁，可切中／英／日／韓、深淺色）。
Storybook 另外開 `pnpm storybook`（<http://localhost:6006>）。

電腦裡是 pnpm 10 的話，把指令裡的 `pnpm` 換成 `npx -y pnpm@12.30.1`。

可以這樣跟 Claude 開場：

> 讀 HANDOVER.md，幫我把專案跑起來。我不太熟工程名詞，請用白話講。
> 我要照「建議的順序」一步一步做，看到不對的地方會告訴你，一起改。
> 不要自己畫圖或用其他圖代替，缺的圖列出來給我畫。

## 第 2 步：先聊的三件事

### 授權和公開

- [x] 名字怎麼寫：圖是 jiumaru，程式是 maomaru，先不附連結（等工程師確認）。
- [ ] [LICENSE](LICENSE) 的內容：先「只給看」，元件比較完整後再改成「免費非商用」。新草稿在 [給工程師.md](給工程師.md) 的「授權請你確認」，等工程師確認後換上。
- [ ] 公開時要附上 [Lucide 的授權聲明](https://lucide.dev/license)（ISC，其中一部分圖示來自 Feather，是 MIT）：大部分 icon 的骨架來自開源的 Lucide，再用程式照妳的筆觸畫，可以用，但要附聲明。LICENSE 草稿寫 icon 都是原創手繪，這句也要改。
- [ ] 要不要公開、公開到什麼程度。公開的 repo 或網站，圖一定抓得到，聲明只能禁止、擋不住。
- [ ] 要不要讓別人用一個指令安裝元件（像 shadcn 的 `npx shadcn add`）、發到 npm、把文件站放上網。這些都會讓圖流出去。
- [ ] 要不要放 Buy me a coffee，用誰的帳號。
- [ ] 要不要公開貼文介紹；示範圖和截圖一起做。

幾種常見做法，方便妳比較（只是整理選項；定案後的授權文字建議找懂的人看過）：

| 做法                 | 別人可以                     | 別人不可以             | 要想的事                   |
| -------------------- | ---------------------------- | ---------------------- | -------------------------- |
| 只給看（現在的草稿） | 看網站                       | 使用、轉載、商用       | 別人沒辦法用這套元件       |
| 免費非商用           | 個人或非營利專案使用，要標名 | 賺錢的用途             | 「算不算商用」有時很模糊   |
| 付費商用             | 付錢後商用                   | 沒付錢就商用、轉賣圖檔 | 要處理收款、授權紀錄       |
| 程式開源、圖保留     | 自由使用程式                 | 使用妳的圖             | 沒有圖的元件庫別人用處不大 |

不管哪一種，圖放上網就抓得到，授權只能禁止、擋不住。

### 吉祥物和名字

- [x] 為這個 UI 設計一個吉祥物（像 Bun 的包子那樣，讓人一看就記得）。可以做娃娃和周邊，favicon、hero、banner、OG image、插圖點綴都以牠為中心。
  - 建議先畫：角色正面、幾種表情和動作、縮到 16×16 還認得出來的頭像版。
  - LINE 貼圖的角色算「其他作品」，放在插畫／合作頁，和吉祥物分開。
  - 角色的權利歸妳；這個專案和周邊可以怎麼用，公開前先講好（見「授權和公開」）。
- [x] 名字定了：UI 庫叫 **JIUMARU UI**，妳畫的吉祥物叫 **jiumaru**（未來另一隻角色的名字是 maomaru）。套件名、repo 和網站都改好了，本機要做的事看最上面「改名了」。

### 接案和周邊

- [ ] 「插畫／合作」頁：讓喜歡妳的圖和 icon 的人能找到妳，連 LINE 貼圖一起推廣。以下是建議，做不做、做到哪都由妳決定。
  - 想不想接案、做周邊？接哪些（插畫委託、icon 客製、周邊）？
  - 頁面放：自我介紹、幾張作品、LINE 貼圖連結、可接的項目、聯絡方式。用什麼名字、哪個聯絡方式、放哪些作品？
  - 入口：header 或頁尾；Icon 頁底部加一句「喜歡這些圖？找她合作」；Avatar 範例旁放貼圖連結。
  - 先只放 email 或社群連結。合作表單要接寄信服務、擋垃圾訊息、處理別人的個資，等有人詢問再加。
  - 授權一起寫清楚：圖不可自行取用或商用，要用請找妳。
  - 如果想認真經營，之後可以做自己的作品頁，這個站只放連結過去。
- [ ] 推廣和周邊募資：要不要做、做到哪，由妳決定。
  - GitHub 上共同擁有：開一個免費的 organization、兩個人都當 owner，把 repo 移過去；各自可以 pin 在個人首頁。
  - 「給個星星」和分享：repo 要公開別人才能按星星，先談好授權（見「授權和公開」）。分享到社群可以用「插畫／合作」頁和 OG image。
  - 先測水溫：「想要周邊，上市通知我」的 email 登記，用現成表單服務，只收 email 並說明用途。
  - 人數夠了再考慮嘖嘖或 Kickstarter。想做哪些周邊？

## 第 3 步：看 icon

- [x] 逐一確認現有的 icon：[icon-檢查清單.md](icon-檢查清單.md)。裡面有一部分是 Claude 照妳的風格生的；想要有特色就稍微古怪一點。看完把問題和想法列成待辦，再往下做。
- [ ] 粗細：細、一般、粗三種要不要都留？要調整線的粗細，還是限制某些大小只能用某一種？
- [x] GitHub 連結用的圖示：用開源的 Simple Icons（CC0），只用來連到 GitHub，不算在 icon 庫裡。
- [x] 補常用 icon：12/23 補了 32 個（下面這些，加上 lightbulb、book-open、cake），造型有想法的之後可以自己重畫：
  - 編輯工具列：bold、italic、underline、align-left、align-center、align-right、list-ordered、palette
  - 開發和裝置：code、terminal、monitor、smartphone
  - 狀態的另一半：bell-off、mic-off、lock-open、user-minus、thumbs-down
  - 檔案和資料：file-plus、folder-open、arrow-down-wide-narrow（排序）、chart-column（長條圖）、chart-line
  - 生活和購物：wallet、package、truck、coffee、map
  - 媒體：square（停止）、repeat
- [ ] Icon 頁要不要有「考慮中」區塊讓大家投票？公開後可以一個 icon 開一個 GitHub issue、用 👍 當票數，不用自己做後台。票數只當參考，畫不畫由妳決定。

## 第 4 步：看元件

**12/23 已經全部看過一遍**（到 `8a837aa` 為止），不用再從頭看。之後只看這兩種：

- 新加的元件
- 看過之後外觀或動作有改到的元件：改的人把名字記在下面「要再看的」

看過的 50 個：Button、Field / Form、Input、Textarea、Select、Combobox、Checkbox、Radio、Switch、Slider、Toggle、Card、Sticky Note、Tape、Badge、Avatar、Separator、Skeleton、Progress、Table、Tabs、Accordion、Breadcrumb、Pagination、Dialog、Alert Dialog、Sheet、Drawer、Popover、Hover Card、Tooltip、Dropdown Menu、Context Menu、Toast、Checkbox Group、Number Field、OTP Field、Autocomplete、Button Group、Input Group、Alert、Collapsible、Meter、Spinner、Kbd、Empty、Navigation Menu、Menubar、Toolbar、Scroll Area

看過的 icon：141 個（細、一般、粗）。

要再看的：

- Card、Sticky Note、Dialog、Alert Dialog、Sheet、Drawer、Popover、Toast：標題換了字型和大小
- Sheet：新增固定的頁首和頁尾（Sheet 頁面最後一個範例，手機選單也在用）
- Card、Drawer、Table：新增頁首／頁尾等分區（各頁最後一個範例）

在文件站照左邊選單一頁一頁看，深色和手機寬度也看一下。下面這些是沒有問過妳、先決定的做法，請特別看：

- [x] **Combobox**（可搜尋的下拉）：保留箭頭；單純搜尋的輸入框可以不放箭頭（`showTrigger={false}`）。
- [x] **Drawer**：改成滿版、四個方向都可以；從下面出來時有淺灰色的橫桿。
- [x] **表單錯誤**：框線和訊息變紅色，標籤維持原色。
- [x] **focus 框**：輸入框和按鈕的收緊了，維持現在的大小。
- [x] **按鈕文字**：為了看起來置中，上下左右留白不是對稱的。維持現在這樣。
- [x] **Select 打開時**：箭頭是整個轉 180°，陰影換成妳畫的朝上版。本體轉過去和朝上版幾乎一樣，維持現在的做法。
- [x] **尺寸**：按鈕高度、字級、卡片內距、表單間距可以用 CSS 變數改（`packages/core/src/tokens.css`）。改太多線條會變形；主題頁的控制項高度維持 38～48px。
- [x] **字型**：標題和內文分開。標題：中文辰宇落雁體、日文 ふい字、韓文 Gamja Flower、英文 Shantell Sans。內文：中文 LXGW WenKai Mono TC、日文 Klee One、韓文 Gowun Dodum、英文 Shantell Sans。字距中文 0.05em、日文 0.02em。文件站的 demo（按鈕、選單、卡片和對話框標題）全部跟內文同一款字，只有頁面標題用標題字；這條只寫在文件站的 `globals.css`，套件裡 Card、Dialog 這類標題的預設還是標題字。
- [ ] **ふい字授權**（公開前）：作者官網連不上，整理站說可商用、禁止改作和販售字型檔，要找到原始條款確認。兩款標題字目前從 jsDelivr 整檔載入（辰宇 9.5 MB、ふい字 3 MB），之後要瘦身。
- 文件站的中文標題字型已切成只含標題用字（`apps/docs/app/fonts/`）。標題多了新字會自動回 CDN 載整套；想更新子集，建置後跑 `apps/docs/scripts/subset-title-font.py`。ふい字沒有切，授權禁止改作。
- [x] **Number Field**：focus 框只包數字，− 和 + 是旁邊獨立的按鈕。
- [x] **文件站的中文內文**：用非等寬的 LXGW WenKai TC（元件仍是 Mono）。
- [x] **日文、英文的文案**：網站上的翻譯順不順（`apps/docs/lib/`）。
- [x] **示範元件的中日韓文字**（每個元件頁最上面那一個）：用詞自不自然。
- [x] **韓文**：字距不加。韓文文案是 Claude 翻的、沒有人校過，公開前請懂韓文的人看一次。

看的時候也想一下：

- [x] 哪些元件看起來不像妳的風格，或是不需要。
- [x] 預設的主題：黑白、粗糙度 3，focus 用 `#6892ee`。
- [x] 主題頁開放使用者自己調：六個顏色（含螢光筆）、各語言的字型、字距、粗糙度、控制項高度。不另外提供配好的配色。
- [ ] 主題頁的調色盤改用 OKLCH，由工程師處理（見[給工程師的交接](給工程師.md)）。
- [x] 每個元件頁的「什麼時候用、什麼時候不用」是 Claude 先寫的，看看對不對（`apps/docs/lib/guidance.ts`）。

## 第 5 步：網站

### 要設計的地方

- [ ] 文件站的畫面：架構已經照[研究](文件站研究.md)改好（首頁、開始使用、元件、icon 分開），外觀還只是骨架。
- [x] 首頁的設計理念（標題叫「碎碎念」）：一段文字，在 `apps/docs/lib/i18n.ts` 的 `principlesText`
- [ ] 網站上用妳的插圖點綴（例如一隻兔子在旁邊展示元件），順便讓人認識妳的畫。要畫什麼角色、幾種動作？建議的位置：
  - 首頁 hero：角色拿著或指著一個元件。
  - 元件展示框的邊角：探頭、坐在框上。
  - 空狀態和 404：icon 搜尋找不到、頁面不存在。
  - 頁尾：角色旁邊放「插畫／合作」的入口。
  - 放少一點，不能蓋住內容和程式碼；手機版可以少放。每張給透明背景的單獨圖檔。

程式碼裡暫用的東西，畫面上看不出來；搜尋 `data-placeholder` 就找得到。換完一塊就把那個屬性刪掉。

| `data-placeholder` | 現在是什麼                                                                    | 換的位置                                                          |
| ------------------ | ----------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `callout`          | 元件頁的「適合／不適合」提示框：一般 Card 框加勾、叉 icon，文字是 Claude 寫的 | `apps/docs/components/callout.tsx`、`apps/docs/lib/guidance.ts`   |
| `sidebar`          | 純文字清單，間距由 Claude 暫定；分組、字級、選中狀態                          | `apps/docs/components/sidebar.tsx`、`globals.css` 的 `.sidebar`   |
| `mobile-menu`      | 手機版漢堡選單：左側 Sheet，裡面是搜尋和清單                                  | `apps/docs/components/site-menu.tsx`                              |
| `theme-panel`      | 「主題」頁：左邊控制、右邊預覽和三個設定步驟，版面和外觀未設計                | `apps/docs/components/theme-panel.tsx`、`globals.css` 的 `.theme` |

GitHub 橫幅在 `.github/banner.png`（深淺色都用白底這張）。OG image 已放（`apps/docs/app/[lang]/opengraph-image.png`），公開時要在 `layout.tsx` 設 `metadataBase` 成正式網址，預覽圖才會出現。首頁 hero、favicon、左上角已放上吉祥物（`apps/docs/public/mascot.svg`、`mascot-head.svg`）。

### 網站用圖

尺寸是起點，版面需要時可以改。深淺色兩種模式都會用到：單色線稿、透明背景的圖可以由程式換色；有上色的圖要在白底和黑底都看得清楚。能給原始檔（SVG 或分層檔）最好。

| 圖       | 是什麼、出現在哪                                        | 建議規格                                                               |
| -------- | ------------------------------------------------------- | ---------------------------------------------------------------------- |
| favicon  | 瀏覽器分頁、書籤上的小圖示                              | 正方形 SVG，另附 512×512 PNG。縮到 16×16 還要認得出來，所以圖要很簡單  |
| 手機圖示 | 手機「加到主畫面」時的圖示（和 favicon 同一個圖案就好） | 180×180 PNG，不透明背景，四周留白                                      |
| hero     | 首頁打開第一眼看到的主視覺，旁邊或下面是標題和按鈕      | 約 2400×1200、透明背景，元素分層，手機版才能重新排                     |
| banner   | 橫幅：GitHub README 最上面、「插畫／合作」頁的頁首      | 約 1600×400                                                            |
| OG image | 把網址貼到 LINE、Facebook、Slack 時跳出的預覽圖         | 1200×630 PNG，重點放中間（有些平台會裁邊）。字少一點，因為四種語言共用 |

## 之後可以討論的

### 可以補的圖（不畫也能用）

- [ ] 彈出框指向按鈕的小箭頭（目前沒有）。
- [ ] 便利貼粗糙度 3 的外框（目前和 2 一樣）。
- [ ] 雙頭滑桿中間標示「已選範圍」的線（目前沒有）。
- [x] Drawer 頂端的拖曳小橫條：用分隔線加粗做的。
- [ ] 紙紋：一張靜態的紙張紋理（規格書原本列的，還沒畫）。
- [x] header 的 GitHub 連結：用開源圖示。公開前 repo 是私有的，沒被邀請的人點了會看到 404。
- [x] Avatar 範例的頭像圖：用吉祥物的頭（`apps/docs/public/mascot-avatar.svg`）。
- [ ] 印章（Stamp）、迴紋針（PaperClip）：還是候選，想做的話要畫。
- [ ] Stepper（步驟條）：想做的話，數字圓圈（未完成、目前、已完成）和連接線要畫。
- [x] 捲軸（Scroll Area）的滑塊：用 Drawer 橫桿那條加粗的線，一直顯示。
- [ ] 鍵盤按鍵（Kbd）：目前借用小按鈕的圖，想要專屬的可以畫。
- [ ] 勾勾、紅筆這類記號的「畫出來」動畫：想要的話，每一筆要分一個圖層、照下筆順序命名（1、2、3），用 Procreate「分享圖層 → PNG」交檔。

### 功能

- [ ] 做一份給 AI 用的 skill（使用說明），讓 Claude 能用這套元件做出網頁（例如 Claude artifact）。需要妳寫「設計上怎麼用才好看」：什麼時候貼膠帶、一個畫面放幾個裝飾、哪些組合不要出現。用法的部分工程端處理。要先談授權：做出來的網頁裡會帶著妳的圖。
- [ ] 讓線條「活著」：滑過或等待時，線條在幾個版本間輕輕抖動，像手繪動畫。現有的圖也許就能試，做出來看效果；系統關閉動態效果時要停掉。想要更好看可能要妳多畫幾格。
- [ ] 自己的 Markdown 顯示元件（讓文章、說明文件直接套上手繪樣式）：做得到，之後再說。要看的是長篇內文裡手繪線條會不會太吵。
- [ ] 覺得哪個動作卡、太多或太少：叫 Claude 跑 `/animation-audit`（專案自己的動畫檢查，只出報告）。跟畫風有關的取捨會列成問題給妳決定。
- [ ] 分享繪製過程：Procreate 的縮時影片放首頁或社群，「這顆按鈕是這樣畫出來的」。
- [ ] 貼紙板（404 或首頁）：訪客拖妳的貼紙拼貼、截圖分享，也能看出哪個角色受歡迎。等吉祥物畫好再做。
- [ ] 膠帶／貼紙：很適合加在各種 UI 上，但畫面縮放或 RWD 時，位置、數量、大小要怎麼變？要不要讓使用者選有或沒有？
- [ ] 接下來要不要做這些（還沒做）。挑想要的、排順序。（不需要新圖的那批已經做好，可以看看有沒有不像妳風格的。）
  - 表單：Calendar、Date Picker（要加日期套件）
  - 顯示：Data Table、Carousel、Chart（要加套件）
  - 導覽和版面：Stepper（步驟條，要新圖）、Sidebar、Command、Resizable
- [ ] 公開後：GitHub 連結旁顯示星星數（要 repo 公開，才能向 GitHub 讀數字）。

## 改圖要改哪裡

| 要改什麼           | 位置                                                  |
| ------------------ | ----------------------------------------------------- |
| 元件的圖           | `packages/core/assets/*.svg`                          |
| 哪張圖用在哪個元件 | `packages/core/scripts/build-css.mjs`                 |
| 位置、間距、顏色   | `packages/core/src/*.css`                             |
| Icon               | `packages/icons/assets/<名字>.svg`、`-thin`、`-thick` |
| 示範元件上的文字   | `apps/docs/lib/demo-words.json`                       |

新圖請用和原本一樣的方式匯出（描圖出來的 SVG）：

- 元件圖：每 16 個 viewBox 單位等於畫面上 1px。
- Icon：`viewBox="0 0 384 384"`，三種粗細各一張。

格式不一樣的話 `pnpm build` 可能報錯、或圖的大小跑掉，交給 Claude 調整就好。改完圖要重新 `pnpm build`。

## 收尾前

- [ ] 用實機手機測一次（漢堡選單、下拉選單、Drawer、Slider 拖曳、主題頁）。等畫面改得差不多再測。

## 給 Claude 的規則

- 不要請她重看已經看過的元件和 icon（清單在「第 4 步」）。改到看過的元件時，把名字加進「要再看的」，只請她看那幾個。
- 不要自己畫圖、生圖或拿別的圖庫代替她的圖；缺圖就列出來。
- 不要發布到 npm、不要部署、不要把 repo 改成公開。
- 修改保持小範圍，沿用現有寫法。只有使用者要求時才 commit。
- 改完跑 `pnpm build`、`pnpm check`、`pnpm test`（測試在第一次載入新的 Base UI 元件時可能失敗，再跑一次）。
- `apps/docs` 用的 Next.js 版本較新，先看 `apps/docs/AGENTS.md`。
- 文件站顯示的程式碼就是 `apps/docs/examples/` 裡實際執行的檔案。`basic.<語言>.tsx` 是產生的，不要手改：改 `basic.tsx` 或 `apps/docs/lib/demo-words.json` 後跑 `node apps/docs/scripts/localize-examples.mjs`，再跑 `pnpm check`。
- 使用者不是工程背景：用白話說明，要執行的指令一步一步帶。

## 還沒做、還沒驗證的

- 只在電腦上模擬過手機寬度，沒有用真的手機點過。
- 參數測試沒有涵蓋：彈出框的碰撞避讓相關參數、開關延遲、loopFocus、toast 的 expand／limit 等。
- AI 支援只有 `/llms.txt`；Storybook MCP 還沒做。
- 一個指令安裝、打包發佈、上線部署、sitemap 都還沒做，等「公開」的事決定。
- **建立 Figma design system**（要做就做完整）：是 roadmap 的一個步驟，還沒開始。需要先授權 Figma 連接器。

其他之後的點子在 [之後的想法.md](之後的想法.md)。
