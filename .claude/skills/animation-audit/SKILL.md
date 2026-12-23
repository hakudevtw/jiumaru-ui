---
name: animation-audit
description: 檢查 jiumaru-ui 的動畫與互動手感。用在：審查元件動畫、新增或修改動畫之後、有人覺得某個動作卡、慢、跳、太多或太少。
---

# Animation audit

範圍：`packages/core/src/*.css` 和 `packages/react/src/`，文件站只看使用者指定的部分。
只檢查、出報告；使用者說要改才改。報告用繁體中文、白話。

## 兩種動畫，兩種標準

- **介面回饋**（開關、彈出框、展開、toast）：要快、要跟手，照下面的規則判。
- **手感**（用她的線條做的：hover 三筆閃線 `spark.css`、focus 框掃出來 `focus.css`、進度和載入）：這是這套元件的特色。
  下面的規則和它衝突時，寫成「要她決定」的問題，附上兩邊理由。
  需要多畫幾格的想法，列為請她畫的項目。

## 步驟

1. **列清單**：搜尋 `transition`、`animation`、`@keyframes`、`:hover`、`:active`、`data-starting-style`。
   每個會動的地方都有一列：哪個元件、動什麼屬性、什麼時候觸發、多久出現一次。全部列完才往下。
2. **逐列判斷**：每一列套用全部規則。
3. **實際打斷**：彈出框、Drawer、Dialog、toast、Accordion 在開到一半時關掉、連點五次、中途按 Esc。
   用瀏覽器跑文件站；沒跑的話在報告寫「只讀了程式」。
4. **出報告**。

## 規則

- **有理由**：回饋、顯示狀態、交代從哪來到哪去、避免突然跳出。一天上百次的操作和鍵盤觸發的操作，理想是立即完成。
- **時間**：按壓 100–160ms，tooltip 和小彈出框 125–200ms，選單 150–250ms，Dialog、Drawer、toast 可到 500ms。其他介面動畫 300ms 內。
- **緩動**：出現和消失用 `ease-out` 或更強的曲線，畫面上移動用 `ease-in-out`，變色用 `ease`，持續轉動用 `linear`。
- **屬性**：`transition` 逐一寫出屬性；優先 `transform`、`opacity`。`width`、`left`、`height` 列為效能項目（量高度的展開收合除外）。
  動 `mask` 或自訂屬性會重畫，標成「要在手機上量」。
- **起點**：跟著按鈕的彈出框從按鈕長出來（Base UI 的 `var(--transform-origin)`），置中的 Dialog 從中央。縮放從 0.9–0.97 配透明度開始。
- **打斷**：會被快速切換的用 `transition`，能從目前位置折返；`@keyframes` 留給轉圈和一次性的進場。關閉中的遮罩不擋點擊。
- **觸控**：hover 才有的「動作」包在 `@media (hover: hover)`。只變色或變透明的可以不包，列為低優先。
- **減少動態效果**：`prefers-reduced-motion` 下拿掉位移和縮放，保留淡入淡出；載入中要看得出還在跑。

拿掉一個動畫前先確認：起始狀態（例如 `opacity: 0`）一起拿掉，等動畫結束才做事的程式也一起改。

## 報告格式

| 位置（檔案:行） | 現在 | 建議（含確切數值） | 原因 | 確認方式 |
| --------------- | ---- | ------------------ | ---- | -------- |

依影響排序：手感壞掉、該拿掉的、效能、打斷、起點、無障礙。
之後附三段：

- **要她決定**：手感類的衝突。
- **看過、決定不動的**：最多五項，各一句理由。
- **還沒驗證的**：需要實機或肉眼判斷的。

沒有問題就直接說沒有。

## 參考

規則整理自 [emilkowalski/skills](https://github.com/emilkowalski/skills)（MIT）的 `review-animations`、`animation-performance`、`interrupt-ui`、`find-animation-opportunities`、`remove-animations`，並改成適合手繪風。
要加新動畫、或想查緩動曲線和手勢細節時，去讀原文。
