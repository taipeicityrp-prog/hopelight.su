# 希望之光候選內閣官方宣傳網站

基督教聖約教會堅樂中學第28屆學生代表會候選內閣「希望之光」官方宣傳網站。

## 技術

- Next.js 14（App Router）
- React 18
- TypeScript
- Mobile-First 響應式設計
- GitHub 管理程式碼，Vercel 部署

## 本地開發

```bash
npm install
npm run dev
```

## 檢查及建置

```bash
npm run typecheck
npm run build
```

## 內容更新

主要網站資料集中在 `content/site.ts`，包括導覽、核心政綱、改革流程、四機關、制度文件及候選團隊名單。更新內容前，請先確認資料狀態，避免把草案、構想或待確認事項寫成已生效或已獲校方認可。

詳細說明見 `docs/content-update-guide.md`。

## 制度文件原則

制度文件來源為 Google Drive「堅中 → 學生會 → 希望之光」。七份文件均屬草案，尚未生效，亦未獲校方認可。

經學生立法機關或學生公民投票通過的立法如與校規抵觸，抵觸部分全部無效；學生立法機關及學生公民投票可直接修改校規，或立法令校規無效。任何人士均可就有關法案提出覆核；覆核未獲通過後，如指稱法案違反《聯合國兒童權利公約》或《學生自治制度》，可向學生司法機關內的憲法法庭申請釋憲。

## 智能查詢

全站浮動入口及 `/assistant` 專頁提供智能查詢。系統先在 `content/knowledge.json`（七份制度草案檢索資料）及網站政綱資料中檢索，再附來源回答；不儲存對話紀錄。

如在 Vercel 項目設定伺服器端環境變數 `GEMINI_API_KEY`，系統會使用 Gemini 依檢索結果作答；未設定時使用知識庫檢索模式。切勿把 API key 寫入 repo。

## 學生法規資料庫

`/laws` 為獨立的「堅樂中學學生法規資料庫」，收錄七份制度草案全文，提供關鍵詞檢索、類別／狀態篩選、章節目錄、逐條錨點及列印友善版面。每部法規有獨立頁 `/laws/[id]`。

法規資料優先儲存於 Neon（PostgreSQL）的 `laws` 及 `law_articles` 資料表。設定 `DATABASE_URL` 後，首次存取會冪等建表，並以 bundled registry 及 `content/knowledge.json` 種子匯入七份草案；未設定或資料庫暫時不可用時，網站使用 bundled 資料 fallback。連線字串只可設定於 Vercel 環境變數，切勿寫入 repo 或在聊天傳送。

將來新增經學生立法機關或學生公投通過的法例時，將法例寫入 Neon 的 `laws` 及 `law_articles`（名稱、類別、狀態、公布／施行日期、通過機關／公投、沿革、摘要及逐條條文），即會自動出現在法規列表、全文檢索、法規頁及智能查詢知識來源。未有資料庫時，亦可在 `content/laws.ts` 的 `futureLaws` 加入一筆 `LawRecord` 作 bundled 資料。

## 會長信箱

主站 `/mailbox` 提供同學寫信及案件查詢。主站不儲存案件；表單會 POST 至內部案件處理系統公開 API（`NEXT_PUBLIC_MAILBOX_API_URL`，預設 `https://hopelight-mailbox.vercel.app`）的 `/api/cases`，查詢則 POST 至 `/api/cases/query`。API 未接通時，頁面會顯示暫未開放提交，不會假裝成功。
