import Link from "next/link";
import { notFound } from "next/navigation";
import { plannedPages } from "@/content/site";

export function generateStaticParams() {
  return Object.keys(plannedPages).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const page = plannedPages[params.slug];
  return page ? { title: page.title, description: page.summary } : {};
}

export default function PlannedPage({ params }: { params: { slug: string } }) {
  const page = plannedPages[params.slug];
  if (!page) notFound();

  return (
    <section className="page-shell">
      <p className="eyebrow">希望之光候選內閣</p>
      <span className="status-badge">{page.status}</span>
      <h1>{page.title}</h1>
      <p className="page-summary">{page.summary}</p>
      <div className="planned-grid">
        {page.items.map((item) => (
          <article key={item}>
            <h2>{item}</h2>
            <p>本部分將按已確認資料逐步完成，內容狀態會清楚標示。</p>
          </article>
        ))}
      </div>
      <Link className="button dark-button" href="/">
        返回首頁
      </Link>
    </section>
  );
}
