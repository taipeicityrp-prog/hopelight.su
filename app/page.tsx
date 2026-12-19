import Link from "next/link";
import { documents, organs, policies, reformSteps, site, team } from "@/content/site";

const announcements = [
  { category: "網站", title: "「希望之光」候選內閣網站及智能查詢投入服務", href: "/assistant" },
  { category: "制度文件", title: "六份學生自治制度草案加入學生立法優先、覆核及釋憲補充條文", href: "/documents" },
  { category: "政綱", title: "校園生活指引改革：當選後一星期收集意見，一個月提出修訂版", href: "/guideline-reform" },
  { category: "團隊", title: "候選團隊籌備中，行政組及福利組組長待定", href: "/team" },
];

const services = [
  { title: "智能查詢", text: "檢索政綱及七份制度草案，答案附來源。", href: "/assistant" },
  { title: "政綱總覽", text: "四項核心政策及推行安排。", href: "/platform" },
  { title: "制度文件庫", text: "七份草案的章節、條文及狀態。", href: "/documents" },
  { title: "公民參與", text: "意見收集、聯署、公投及覆核。", href: "/participation" },
];

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-inner">
          <div className="hero-copy">
            <p className="kicker">基督教聖約教會堅樂中學｜第28屆學生代表會候選內閣</p>
            <h1>{site.name}</h1>
            <p className="hero-statement">{site.statement}</p>
            <p className="hero-intro">{site.intro}</p>
            <div className="button-row">
              <Link className="button button-primary" href="/platform">了解核心政綱</Link>
              <Link className="button button-outline" href="/assistant">智能查詢</Link>
            </div>
          </div>
          <aside className="announcement-box" aria-labelledby="announcement-title">
            <div className="box-heading">
              <h2 id="announcement-title">最新公布</h2>
              <Link href="/news">更多公布</Link>
            </div>
            <ul className="announcement-list">
              {announcements.map((item) => (
                <li key={item.title}>
                  <span>{item.category}</span>
                  <Link href={item.href}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
        <dl className="key-figures" aria-label="政綱重點數字">
          <div><dt>4</dt><dd>項核心政策</dd></div>
          <div><dt>7</dt><dd>份制度草案</dd></div>
          <div><dt>50%</dt><dd>全校聯署門檻</dd></div>
          <div><dt>15</dt><dd>人評議委員會（草案訂明／將會設立）</dd></div>
        </dl>
      </section>

      <section className="home-section" aria-labelledby="services-title">
        <div className="section-title"><h2 id="services-title">服務入口</h2><span>查閱政綱、制度及參與方法</span></div>
        <div className="service-grid">
          {services.map((service) => (
            <Link className="service-item" href={service.href} key={service.title}>
              <strong>{service.title}</strong><span>{service.text}</span><em>進入 →</em>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="policies-title">
        <div className="section-title"><h2 id="policies-title">核心政綱</h2><Link href="/platform">政綱總覽</Link></div>
        <p className="section-lead">改革不應只靠口號，必須有制度承載。意見收集、決策、執行、審理與監察各有其位。</p>
        <div className="policy-table" role="list">
          {policies.map((policy) => (
            <article className="policy-row" key={policy.number} role="listitem">
              <span className="policy-number">{policy.number}</span>
              <div>
                <p className="meta-line"><span className="status-tag">{policy.status}</span></p>
                <h3><Link href={policy.href}>{policy.title}</Link></h3>
                <p>{policy.summary}</p>
              </div>
              <ul>{policy.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="home-band" aria-labelledby="reform-title">
        <div className="home-section">
          <div className="section-title"><h2 id="reform-title">校園生活指引改革</h2><Link href="/guideline-reform">改革詳情</Link></div>
          <ol className="step-list">
            {reformSteps.map((step) => (
              <li key={step.phase}><span>{step.phase}</span><h3>{step.title}</h3><p>{step.text}</p></li>
            ))}
          </ol>
          <p className="official-notice">按本內閣制度草案，經立法機關或學生公投通過的立法如與校規抵觸，抵觸部分全部無效；立法機關及學生公投可直接修改校規，或立法令校規無效。此制度尚未生效。</p>
        </div>
      </section>

      <section className="home-section" aria-labelledby="autonomy-title">
        <div className="section-title"><h2 id="autonomy-title">學生自治制度</h2><Link href="/student-autonomy">制度詳情</Link></div>
        <p className="section-lead">方案B「三權分立＋獨立監察型」：學校是社會的縮影，學生自治不應集中於單一組織。</p>
        <div className="organ-table">
          <div className="students-row"><strong>全體學生</strong><span>民主授權・聯署・公投・議案</span></div>
          {organs.map((organ) => (
            <article key={organ.name}><p>{organ.role}</p><h3>{organ.name}</h3><span>{organ.text}</span></article>
          ))}
        </div>
        <p className="official-notice">任何人士可申請覆核法案；覆核未獲通過後，如指稱違反《聯合國兒童權利公約》或《學生自治制度》，可向學生司法機關內的憲法法庭申請釋憲。憲法法庭屬司法審理庭，並非第五個機關。</p>
        <p className="org-chart-link"><Link className="button button-outline" href="/student-autonomy#org-chart">查看組織架構圖</Link></p>
        <div className="review-box">
          <div>
            <p className="meta-line"><span className="status-tag">政綱構想</span></p>
            <h3>堅樂中學評議委員會</h3>
            <p>將會設立，轄下學生立法機關，由學生代表會、全體學生及校方各派5名代表組成，共15人，負責《校園生活指引》詮釋、投訴及申訴評議。涉及校方正式紀律覆核，必須以校方認可及授權為前提。已列入《學生立法機關議事規則（草案）》第八十三條之一至之三，屬草案，尚未生效。另將會設立學生儀容評議委員會，同樣轄下立法機關，委員由學生議員擔任。</p>
          </div>
          <table aria-label="評議委員會組成"><tbody>
            <tr><th>學生代表會</th><td>5人</td></tr>
            <tr><th>全體學生</th><td>5人</td></tr>
            <tr><th>校方</th><td>5人</td></tr>
          </tbody></table>
        </div>
      </section>

      <section className="home-band dark-band" aria-labelledby="documents-title">
        <div className="home-section">
          <div className="section-title light-title"><h2 id="documents-title">制度文件庫</h2><Link href="/documents">進入文件庫</Link></div>
          <p className="section-lead light-lead">所有文件均屬草案，尚未生效，亦未獲校方認可。</p>
          <div className="document-table">
            {documents.map((document) => (
              <article key={document.title}>
                <span className="status-tag light-tag">草案</span>
                <h3>《{document.title}（草案）》</h3>
                <p>{document.note}</p>
                <strong>{document.chapters}章・{document.articles}條</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section" aria-labelledby="team-title">
        <div className="section-title"><h2 id="team-title">候選團隊</h2><Link href="/team">團隊名單</Link></div>
        <p className="section-lead">候選團隊仍在籌備階段，未全部確認；待定職位如實標示。</p>
        <div className="table-wrap">
          <table>
            <thead><tr><th>職位</th><th>所屬機關</th><th>姓名</th><th>狀態</th></tr></thead>
            <tbody>{team.map((member) => <tr key={member.role}><th scope="row">{member.role}</th><td>{member.organ}</td><td>{member.names}</td><td>{member.names === "待定" ? "待定" : "籌備中／待確認"}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </>
  );
}
