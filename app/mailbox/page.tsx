import Link from "next/link";
import MailboxForm from "@/components/MailboxForm";

export const metadata = {
  title: "會長信箱",
  description: "同學可就行政、立法、司法、獨立監察、校園生活指引及學生權利福利等範疇，向希望之光候選內閣提交建議、查詢、投訴、申訴及立法建議。",
};

export default function MailboxPage() {
  return (
    <>
      <div className="page-banner">
        <div className="page-banner-inner">
          <p className="breadcrumb"><Link href="/">首頁</Link><span aria-hidden="true">／</span>會長信箱</p>
          <div className="page-title-row"><h1>會長信箱</h1><span className="status-tag">候選內閣渠道</span></div>
          <p>同學可就行政、立法、司法、獨立監察、校園生活指引、學生權利及福利等範疇，提交建議、查詢、投訴、申訴或立法建議。</p>
        </div>
      </div>
      <div className="mailbox-layout">
        <section className="mailbox-intro" aria-labelledby="mailbox-notice-title">
          <h2 id="mailbox-notice-title">受理說明</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th>範疇</th><th>可反映事項</th></tr></thead>
              <tbody>
                <tr><th scope="row">行政</th><td>政策執行、日常行政及學生服務</td></tr>
                <tr><th scope="row">立法</th><td>議案、制度修訂及立法建議</td></tr>
                <tr><th scope="row">司法</th><td>申訴、法案覆核及釋憲相關查詢</td></tr>
                <tr><th scope="row">獨立監察</th><td>履職、操守及失當行為反映</td></tr>
                <tr><th scope="row">校園生活指引</th><td>條文修改、刪除、補充及釐清意見</td></tr>
                <tr><th scope="row">學生權利及福利</th><td>學生權益、福利及校園生活事項</td></tr>
              </tbody>
            </table>
          </div>
          <p className="official-notice">
            本信箱為「希望之光」候選內閣接收同學意見的渠道。學生自治制度尚未生效，本信箱並非校方或任何正式機關的受理渠道，亦不代表校方已認可有關制度。涉及即時安全、欺凌、傷害或緊急情況，請立即向老師、校方或相關緊急服務求助。
          </p>
          <ul className="ruled-list">
            <li>可具名或匿名提交；班別及聯絡方法均為選填。</li>
            <li>提交成功後會取得案件編號及查詢碼，請妥善保存。</li>
            <li>如同意公開回覆摘要，公開內容不會載有個人資料。</li>
            <li>請勿提交與案件無關的個人資料或他人私隱。</li>
          </ul>
        </section>
        <MailboxForm />
      </div>
    </>
  );
}
