"use client";

import { FormEvent, useRef, useState } from "react";

interface Source { source: string; section: string; chapter: string; excerpt: string; href?: string }
interface Message { role: "user" | "assistant"; content: string; sources?: Source[]; modeLabel?: string }

const suggestions = [
  "憲法法庭屬於哪個機關？",
  "全校聯署需要多少百分比？",
  "學生立法與校規抵觸時如何處理？",
  "校園生活指引改革的時間表是怎樣？",
  "評議委員會由多少人組成？",
  "候選團隊現時有哪些成員？",
];

export default function AssistantChat({ expanded = false }: { expanded?: boolean }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "歡迎使用希望之光智能查詢。你可查詢政綱、學生自治制度、七份制度草案、候選團隊及公民參與安排；系統會先檢索資料，再附上來源回答。" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  async function ask(question: string) {
    const trimmed = question.trim();
    if (!trimmed || loading) return;
    setMessages((current) => [...current, { role: "user", content: trimmed }]);
    setInput("");
    setLoading(true);
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await response.json() as { answer?: string; sources?: Source[]; modeLabel?: string; error?: string };
      setMessages((current) => [...current, {
        role: "assistant",
        content: response.ok ? (data.answer ?? "未能取得答案，請稍後再試。") : (data.error ?? "查詢失敗，請稍後再試。"),
        sources: data.sources,
        modeLabel: data.modeLabel,
      }]);
    } catch {
      setMessages((current) => [...current, { role: "assistant", content: "網絡連接出現問題，未能完成查詢，請稍後再試。" }]);
    } finally {
      setLoading(false);
      requestAnimationFrame(() => listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" }));
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void ask(input);
  }

  return (
    <div className={expanded ? "assistant-chat expanded" : "assistant-chat"}>
      <div className="assistant-toolbar">
        <div><strong>智能查詢</strong><span>政綱及制度草案檢索</span></div>
        <span className="status-tag">附來源</span>
      </div>
      <div className="suggestion-list" aria-label="建議問題">
        {suggestions.map((suggestion) => (
          <button type="button" key={suggestion} onClick={() => void ask(suggestion)} disabled={loading}>{suggestion}</button>
        ))}
      </div>
      <div className="message-list" ref={listRef} aria-live="polite">
        {messages.map((message, index) => (
          <article className={`chat-message ${message.role}`} key={`${message.role}-${index}`}>
            <p className="chat-role">{message.role === "user" ? "同學查詢" : "希望之光智能查詢"}</p>
            <div className="chat-content">{message.content}</div>
            {message.modeLabel && <p className="chat-mode">{message.modeLabel}</p>}
            {message.sources && message.sources.length > 0 && (
              <details className="source-box">
                <summary>查看資料來源（{message.sources.length}項）</summary>
                <ol>
                  {message.sources.map((source) => (
                    <li key={`${source.source}-${source.section}`}>
                      {source.href ? <strong><a href={source.href}>{source.source}</a></strong> : <strong>{source.source}</strong>}
                      <span>{source.chapter ? `${source.chapter}｜` : ""}{source.section}</span>
                      <p>{source.excerpt}</p>
                    </li>
                  ))}
                </ol>
              </details>
            )}
          </article>
        ))}
        {loading && <p className="chat-loading">正在檢索政綱及制度草案……</p>}
      </div>
      <form className="chat-form" onSubmit={submit}>
        <label htmlFor={expanded ? "assistant-input-page" : "assistant-input-panel"}>輸入問題</label>
        <div>
          <input
            id={expanded ? "assistant-input-page" : "assistant-input-panel"}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            maxLength={500}
            placeholder="例如：法案覆核後如何申請釋憲？"
            autoComplete="off"
          />
          <button type="submit" disabled={loading || !input.trim()}>{loading ? "查詢中" : "查詢"}</button>
        </div>
        <p>請勿輸入姓名、班別、學號、電話、電郵或其他個人資料。本網站不儲存對話紀錄。</p>
      </form>
    </div>
  );
}
