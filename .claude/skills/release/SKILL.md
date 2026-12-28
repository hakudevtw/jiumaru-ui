---
name: release
description: jiumaru-ui 的發版檢查。用在：要發布新版本、公開上線、發到 npm，或問「發版前要做什麼」、New 標記什麼時候拿掉。
---

# Release

第一版（0.1.0）預定 2027-01-01。照順序做，每一步有結果才往下，最後給一張「過了／沒過／沒做」的清單。
對外的動作（發 npm、push `main`、拿掉 Cloudflare Access、改 repo 公開）一律停下來等使用者說好。`main` 一 push 就會部署。

## 1. 現況

- 工作區乾淨，`git pull --rebase` 過。
- 讀 [給工程師.md](../../../給工程師.md) 和 [給設計師.md](../../../給設計師.md)：列出還沒打勾、會擋發版的項目，和「要再看的」裡她還沒看的。

## 2. 新元件與更新紀錄

- 和上一版的 tag 比，列出這版新增的元件和圖表。第一版全部不標。
- 新的在 `apps/docs/lib/components.ts` 加 `since: '版本號'`。
- `New` 不用手動拿掉：`isNew` 只標「最新一個有新增元件的版本」，下一批新元件出來，舊的自己消失；只修 bug 的版本會保留。舊的 `since` 留著，更新紀錄頁靠它列出每版新元件。
- `LATEST` 只看 `COMPONENTS`，圖表（`CHARTS`）的 `since` 不會讓它往前。這版只新增圖表的話要先改這裡。
- `apps/docs/lib/changelog.ts` 的 `RELEASES` 最上面加一筆（版本、日期，重大改動四種語言都寫）。文件站不放句號。

## 3. 版本號

- `packages/*/package.json` 要發的套件版本一致。
- 0.1.0 之後改用 Changesets（還沒安裝）。

## 4. 跑一次

本機（不要跑 Next.js 正式建置，記憶體不夠）：

```bash
pnpm install --frozen-lockfile
pnpm --filter @jiumaru-ui/core --filter @jiumaru-ui/react --filter @jiumaru-ui/icons --filter @jiumaru-ui/chart --filter @jiumaru-ui/mermaid build
pnpm check
pnpm build:registry && pnpm build:standalone
pnpm -r publish --dry-run
```

- `--dry-run` 的檔案清單裡有 `LICENSE` 和 `THIRD-PARTY-NOTICES.txt`。
- 中文大標有新字的話，重跑 `apps/docs/scripts/subset-title-font.py`。
- 完整建置和 `pnpm test` 看 GitHub CI；首頁和 Button 頁的分數看 `Lighthouse` 流程。

## 5. 上線（逐項確認）

- [ ] npm：`npm login` 後 `pnpm -r publish`，版本號發過就不能重用。組織 `jiumaru-ui` 已建好（12/28）。
- [ ] 打 tag `v版本號`。
- [ ] 部署後：`sitemap.xml` 是正式網址、四種語言首頁打得開、`/r/button.json` 抓得到。
- [ ] 拿掉 Cloudflare Access，到 Google Search Console 送 `sitemap.xml`。
- [ ] 實機手機看首頁和一個元件頁。
