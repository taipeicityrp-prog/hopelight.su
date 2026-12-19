"use client";

import { FormEvent, useState } from "react";

const API_BASE = (process.env.NEXT_PUBLIC_MAILBOX_API_URL || "https://hopelight-mailbox.vercel.app").replace(/\/+$/, "");
const categories = ["行政", "立法", "司法", "獨立監察", "校園生活指引", "學生權利及福利", "其他"];
const types = ["建議", "查詢", "投訴", "申訴", "立法建議"];

interface Submitted { caseNumber: string; queryCode: string }
interface CaseResult {
  caseNumber: string;
  category: string;
  type: string;
  subject: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  replies: Array<{ body: string; createdAt: string }>;
}

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString("zh-HK", { hour12: false });
}

export default function MailboxForm() {
  const [anonymous, setAnonymous] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState<Submitted | null>(null);
  const [querying, setQuerying] = useState(false);
  const [queryError, setQueryError] = useState("");
  const [caseResult, setCaseResult] = useState<CaseResult | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true); setSubmitError(""); setSubmitted(null);
    const form = new FormData(event.currentTarget);
    const payload = {
      category: String(form.get("category") ?? ""),
      type: String(form.get("type") ?? ""),
      subject: String(form.get("subject") ?? "").trim(),
      content: String(form.get("content") ?? "").trim(),
      name: anonymous ? "" : String(form.get("name") ?? "").trim(),
      className: String(form.get("className") ?? "").trim(),
      contact: String(form.get("contact") ?? "").trim(),
      publicReply: form.get("publicReply") === "yes",
      website: String(form.get("website") ?? ""),
    };
    try {
      const response = await fetch(`${API_BASE}/api/cases`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => null) as { ok?: boolean; caseNumber?: string; queryCode?: string; error?: string } | null;
      if (!response.ok || !data?.ok || !data.caseNumber || !data.queryCode) {
        throw new Error(data?.error || "信箱系統暫未開放提交，請稍後再試。");
      }
      setSubmitted({ caseNumber: data.caseNumber, queryCode: data.queryCode });
      event.currentTarget.reset(); setAnonymous(false);
    } catch (error) {
      setSubmitError(error instanceof Error && error.message ? error.message : "信箱系統暫未開放提交，請稍後再試。");
    } finally { setSubmitting(false); }
  }

  async function query(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQuerying(true); setQueryError(""); setCaseResult(null);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch(`${API_BASE}/api/cases/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caseNumber: String(form.get("caseNumber") ?? "").trim(),
          queryCode: String(form.get("queryCode") ?? "").trim(),
        }),
      });
      const data = await response.json().catch(() => null) as { ok?: boolean; case?: CaseResult; error?: string } | null;
      if (!response.ok || !data?.ok || !data.case) {
        throw new Error(data?.error || "未能查詢案件，請核對案件編號及查詢碼，或稍後再試。");
      }
      setCaseResult(data.case);
    } catch (error) {
      setQueryError(error instanceof Error && error.message ? error.message : "信箱查詢暫未開放，請稍後再試。");
    } finally { setQuerying(false); }
  }

  return (
    <div className="mailbox-grid">
      <section className="mailbox-panel" aria-labelledby="mailbox-write-title">
        <h2 id="mailbox-write-title">寫信給會長</h2>
        <form className="mailbox-form" onSubmit={submit}>
          <div className="form-row">
            <label>反映範疇
              <select name="category" required defaultValue="行政">
                {categories.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label>信件性質
              <select name="type" required defaultValue="建議">
                {types.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
          </div>
          <label>主旨
            <input name="subject" required maxLength={120} placeholder="請以一句話概括事項" />
          </label>
          <label>內容
            <textarea name="content" required rows={9} maxLength={5000} placeholder="請交代事情經過、涉及範疇及希望內閣跟進的事項。請勿填寫與案件無關的個人資料。" />
          </label>
          <label className="check-label">
            <input type="checkbox" checked={anonymous} onChange={(event) => setAnonymous(event.target.checked)} />
            匿名提交（不填姓名）
          </label>
          <div className="form-row">
            <label>姓名{anonymous ? "（匿名提交）" : "（選填）"}
              <input name="name" maxLength={60} disabled={anonymous} autoComplete="name" />
            </label>
            <label>班別（選填）
              <input name="className" maxLength={30} placeholder="例如：3A" />
            </label>
          </div>
          <label>聯絡方法（選填）
            <input name="contact" maxLength={160} placeholder="如希望直接聯絡，可填寫電郵或其他聯絡方法" autoComplete="email" />
          </label>
          <fieldset>
            <legend>是否同意公開回覆摘要？</legend>
            <label className="radio-label"><input type="radio" name="publicReply" value="yes" /> 同意公開不載個人資料的回覆摘要</label>
            <label className="radio-label"><input type="radio" name="publicReply" value="no" defaultChecked /> 不同意公開</label>
          </fieldset>
          <label className="honeypot" aria-hidden="true">網站
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
          <p className="form-note">提交後，信件會送交本會內部案件處理系統跟進；主站不會另行儲存案件。請保存系統提供的案件編號及查詢碼，以便日後查詢進度及回覆。</p>
          {submitError && <p className="form-error" role="alert">{submitError}</p>}
          {submitted && (
            <div className="form-success" role="status">
              <strong>信件已提交</strong>
              <p>案件編號：<code>{submitted.caseNumber}</code></p>
              <p>查詢碼：<code>{submitted.queryCode}</code></p>
              <p>請妥善保存以上資料；查詢碼不會再次顯示。</p>
            </div>
          )}
          <button className="button button-primary" type="submit" disabled={submitting}>{submitting ? "提交中……" : "提交信件"}</button>
        </form>
      </section>

      <section className="mailbox-panel" aria-labelledby="mailbox-query-title">
        <h2 id="mailbox-query-title">案件查詢</h2>
        <p>輸入提交信件後取得的案件編號及查詢碼，可查看處理狀態及回覆。</p>
        <form className="mailbox-form" onSubmit={query}>
          <label>案件編號
            <input name="caseNumber" required maxLength={80} autoComplete="off" />
          </label>
          <label>查詢碼
            <input name="queryCode" required maxLength={120} autoComplete="off" />
          </label>
          {queryError && <p className="form-error" role="alert">{queryError}</p>}
          <button className="button button-outline" type="submit" disabled={querying}>{querying ? "查詢中……" : "查詢案件"}</button>
        </form>
        {caseResult && (
          <article className="case-result">
            <h3>{caseResult.subject}</h3>
            <div className="table-wrap"><table><tbody>
              <tr><th scope="row">案件編號</th><td>{caseResult.caseNumber}</td></tr>
              <tr><th scope="row">範疇／性質</th><td>{caseResult.category}／{caseResult.type}</td></tr>
              <tr><th scope="row">處理狀態</th><td>{caseResult.status}</td></tr>
              <tr><th scope="row">提交時間</th><td>{formatDate(caseResult.createdAt)}</td></tr>
              <tr><th scope="row">最後更新</th><td>{formatDate(caseResult.updatedAt)}</td></tr>
            </tbody></table></div>
            <h4>回覆</h4>
            {caseResult.replies.length === 0 ? <p>暫未有回覆。</p> : (
              <ol className="reply-list">
                {caseResult.replies.map((reply, index) => (
                  <li key={`${reply.createdAt}-${index}`}><time>{formatDate(reply.createdAt)}</time><p>{reply.body}</p></li>
                ))}
              </ol>
            )}
          </article>
        )}
        <div className="aside-notice">
          <strong>私隱提示</strong>
          <p>只填寫跟進案件所需的資料。匿名提交時，請勿在內容中自行披露可識別身份的資料。</p>
        </div>
      </section>
    </div>
  );
}
