import LawSearch from "@/components/LawSearch";
import { lawCategories, lawStatuses } from "@/content/laws";
import { getLaws } from "@/lib/laws-db";

export const dynamic = "force-dynamic";

export default async function LawsPage({ searchParams }: { searchParams?: { category?: string } }) {
  const laws = await getLaws();
  const initialCategory = lawCategories.includes(searchParams?.category as never) ? searchParams?.category : "";
  return (
    <main className="laws-main">
      <div className="laws-intro">
        <p className="kicker">學生自治法規查閱</p>
        <h1>法規檢索</h1>
        <p>查閱六份學生自治制度草案全文，逐章逐條閱讀及檢索。將來經學生立法機關或學生公投通過並正式公布的學生法例，亦會加入本資料庫。</p>
        <dl className="laws-stats">
          <div><dt>{laws.length}</dt><dd>部現有法規草案</dd></div>
          <div><dt>{laws.reduce((sum, law) => sum + law.articlesCount, 0)}</dt><dd>條制度條文</dd></div>
          <div><dt>{laws.filter((law) => law.category === "學生法例").length}</dt><dd>部已公布學生法例</dd></div>
        </dl>
      </div>
      <LawSearch laws={laws} categories={lawCategories} statuses={lawStatuses} initialCategory={initialCategory} />
    </main>
  );
}
