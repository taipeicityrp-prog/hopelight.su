"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import type { LawCategory, LawRecord, LawStatus } from "@/content/laws";

interface Props {
  laws: LawRecord[];
  categories: LawCategory[];
  statuses: LawStatus[];
  initialCategory?: string;
}

export default function LawSearch({ laws, categories, statuses, initialCategory = "" }: Props) {
  const [keyword, setKeyword] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [status, setStatus] = useState("");

  const filtered = useMemo(() => laws.filter((law) =>
    (!category || law.category === category) && (!status || law.status === status)
  ), [laws, category, status]);

  const hits = useMemo(() => {
    const query = submitted.trim();
    if (!query) return [];
    return filtered.flatMap((law) => {
      const titleHit = law.title.includes(query);
      return law.articles
        .filter((article) => titleHit || article.chapter.includes(query) || article.section.includes(query) || article.text.includes(query))
        .slice(0, titleHit ? 3 : 8)
        .map((article) => ({ law, article }));
    }).slice(0, 80);
  }, [filtered, submitted]);

  function submit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(keyword);
  }

  function clear() {
    setKeyword(""); setSubmitted(""); setCategory(""); setStatus("");
  }

  return (
    <>
      <form className="law-search-form" onSubmit={submit}>
        <div className="law-search-main">
          <label htmlFor="law-keyword">關鍵詞</label>
          <div>
            <input id="law-keyword" value={keyword} onChange={(event) => setKeyword(event.target.value)} placeholder="例如：憲法法庭、聯署、覆核、校規抵觸" />
            <button type="submit">檢索</button>
          </div>
        </div>
        <div className="law-filter-row">
          <label>法規類別
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="">全部類別</option>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label>法規狀態
            <select value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="">全部狀態</option>
              {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <button type="button" className="law-clear" onClick={clear}>清除條件</button>
        </div>
        <p>檢索範圍包括法規名稱、章節、條文標題及全文。現有六份文件均屬草案，尚未生效，亦未獲校方認可。</p>
      </form>

      {submitted.trim() && (
        <section className="law-results" aria-labelledby="law-results-title">
          <div className="section-title"><h2 id="law-results-title">檢索結果</h2><span>「{submitted.trim()}」共 {hits.length} 項命中條文</span></div>
          {hits.length === 0 ? <p className="law-empty">未找到符合條件的條文，請調整關鍵詞或篩選條件。</p> : (
            <ol className="law-hit-list">
              {hits.map(({ law, article }) => (
                <li key={`${law.id}-${article.id}`}>
                  <p className="meta-line"><span className="status-tag">{law.status}</span> <span>{law.category}</span></p>
                  <h3><Link href={`/laws/${law.id}#${article.id}`}>{law.title}</Link></h3>
                  <p className="law-hit-section">{article.chapter}｜{article.section}</p>
                  <p>{article.text.length > 260 ? `${article.text.slice(0, 260)}……` : article.text}</p>
                  <Link className="law-jump" href={`/laws/${law.id}#${article.id}`}>前往該條 →</Link>
                </li>
              ))}
            </ol>
          )}
        </section>
      )}

      <section aria-labelledby="law-list-title">
        <div className="section-title"><h2 id="law-list-title">法規一覽</h2><span>{filtered.length} 部法規</span></div>
        {category === "學生法例" && filtered.length === 0 && (
          <p className="law-empty">學生法例類別暫無已公布法例。將來經學生立法機關或學生公投通過並正式公布的法例，將在此列出並可全文檢索。</p>
        )}
        {filtered.length > 0 && (
          <div className="table-wrap">
            <table>
              <thead><tr><th>法規名稱</th><th>類別</th><th>狀態</th><th>規模</th><th>施行日期</th></tr></thead>
              <tbody>
                {filtered.map((law) => (
                  <tr key={law.id}>
                    <th scope="row"><Link href={`/laws/${law.id}`}>{law.title}</Link><span className="law-summary">{law.summary}</span></th>
                    <td>{law.category}</td><td>{law.status}</td>
                    <td>{law.chapters}章・{law.articlesCount}條</td><td>{law.effectiveDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
