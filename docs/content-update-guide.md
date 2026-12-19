# 網站內容更新指南

## 主要檔案

- `content/site.ts`：網站名稱、導覽、政綱、改革流程、四機關、制度文件、候選團隊及各分頁摘要。
- `app/page.tsx`：首頁版面及段落次序。
- `app/[slug]/page.tsx`：其餘九個頁面的共用版面。
- `app/globals.css`：全站顏色、字體及響應式版面。
- `components/SiteHeader.tsx`：頁首及導覽。
- `components/SiteFooter.tsx`：頁尾及免責說明。

## 更新原則

1. 制度文件必須標示為「草案」，不得寫成已生效或已獲校方認可。
2. 候選團隊未確認成員必須標示「籌備中／待確認」，待定職位如實顯示「待定」。
3. 口號、標誌、相片、聯絡方法及最新消息，只可使用內閣已確認資料。
4. 學生立法優先、覆核及釋憲內容，須與制度文件修訂補充條文保持一致。
5. 每次修改後執行 `npm run typecheck` 及 `npm run build`，再推送 GitHub。

## 部署

推送至 GitHub `main` 分支後，由 Vercel 自動部署。其他分支應先檢查 Vercel Preview，確認手機及電腦版面無誤後才合併。
