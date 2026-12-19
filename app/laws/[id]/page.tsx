import Link from "next/link";
import { notFound } from "next/navigation";
import CopyArticleLink from "@/components/CopyArticleLink";
import { getLawById } from "@/lib/laws-db";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { id: string } }) {
  const law = await getLawById(params.id);
  return law ? { title: law.title, description: law.summary } : {};
}

export default async function LawDetailPage({ params }: { params: { id: string } }) {
  const law = await getLawById(params.id);
  if (!law) notFound();
  const chapters = [...new Set(law.articles.map((article) => article.chapter))];
  return (
    <main className="laws-main law-detail">
      <p className="breadcrumb"><Link href="/laws">法規檢索</Link><span aria-hidden="true">／</span>{law.category}</p>
      <div className="law-title-block">
        <p className="meta-line"><span className="status-tag">{law.status}</span> <span>{law.category}</span></p>
        <h1>{law.title}</h1>
        <p>{law.summary}</p>
      </div>

      <section aria-labelledby="law-info-title">
        <h2 id="law-info-title" className="law-subheading">法規資料</h2>
        <div className="table-wrap">
          <table className="law-info-table"><tbody>
            <tr><th scope="row">法規類別</th><td>{law.category}</td><th scope="row">法規狀態</th><td>{law.status}</td></tr>
            <tr><th scope="row">章節及條文</th><td>{law.chapters}章・{law.articlesCount}條</td><th scope="row">制定／通過</th><td>{law.enactedBy}</td></tr>
            <tr><th scope="row">公布日期</th><td>{law.promulgationDate}</td><th scope="row">施行日期</th><td>{law.effectiveDate}</td></tr>
            <tr><th scope="row">沿革</th><td colSpan={3}>{law.history.join(" ")}</td></tr>
          </tbody></table>
        </div>
        {law.status === "草案" && <p className="official-notice">本文件屬草案，尚未生效，亦未獲校方認可。公布及施行日期待最終確認版本列明。</p>}
      </section>

      <div className="law-reading-layout">
        <aside className="law-toc" aria-label="章節目錄">
          <h2>章節目錄</h2>
          <ol>
            {chapters.map((chapter) => {
              const first = law.articles.find((article) => article.chapter === chapter);
              return <li key={chapter}><a href={`#${first?.id}`}>{chapter}</a></li>;
            })}
          </ol>
          <p><Link href="/laws">返回法規檢索</Link></p>
        </aside>
        <article className="law-fulltext" aria-label={`${law.title}全文`}>
          <h2 className="law-subheading">法規全文</h2>
          {chapters.map((chapter) => (
            <section className="law-chapter" key={chapter}>
              <h3>{chapter}</h3>
              {law.articles.filter((article) => article.chapter === chapter).map((article) => (
                <section className="law-article" id={article.id} key={article.id}>
                  <div className="law-article-head">
                    <h4><a href={`#${article.id}`}>{article.section}</a></h4>
                    <CopyArticleLink href={`/laws/${law.id}#${article.id}`} />
                  </div>
                  <p>{article.text}</p>
                </section>
              ))}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
