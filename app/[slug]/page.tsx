import Link from "next/link";
import { notFound } from "next/navigation";
import { pageDetails } from "@/content/site";
import OrgChart from "@/components/OrgChart";

export function generateStaticParams() {
  return Object.keys(pageDetails).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const page = pageDetails[params.slug];
  return page ? { title: page.title, description: page.summary } : {};
}

export default function ContentPage({ params }: { params: { slug: string } }) {
  const page = pageDetails[params.slug];
  if (!page) notFound();
  return (
    <>
      <div className="page-banner">
        <div className="page-banner-inner">
          <p className="breadcrumb"><Link href="/">首頁</Link><span aria-hidden="true">／</span>{page.title}</p>
          <div className="page-title-row">
            <h1>{page.title}</h1>
            <span className="status-tag">{page.status}</span>
          </div>
          <p>{page.summary}</p>
        </div>
      </div>
      {params.slug === "student-autonomy" && <OrgChart />}
      <div className="content-layout">
        <article className="content-article">
          {page.sections.map((section) => (
            <section className="content-section" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && (
                <ul className="ruled-list">
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
              {section.table && (
                <div className="table-wrap">
                  <table>
                    <thead><tr>{section.table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row.join("|")}>{row.map((cell, index) => index === 0 ? <th scope="row" key={cell}>{cell}</th> : <td key={`${cell}-${index}`}>{cell}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </article>
        <aside className="content-aside" aria-label="相關連結">
          <h2>相關連結</h2>
          <ul>
            {page.related.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}
          </ul>
          <div className="aside-notice">
            <strong>資料狀態</strong>
            <p>制度文件屬草案，尚未生效，亦未獲校方認可。</p>
          </div>
        </aside>
      </div>
    </>
  );
}
