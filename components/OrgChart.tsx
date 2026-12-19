interface OrgUnit {
  name: string;
  text: string;
}

interface OrganBranch {
  name: string;
  role: string;
  leaders: string;
  units: OrgUnit[];
  note?: string;
  tag?: string;
}

const branches: OrganBranch[] = [
  {
    name: "學生行政機關",
    role: "執行與施政",
    leaders: "行政首長、副行政首長、行政會議",
    units: [
      { name: "行政及秘書組", text: "原行政組／文書：日常文書、會議、檔案及行政支援。" },
      { name: "美術組", text: "視覺設計、海報及活動美術製作。" },
      { name: "財政組", text: "預算、收支記錄、財政報告及資源管理。" },
      { name: "宣傳組", text: "政策公布、宣傳渠道及公共關係。" },
      { name: "福利組", text: "學生福利意見收集、校園生活改善及福利活動。" },
    ],
  },
  {
    name: "學生立法機關",
    role: "議事與立規",
    leaders: "議長、副議長、全體議員",
    units: [
      { name: "立法機關秘書處", text: "議案登記、會議安排、紀錄及決議公布，不隸屬行政機關。" },
      { name: "議事及制度委員會", text: "研究議事規則、自治制度及內部規程修訂。" },
      { name: "行政監督委員會", text: "審議施政報告、政策執行及行政質詢。" },
      { name: "財政及公共帳目委員會", text: "審議預算、財政報告及公共資源使用。" },
      { name: "學生權益及福利委員會", text: "研究學生權益、福利及校園公共政策。" },
      { name: "學生請願及公民參與委員會", text: "受理學生議案、聯署、請願及公民參與事項。" },
      { name: "專責委員會", text: "按需要設立，研究特定政策或制度事項。" },
    ],
  },
  {
    name: "學生司法機關",
    role: "審理與保障",
    leaders: "首席司法官、司法成員",
    units: [
      { name: "原審司法審理庭", text: "審理自治制度爭議、機關權限爭議及學生申訴。" },
      { name: "上訴司法審理庭", text: "由未參與原審的司法成員審理上訴案件。" },
      { name: "憲法法庭", text: "司法機關內的司法審理庭，負責受理釋憲申請。" },
      { name: "司法秘書處", text: "案件登記、文件保存、聆訊安排及裁決通知。" },
      { name: "學生權利組", text: "學生權利保障及申訴支援；不得干預審理裁決，協助過案件的相關人員須迴避該案審理。" },
    ],
  },
  {
    name: "獨立監察機關",
    role: "監察與問責",
    leaders: "監察主任、副監察主任、監察成員（五名，全校直選）、監察會議",
    units: [
      { name: "調查組", text: "調查涉嫌失職、濫權、利益衝突或程序不公事項。" },
      { name: "財政審查組", text: "審查自治組織財政運用及公共資源使用。" },
      { name: "專責工作組", text: "按監察會議決議處理專責監察事項。" },
      { name: "秘書處", text: "投訴登記、文件保存、會議安排及報告公布支援。" },
    ],
  },
];

export default function OrgChart() {
  return (
    <section className="org-chart-wrap" id="org-chart" aria-labelledby="org-chart-title">
      <div className="org-chart-heading">
        <h2 id="org-chart-title">組織架構圖</h2>
        <span className="status-tag">制度草案</span>
      </div>
      <p className="org-chart-lead">
        方案B「三權分立＋獨立監察型」：全體學生以選舉、聯署、公民投票及議案提供民主授權；行政、立法、司法及獨立監察四個機關分工制衡。以下屬制度草案架構，尚未生效，亦未獲校方認可。
      </p>

      <div className="org-tree">
        <div className="org-node org-node-top">
          <strong>全體學生</strong>
          <span>民主授權・選舉・聯署・公民投票・議案</span>
        </div>
        <div className="org-node org-node-root">
          <strong>學生自治組織</strong>
          <span>基督教聖約教會堅樂中學</span>
        </div>
        <div className="org-grid">
          {branches.map((branch) => (
            <article className="org-branch" key={branch.name}>
              <header>
                <p>{branch.role}{branch.tag && <> <span className="status-tag">{branch.tag}</span></>}</p>
                <h3>{branch.name}</h3>
                <span>{branch.leaders}</span>
              </header>
              <ul>
                {branch.units.map((unit) => (
                  <li key={unit.name}>
                    <strong>{unit.name}</strong>
                    <span>{unit.text}</span>
                  </li>
                ))}
              </ul>
              {branch.note && <p className="org-branch-note">{branch.note}</p>}
            </article>
          ))}
        </div>
        <div className="org-node org-node-concept">
          <p><span className="status-tag">構想</span></p>
          <strong>堅樂中學評議委員會</strong>
          <span>學生代表會、全體學生及校方各5名，共15人；處理指引解釋及申訴。此為政綱構想，尚未設立，未列入現有七份制度草案。</span>
        </div>
      </div>
    </section>
  );
}
