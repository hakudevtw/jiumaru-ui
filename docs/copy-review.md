# Copy and AI-readability review (31 Dec)

For the engineer to judge: what to do at all, and what before the 1/1 launch. Nothing here is changed
yet. Read at `8a2e8ca`.

The designer's wish: the home page stays playful and spoken. Every other page gets shorter and more
formal, and what nobody needs goes. What an AI needs must stay.

`/llms.txt` and 「複製整頁給 AI」 are built separately, in English, so text can leave a page and stay
there.

## Add to `/llms.txt` (suggested before launch, `apps/docs/app/llms.txt/route.ts`)

1. The install commands. There are none.
2. The credit line itself: `JIUMARU UI, drawings by jiumaru, code by maomaru`. It only says credit is
   needed.
3. The icon names. 16 of the 141 appear, so an AI will guess the rest.
4. That the packages load no fonts.

## Take off the page, keep for AI

5. Mermaid page: 「流程圖怎麼寫得清楚」 and 「流程圖的常見錯誤」. `mermaidMarkdown()` in
   `apps/docs/lib/mermaid.ts` uses the English strings, so keep those. 「上色」 and 「箭線圖（要徑）」
   sit under the first heading and need a new one, for example 「進階範例」.

## Delete (`apps/docs/lib/guide.ts`)

6. Installation: 「套件優化設定」. Its conclusion is that nothing needs setting.
7. Performance: 「插圖怎麼處理」 and 「取捨」, which are about how we built it. Move "a bigger download
   than most libraries" into the intro.

Neither is in `/llms.txt`.

## Shorten

8. Performance 「限制和還沒解決的」: keep what affects a user (printing drops the lines, the Button CSS
   is large, many components on one page are unmeasured).
9. Each component's 適合 / 不適合: one short phrase each.

## Wording

- One idea a sentence, no 「就好」「的話」「看看」.
- Keep spaces instead of commas (`decisions.md`), against what `speak-human-tw` asks.
- Numbers, commands and the licence's meaning do not change.
- The chick's lines (「啾！」) stay.
- Examples:
  - 免費使用 商用也可以 只要寫上署名 → 免費使用 含商用 需署名
  - 手繪線條是圖 所以這套比一般元件庫重一些 下面是實際大小和可以做的事 → 手繪線條為圖片 檔案比一般元件庫大
  - 這個框架在伺服器端會直接讀套件 讀不了元件引入的 CSS 加上 `ssr.noExternal` 讓它跟著你的程式一起打包 →
    伺服器端讀不到元件的 CSS 需加上 `ssr.noExternal`

## Also noticed

10. `seoChartsText` leaves out Histogram, Pareto Chart and Heatmap.
11. `skills/jiumaru-ui/SKILL.md` says to import `@jiumaru-ui/core/tokens.css`. The components import
    it themselves, `/llms.txt` says there is no stylesheet to import, and a project that did not
    install `core` may fail to resolve it. Its "Looks" section also still waits for the designer.

## Further ideas, not yet discussed with the designer

12. Example dialogs on the Mermaid page: drop the list of what the drawn version can do, keep what it
    cannot.
13. Chart guides: at most three points under each heading. `componentMarkdown()` reads the same data,
    so decide whether AI keeps the long form.
14. After launch: `/llms.txt` is about 185 KB, much of it Mermaid. It could be split.

## Order

Suggested: items 1–4 and 11 before launch, then the copy on a new branch, Chinese first
(installation, licence, performance), the designer picking from a list of old and new lines, then
English, Japanese and Korean.

At launch the site has to come out from behind Cloudflare Access, or neither AI nor search engines
can read it.
