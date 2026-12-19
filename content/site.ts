export const site = {
  name: "希望之光",
  organisation: "基督教聖約教會堅樂中學第28屆學生代表會候選內閣",
  school: "基督教聖約教會堅樂中學",
  statement: "讓學生意見有制度，讓校園改革有依據。",
  intro:
    "我們主張以公開、民主及可問責的制度，改革《校園生活指引》，並建立權力分立、互相制衡的學生自治制度，讓每一位同學的意見都能被聽見、被整理、被正式回應。",
};

export const navigation = [
  { label: "首頁", href: "/" },
  { label: "關於我們", href: "/about" },
  { label: "候選團隊", href: "/team" },
  { label: "政綱總覽", href: "/platform" },
  { label: "指引改革", href: "/guideline-reform" },
  { label: "學生自治", href: "/student-autonomy" },
  { label: "制度文件庫", href: "/documents" },
  { label: "公民參與", href: "/participation" },
  { label: "最新消息", href: "/news" },
  { label: "會長信箱", href: "/mailbox" },
  { label: "聯絡我們", href: "/contact" },
];

export const policies = [
  {
    number: "01",
    status: "核心政綱",
    title: "校園生活指引改革",
    summary:
      "收集全校學生對現行《校園生活指引》的修改、刪除、補充及釐清意見，整理成有理由、有依據的修訂版本。",
    points: ["當選後一星期內展開意見收集", "一個月內整理並提出修訂版", "公開修訂內容及理由"],
    href: "/guideline-reform",
  },
  {
    number: "02",
    status: "核心政綱",
    title: "全校聯署公決",
    summary:
      "透過全校聯署確認學生對修訂版的支持。有效聯署達全校學生50%或以上，即代表取得全校過半數學生支持。",
    points: ["公開公布聯署結果", "可直接修改校規", "抵觸部分全部無效"],
    href: "/participation",
  },
  {
    number: "03",
    status: "制度草案",
    title: "學生自治制度",
    summary:
      "學校是社會的縮影。我們提出方案B「三權分立＋獨立監察型」，設立行政、立法、司法及獨立監察四個機關。",
    points: ["權力分立，互相制衡", "憲法法庭屬司法審理庭", "任何人士可申請覆核法案"],
    href: "/student-autonomy",
  },
  {
    number: "04",
    status: "政綱構想",
    title: "評議及權益保障",
    summary:
      "將會設立堅樂中學評議委員會，轄下學生立法機關，由學生代表會、全體學生及校方各派5名代表組成，共15人，負責指引詮釋、投訴及申訴評議；另設學生儀容評議委員會，委員由學生議員擔任。",
    points: ["轄下立法機關，三方各5名共15人", "指引詮釋、投訴及申訴評議", "學生儀容評議委員會由學生議員擔任委員"],
    href: "/student-autonomy",
  },
];

export const reformSteps = [
  {
    phase: "第一步",
    title: "全校收集意見",
    text: "當選後一星期內展開收集，讓同學就條文提出修改、刪除、補充或釐清意見。",
  },
  {
    phase: "第二步",
    title: "整理修訂版本",
    text: "當選後一個月內整理意見，提出修訂版，並逐項公開修訂內容及理由。",
  },
  {
    phase: "第三步",
    title: "全校聯署確認",
    text: "有效聯署達全校學生50%或以上，確認修訂版取得全校過半數學生支持。",
  },
  {
    phase: "第四步",
    title: "直接修訂及落實",
    text: "公布結果後，立法機關或學生公投可直接修改校規，或立法令抵觸部分全部無效，並設立合理過渡安排。",
  },
];

export const organs = [
  {
    name: "學生行政機關",
    role: "執行與施政",
    text: "推動政策、執行有效決議、處理日常行政，並代表學生向校方提出意見。",
  },
  {
    name: "學生立法機關",
    role: "議事與立規",
    text: "審議議案、制定自治制度、審查預算，並監督行政機關施政。",
  },
  {
    name: "學生司法機關",
    role: "審理與保障",
    text: "獨立解釋自治制度、處理機關權限爭議及學生申訴；其憲法法庭審理庭負責釋憲。",
  },
  {
    name: "獨立監察機關",
    role: "監察與問責",
    text: "獨立監察各機關履職及操守，調查失當行為並公開監察結果。",
  },
];

export const documents = [
  { title: "學生自治制度", chapters: 13, articles: 63, note: "制度總綱草案" },
  { title: "學生自治組織基本章程", chapters: 15, articles: 85, note: "核心組織章程草案" },
  { title: "學生行政機關組織規程", chapters: 16, articles: 92, note: "行政機關組織及問責草案" },
  { title: "學生立法機關議事規則", chapters: 16, articles: 115, note: "議事、立規及監督草案" },
  { title: "學生司法機關組織規程", chapters: 16, articles: 108, note: "司法獨立及申訴程序草案" },
  { title: "學生選舉及公民參與規程", chapters: 16, articles: 141, note: "選舉、聯署及公民投票草案" },
  { title: "學生獨立監察機關組織規程", chapters: 16, articles: 99, note: "獨立監察、調查及財政審查草案" },
];

export const team = [
  { role: "主席", organ: "行政機關", names: "范信浠" },
  { role: "副主席", organ: "行政機關", names: "周儷庭、香梓軒" },
  { role: "秘書長", organ: "行政機關", names: "姚雅曦" },
  { role: "行政組組長／文書", organ: "行政機關", names: "待定" },
  { role: "美術組組長", organ: "行政機關", names: "陳天兒、梁榮俊" },
  { role: "財政組組長", organ: "行政機關", names: "梁竣然" },
  { role: "宣傳組組長", organ: "行政機關", names: "周展楠、黎慧儀" },
  { role: "福利組組長", organ: "行政機關", names: "待定" },
  { role: "學生權利組組長", organ: "司法機關", names: "溫柏豪" },
];

export const plannedPages: Record<
  string,
  { title: string; status: string; summary: string; items: string[] }
> = {
  about: {
    title: "關於我們",
    status: "籌備中",
    summary: "介紹「希望之光」的參選理念、價值及推動制度改革的原因。",
    items: ["內閣理念", "參選背景", "核心價值", "改革方向"],
  },
  team: {
    title: "候選團隊",
    status: "籌備中／未全部確認",
    summary: "候選團隊仍在籌備階段，本頁將按確認進度更新成員及職位資料。",
    items: ["主席及副主席", "秘書長", "各組組長", "待定職位"],
  },
  platform: {
    title: "政綱總覽",
    status: "核心政綱",
    summary: "集中介紹校園生活指引改革、全校聯署公決、學生自治制度及評議權益保障。",
    items: ["指引改革", "聯署公決", "學生自治", "評議委員會（草案訂明／將會設立）"],
  },
  "guideline-reform": {
    title: "校園生活指引改革",
    status: "核心政綱",
    summary: "說明意見收集、修訂整理、公開理由及全校聯署確認的完整流程。",
    items: ["修改／刪除／補充／釐清", "一星期展開收集", "一個月提出修訂版", "50%聯署門檻"],
  },
  "student-autonomy": {
    title: "學生自治制度",
    status: "制度草案",
    summary: "以圖像化方式介紹行政、立法、司法及獨立監察四個機關的權力分立與制衡。",
    items: ["四機關架構", "權力制衡", "公開問責", "評議委員會（草案訂明／將會設立）"],
  },
  documents: {
    title: "制度文件庫",
    status: "全部屬草案",
    summary: "列出七份已籌備制度文件的版本狀態、章節、條文數目及說明。",
    items: documents.map((document) => `《${document.title}（草案）》`),
  },
  participation: {
    title: "公民參與",
    status: "制度設計中",
    summary: "介紹意見收集、聯署、公民投票及學生議案的參與方式與核實原則。",
    items: ["意見收集", "全校聯署", "公民投票", "學生議案"],
  },
  news: {
    title: "最新消息",
    status: "待公布",
    summary: "競選公布、政綱更新及制度文件修訂紀錄將於正式公布後在此更新。",
    items: ["競選公布", "政綱更新", "文件修訂紀錄"],
  },
  contact: {
    title: "聯絡我們",
    status: "待確認",
    summary: "正式聯絡方法將於內閣確認後公布，本網站不會公開未經確認的私人聯絡資料。",
    items: ["正式電郵", "社交平台", "意見查詢"],
  },
};

export interface PageSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
}

export interface PageDetail {
  title: string;
  status: string;
  summary: string;
  sections: PageSection[];
  related: { label: string; href: string }[];
}

export const pageDetails: Record<string, PageDetail> = {
  about: {
    title: "關於我們",
    status: "候選內閣",
    summary: "「希望之光」為基督教聖約教會堅樂中學第28屆學生代表會候選內閣，主張以公開、民主及可問責的制度處理校園事務。",
    sections: [
      { heading: "參選理念", paragraphs: ["學校是社會的縮影。學生每天面對的校園規則、申訴渠道及決策程序，正是認識民主、法治與公共責任的起點。我們認為，學生意見不應只停留在零散反映，而應有清楚程序收集、整理、表決、執行及覆核。", "本內閣以校園生活指引改革為切入點，同時提出學生自治制度草案，讓意見收集、決策、執行、審理與監察各有其位，權力互相制衡。"] },
      { heading: "核心價值", table: { headers: ["價值", "具體意思"], rows: [["公開", "修訂內容、理由、聯署結果及監察結果應公開公布。"], ["民主", "重大修訂須取得全校學生過半數支持確認。"], ["問責", "各機關須交代決定依據，並接受監督與覆核。"], ["制衡", "行政、立法、司法及獨立監察分工，不把權力集中於單一組織。"], ["保障權利", "法案覆核及釋憲程序保障學生權利與制度秩序。"]] } },
      { heading: "工作方向", bullets: ["當選後一星期內展開《校園生活指引》意見收集。", "一個月內整理意見，提出附理由的修訂版。", "以全校聯署確認學生支持，門檻為有效聯署達全校學生50%或以上。", "推動方案B「三權分立＋獨立監察型」學生自治制度。", "設立轄下立法機關的15人評議委員會及學生儀容評議委員會，處理指引詮釋、投訴申訴及儀容爭議評議。"] },
      { heading: "資料狀態說明", paragraphs: ["本網站為候選內閣宣傳網站，並非校方官方網站。網站所載制度文件均屬草案，尚未生效，亦未獲校方認可；候選團隊仍在籌備，未全部確認。"] },
    ],
    related: [{ label: "政綱總覽", href: "/platform" }, { label: "候選團隊", href: "/team" }, { label: "智能查詢", href: "/assistant" }],
  },
  team: {
    title: "候選團隊",
    status: "籌備中／未全部確認",
    summary: "候選團隊仍在籌備階段。以下按現階段分工列出，待定職位如實標示，不宣稱全體已正式加入。",
    sections: [
      { heading: "現階段分工", table: { headers: ["職位", "所屬機關", "姓名", "狀態"], rows: team.map((member) => [member.role, member.organ, member.names, member.names === "待定" ? "待定" : "籌備中／待確認"]) } },
      { heading: "團隊籌備原則", bullets: ["未確認成員不列作已正式加入。", "行政組組長／文書及福利組組長現為待定。", "成員資料、相片及正式介紹將於確認後更新。", "網站不會公開未經確認的私人聯絡資料。"] },
    ],
    related: [{ label: "關於我們", href: "/about" }, { label: "聯絡我們", href: "/contact" }],
  },
  platform: {
    title: "政綱總覽",
    status: "核心政綱",
    summary: "四項政策互相連接：先收集及整理學生意見，再以民主程序確認，並以分權制度執行、審理及監察。",
    sections: [
      { heading: "四項核心政策", table: { headers: ["編號", "政策", "狀態", "重點"], rows: policies.map((policy) => [policy.number, policy.title, policy.status, policy.points.join("；")]) } },
      ...policies.map((policy) => ({ heading: policy.title, paragraphs: [policy.summary], bullets: policy.points })),
      { heading: "政策之間的關係", paragraphs: ["指引改革處理同學最直接面對的校園規則；全校聯署公決提供民主確認；學生自治制度建立長遠的權力分立與制衡；轄下立法機關的評議委員會則補充指引詮釋及申訴渠道。四者共同構成一套可公開檢視的制度方案。"] },
    ],
    related: [{ label: "指引改革", href: "/guideline-reform" }, { label: "學生自治", href: "/student-autonomy" }, { label: "制度文件庫", href: "/documents" }],
  },
  "guideline-reform": {
    title: "校園生活指引改革",
    status: "核心政綱",
    summary: "收集全校學生對現行《校園生活指引》的意見，整理成有理由、有依據的修訂版本，再交由全校學生確認支持。",
    sections: [
      { heading: "改革範圍", paragraphs: ["同學可就現行條文提出修改、刪除、補充或釐清意見。改革目標是減少條文模糊及執行標準不一致，讓同學清楚知道規則內容、適用情況及處理程序。"], bullets: ["修改：調整不合時宜或表述不清的條文。", "刪除：移除不必要或重複的規定。", "補充：填補現行指引未有交代的情況。", "釐清：說明條文意思、適用範圍及執行標準。"] },
      { heading: "推行時間表", table: { headers: ["階段", "工作", "時間／門檻"], rows: [["第一步", "全校收集意見", "當選後一星期內展開"], ["第二步", "整理修訂版本並公開理由", "當選後一個月內提出"], ["第三步", "全校聯署確認", "有效聯署達全校學生50%或以上"], ["第四步", "公布結果及落實修訂", "設立合理過渡安排"]] } },
      { heading: "公開原則", bullets: ["逐項公開修訂內容及理由。", "公開公布聯署結果。", "修訂版應讓同學能對照現行條文理解改動。", "落實時設立合理過渡安排，避免同學無所適從。"] },
      { heading: "與學生立法的關係", paragraphs: ["按本內閣制度草案，經學生立法機關或學生公投通過的立法如與校規抵觸，抵觸部分全部無效；立法機關及學生公投可直接修改校規，或立法令校規無效。此制度屬草案，尚未生效。"] },
    ],
    related: [{ label: "公民參與", href: "/participation" }, { label: "政綱總覽", href: "/platform" }, { label: "智能查詢", href: "/assistant" }],
  },
  "student-autonomy": {
    title: "學生自治制度",
    status: "制度草案",
    summary: "方案B「三權分立＋獨立監察型」設立行政、立法、司法及獨立監察四個機關，以分權、公開及問責建立學生自治秩序。",
    sections: [
      { heading: "四個機關", table: { headers: ["機關", "職能", "主要工作"], rows: organs.map((organ) => [organ.name, organ.role, organ.text]) } },
      { heading: "權力制衡", bullets: ["立法機關審議議案、制定自治制度、審查預算及監督行政機關。", "行政機關執行有效決議並處理日常行政。", "司法機關獨立解釋制度、處理權限爭議及學生申訴。", "獨立監察機關監察履職及操守，調查失當行為並公開結果。", "全體學生透過選舉、聯署、公投及議案提供民主授權。"] },
      { heading: "法案覆核及釋憲", paragraphs: ["憲法法庭為學生司法機關內的司法審理庭，並非第五個機關。任何人士均可就立法機關或公民投票通過的法案提出覆核；覆核未獲通過後，如指稱法案違反《聯合國兒童權利公約》或《學生自治制度》，可向憲法法庭申請釋憲。", "就校規與學生立法抵觸事宜，唯獨校方可無須先經覆核而直接向憲法法庭申請釋憲。經立法機關或學生公投通過的立法如與校規抵觸，抵觸部分全部無效；立法機關及學生公投可直接修改校規，或立法令校規無效。以上均屬制度草案內容，尚未生效。"] },
      { heading: "評議委員會（草案訂明／將會設立）", paragraphs: ["將會設立堅樂中學評議委員會，轄下學生立法機關，由學生代表會、全體學生及校方各派5名代表組成，共15人，負責《校園生活指引》詮釋、投訴及申訴評議。涉及校方正式紀律覆核，必須以校方認可及授權為前提。已列入《學生立法機關議事規則（草案）》第八十三條之一至之三，屬草案，尚未生效。"] },
      { heading: "學生儀容評議委員會（草案訂明／將會設立）", paragraphs: ["將會設立學生儀容評議委員會，同樣轄下學生立法機關，委員由學生議員擔任，就學生儀容相關指引及爭議作評議。職能細節由相關規程訂明；已列入《學生立法機關議事規則（草案）》第八十三條之一至之三，屬草案，尚未生效。"] },
    ],
    related: [{ label: "制度文件庫", href: "/documents" }, { label: "公民參與", href: "/participation" }, { label: "智能查詢", href: "/assistant" }],
  },
  documents: {
    title: "制度文件庫",
    status: "全部屬草案",
    summary: "七份制度文件已完成籌備草案。所有文件尚未生效，亦未獲校方認可；全文已收錄於獨立的「堅樂中學學生法規資料庫」，可逐章逐條查閱及檢索。",
    sections: [
      { heading: "文件一覽", table: { headers: ["文件", "狀態", "規模", "內容"], rows: documents.map((document) => [`《${document.title}（草案）》`, "草案", `${document.chapters}章・${document.articles}條`, document.note]) } },
      { heading: "共同修訂原則", bullets: ["經立法機關或學生公投通過的立法如與校規抵觸，抵觸部分全部無效。", "立法機關及學生公投可直接修改校規，或立法令校規無效。", "任何人士可申請覆核法案；覆核未獲通過後，可按《聯合國兒童權利公約》或《學生自治制度》申請釋憲。", "憲法法庭屬學生司法機關內的司法審理庭。", "校方就校規抵觸可無須先經覆核而直接申請釋憲。"] },
      { heading: "查閱方法", paragraphs: ["請進入獨立的「堅樂中學學生法規資料庫」（/laws）查閱七份草案全文。資料庫提供關鍵詞檢索、類別及狀態篩選、章節目錄、逐條錨點及列印友善版面；將來經學生立法機關或學生公投通過的法例亦會加入同一資料庫。", "如想以問題形式查詢，亦可使用智能查詢。系統會先在七份草案及網站政綱資料中檢索，並列出答案來源及法規條文連結。"] },
    ],
    related: [{ label: "進入學生法規資料庫", href: "/laws" }, { label: "智能查詢", href: "/assistant" }, { label: "學生自治", href: "/student-autonomy" }],
  },
  participation: {
    title: "公民參與",
    status: "制度設計中",
    summary: "意見收集、聯署、公民投票及學生議案，讓學生意見由反映進入正式程序，並接受公開檢視。",
    sections: [
      { heading: "參與途徑", table: { headers: ["途徑", "用途", "現況"], rows: [["意見收集", "就《校園生活指引》提出修改、刪除、補充或釐清意見", "當選後一星期內展開"], ["全校聯署", "確認修訂版取得全校過半數學生支持", "有效聯署門檻50%或以上"], ["公民投票", "就重大事項由全體學生直接表決", "制度草案"], ["學生議案", "把學生關注事項提交正式審議", "制度草案"], ["法案覆核", "任何人士可就通過的法案提出覆核", "制度草案"]] } },
      { heading: "聯署原則", bullets: ["有效聯署達全校學生50%或以上，代表取得全校過半數學生支持。", "聯署結果應公開公布。", "正式收集前須訂明學生總數基準、身份核實、防止重複、個人資料保存及公開點算安排。", "在核實及私隱安排未完成前，本網站不會收集聯署個人資料。"] },
      { heading: "覆核與釋憲", paragraphs: ["任何人士均可就立法機關或公民投票通過的法案提出覆核。覆核未獲通過後，如指稱法案違反《聯合國兒童權利公約》或《學生自治制度》，可向司法機關內的憲法法庭申請釋憲。"] },
    ],
    related: [{ label: "指引改革", href: "/guideline-reform" }, { label: "智能查詢", href: "/assistant" }, { label: "聯絡我們", href: "/contact" }],
  },
  news: {
    title: "最新消息",
    status: "籌備公布",
    summary: "競選公布、政綱更新及制度文件修訂紀錄會在此頁集中公布。未有正式公布日期的事項不會虛構日期。",
    sections: [
      { heading: "公布一覽", table: { headers: ["分類", "公布", "狀態"], rows: [["網站", "「希望之光」候選內閣網站及智能查詢投入服務", "已公布"], ["制度文件", "六份學生自治制度草案完成修訂，加入學生立法優先、覆核及釋憲補充條文", "草案"], ["制度文件", "《學生獨立監察機關組織規程（草案）》完成起草，補齊獨立監察機關組織規程", "草案"], ["政綱", "校園生活指引改革、全校聯署公決、學生自治制度及評議權益保障政綱公開", "核心政綱"], ["團隊", "候選團隊仍在籌備，行政組及福利組組長待定", "籌備中"]] } },
      { heading: "更新原則", bullets: ["正式消息會標明分類及狀態。", "制度文件修訂會交代主要改動。", "未確認的團隊、聯絡方法及活動資料不會預先公布。"] },
    ],
    related: [{ label: "政綱總覽", href: "/platform" }, { label: "制度文件庫", href: "/documents" }],
  },
  contact: {
    title: "聯絡我們",
    status: "正式聯絡方式待公布",
    summary: "正式聯絡電郵及社交平台帳戶仍待內閣確認，確認後會在此頁公布。本網站不會公開未經確認的私人聯絡資料。",
    sections: [
      { heading: "現階段查詢方法", paragraphs: ["如需查詢政綱、制度草案、候選團隊或公民參與安排，可先使用智能查詢。系統會檢索網站政綱及七份制度草案，並列出來源。"] },
      { heading: "待公布資料", table: { headers: ["項目", "狀態"], rows: [["正式聯絡電郵", "待公布"], ["社交平台帳戶", "待公布"], ["意見收集渠道", "待公布"], ["聯署收集渠道", "待核實及私隱安排完成後公布"]] } },
      { heading: "私隱提示", paragraphs: ["使用智能查詢時，請勿輸入姓名、班別、學號、電話、電郵或其他個人資料。查詢內容不會由本網站儲存作聯絡用途。"] },
    ],
    related: [{ label: "智能查詢", href: "/assistant" }, { label: "公民參與", href: "/participation" }],
  },
};
