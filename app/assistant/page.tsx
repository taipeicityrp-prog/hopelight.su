import Link from "next/link";
import AssistantChat from "@/components/AssistantChat";

export const metadata = {
  title: "智能查詢",
  description: "檢索希望之光政綱及七份學生自治制度草案，答案附資料來源。",
};

export default function AssistantPage() {
  return (
    <>
      <div className="page-banner">
        <div className="page-banner-inner">
          <p className="breadcrumb"><Link href="/">首頁</Link><span aria-hidden="true">／</span>智能查詢</p>
          <div className="page-title-row"><h1>智能查詢</h1><span className="status-tag">附資料來源</span></div>
          <p>系統會先在希望之光政綱及七份制度草案中檢索相關條文，再整理答案並列出來源。制度文件屬草案，尚未生效，亦未獲校方認可。</p>
        </div>
      </div>
      <div className="assistant-page-layout">
        <AssistantChat expanded />
        <aside className="content-aside">
          <h2>查詢範圍</h2>
          <ul>
            <li>四項核心政綱</li>
            <li>校園生活指引改革</li>
            <li>學生自治四個機關</li>
            <li>七份制度草案條文</li>
            <li>候選團隊現階段名單</li>
            <li>聯署、公投、覆核及釋憲</li>
          </ul>
          <div className="aside-notice">
            <strong>私隱提示</strong>
            <p>請勿輸入個人資料。本網站不儲存對話紀錄。</p>
          </div>
        </aside>
      </div>
    </>
  );
}
