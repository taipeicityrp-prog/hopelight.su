import Link from "next/link";
import { documents, organs, policies, reformSteps, site, team } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-rays" aria-hidden="true" />
        <div className="hero-inner">
          <p className="eyebrow light">基督教聖約教會堅樂中學</p>
          <p className="hero-kicker">第28屆學生代表會候選內閣</p>
          <h1>{site.name}</h1>
          <p className="hero-statement">{site.statement}</p>
          <p className="hero-intro">{site.intro}</p>
          <div className="hero-actions">
            <Link className="button primary" href="/platform">
              了解核心政綱
            </Link>
            <Link className="button ghost" href="/student-autonomy">
              查看自治架構
            </Link>
          </div>
          <dl className="hero-stats" aria-label="政綱重點">
            <div>
              <dt>4</dt>
              <dd>項核心政策</dd>
            </div>
            <div>
              <dt>6</dt>
              <dd>份制度草案</dd>
            </div>
            <div>
              <dt>50%</dt>
              <dd>全校聯署門檻</dd>
            </div>
            <div>
              <dt>15</dt>
              <dd>人評議委員會構想</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="policies-title">
        <div className="section-heading">
          <p className="eyebrow">核心政綱</p>
          <h2 id="policies-title">改革不應只靠口號，必須有制度承載</h2>
          <p>
            我們將校園生活指引改革、學生民主確認、自治制度建設及權益保障連成一套完整方案，讓意見收集、決策、執行、審理與監察各有其位。
          </p>
        </div>
        <div className="policy-grid">
          {policies.map((policy) => (
            <article className="policy-card" key={policy.number}>
              <div className="card-topline">
                <span>{policy.number}</span>
                <span className="status-badge">{policy.status}</span>
              </div>
              <h3>{policy.title}</h3>
              <p>{policy.summary}</p>
              <ul>
                {policy.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Link href={policy.href}>進一步了解 →</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section tinted" aria-labelledby="reform-title">
        <div className="split-heading">
          <div>
            <p className="eyebrow">校園生活指引改革</p>
            <h2 id="reform-title">由收集意見，到正式提出落實</h2>
          </div>
          <p>
            條文模糊及執行標準不一致，應該透過公開程序處理。每一項修訂都應交代內容與理由，再由全校學生確認支持。
          </p>
        </div>
        <ol className="timeline">
          {reformSteps.map((step) => (
            <li key={step.phase}>
              <span>{step.phase}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="notice">
          按本內閣制度草案，經立法機關或學生公投通過的立法如與校規抵觸，抵觸部分全部無效；立法機關及學生公投可直接修改校規，或立法令校規無效。此制度尚未生效。
        </p>
      </section>

      <section className="section" aria-labelledby="autonomy-title">
        <div className="section-heading centred">
          <p className="eyebrow">方案B：三權分立＋獨立監察</p>
          <h2 id="autonomy-title">四個機關，各司其職，互相制衡</h2>
          <p>學校是社會的縮影。學生自治不應集中於單一組織，而應以分權、公開及問責建立公信力。</p>
        </div>
        <div className="organ-diagram">
          <div className="students-node">
            <strong>全體學生</strong>
            <span>民主授權・聯署・公投・議案</span>
          </div>
          <div className="organ-grid">
            {organs.map((organ) => (
              <article key={organ.name}>
                <p>{organ.role}</p>
                <h3>{organ.name}</h3>
                <span>{organ.text}</span>
              </article>
            ))}
          </div>
          <p className="diagram-note">權力分立・公開問責・依法自治・保障權利</p>
          <p className="diagram-note">
            任何人士可申請覆核法案；覆核未獲通過後，如指稱違反《聯合國兒童權利公約》或《學生自治制度》，可向司法機關內的憲法法庭申請釋憲。
          </p>
        </div>

        <div className="review-panel">
          <div>
            <p className="eyebrow">評議及權益保障構想</p>
            <h3>堅樂中學評議委員會</h3>
            <p>
              構想由學生代表會、全體學生及校方各派5名代表組成，共15人，處理《校園生活指引》解釋及申訴。涉及校方正式紀律覆核，必須以校方認可及授權為前提。
            </p>
          </div>
          <div className="review-counts" aria-label="評議委員會組成">
            <div><strong>5</strong><span>學生代表會</span></div>
            <div><strong>5</strong><span>全體學生</span></div>
            <div><strong>5</strong><span>校方</span></div>
          </div>
        </div>
      </section>

      <section className="section dark" aria-labelledby="documents-title">
        <div className="split-heading light-heading">
          <div>
            <p className="eyebrow light">制度文件庫</p>
            <h2 id="documents-title">六份草案，完整公開</h2>
          </div>
          <p>所有文件均屬草案，尚未生效，亦未獲校方認可。網站將標示每份文件的狀態、章節及條文數目。</p>
        </div>
        <div className="document-list">
          {documents.map((document) => (
            <article key={document.title}>
              <div>
                <span className="status-badge dark-badge">草案</span>
                <h3>《{document.title}（草案）》</h3>
                <p>{document.note}</p>
              </div>
              <p className="document-meta">
                {document.chapters}章・{document.articles}條
              </p>
            </article>
          ))}
        </div>
        <Link className="button primary" href="/documents">
          進入制度文件庫
        </Link>
      </section>

      <section className="section" aria-labelledby="team-title">
        <div className="split-heading">
          <div>
            <p className="eyebrow">候選團隊</p>
            <h2 id="team-title">籌備中的團隊名單</h2>
          </div>
          <p>候選團隊仍在籌備階段，未全部確認。以下按現階段分工列出，待定職位如實標示，不宣稱全體已正式加入。</p>
        </div>
        <div className="team-grid">
          {team.map((member) => (
            <article key={member.role}>
              <p>{member.role}</p>
              <h3>{member.names}</h3>
              <span>{member.names === "待定" ? "待定" : "籌備中／待確認"}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="participation-cta">
        <div>
          <p className="eyebrow light">公民參與</p>
          <h2>校園事務，應由學生共同參與</h2>
          <p>意見收集、聯署、公民投票及學生議案，是讓學生意見進入正式程序的重要途徑。</p>
        </div>
        <Link className="button primary" href="/participation">
          了解參與方式
        </Link>
      </section>
    </>
  );
}
