import knowledge from "@/content/knowledge.json";

export type LawCategory =
  | "自治制度"
  | "組織章程"
  | "行政機關"
  | "立法機關"
  | "司法機關"
  | "獨立監察機關"
  | "選舉及公民參與"
  | "學生法例";

export type LawStatus = "草案" | "現行有效" | "已廢止";

export interface LawArticle {
  id: string;
  chapter: string;
  section: string;
  text: string;
}

export interface LawRecord {
  id: string;
  title: string;
  category: LawCategory;
  status: LawStatus;
  chapters: number;
  articlesCount: number;
  promulgationDate: string;
  effectiveDate: string;
  enactedBy: string;
  history: string[];
  summary: string;
  articles: LawArticle[];
}

interface KnowledgeChunk {
  id: string;
  source: string;
  section: string;
  chapter: string;
  text: string;
}

const registry: Array<Omit<LawRecord, "articles"> & { source: string }> = [
  {
    id: "student-autonomy-system",
    source: "《學生自治制度（草案）》",
    title: "基督教聖約教會堅樂中學學生自治制度（草案）",
    category: "自治制度",
    status: "草案",
    chapters: 13,
    articlesCount: 63,
    promulgationDate: "待最終確認版本列明",
    effectiveDate: "待最終確認版本列明",
    enactedBy: "候選內閣籌備草案",
    history: ["制度總綱草案；已加入學生立法優先、覆核及釋憲修訂補充條文。"],
    summary: "建立民主、法治、公開、問責及權力制衡的校園學生自治制度，採三權分立加獨立監察架構。",
  },
  {
    id: "student-autonomy-charter",
    source: "《學生自治組織基本章程（草案）》",
    title: "基督教聖約教會堅樂中學學生自治組織基本章程（草案）",
    category: "組織章程",
    status: "草案",
    chapters: 15,
    articlesCount: 85,
    promulgationDate: "待最終確認版本列明",
    effectiveDate: "待最終確認版本列明",
    enactedBy: "候選內閣籌備草案",
    history: ["核心組織章程草案；已加入學生立法優先、覆核及釋憲修訂補充條文。"],
    summary: "訂明學生自治組織的基本架構、機關關係、權利義務及問責原則。",
  },
  {
    id: "student-executive-regulation",
    source: "《學生行政機關組織規程（草案）》",
    title: "基督教聖約教會堅樂中學學生行政機關組織規程（草案）",
    category: "行政機關",
    status: "草案",
    chapters: 16,
    articlesCount: 92,
    promulgationDate: "待最終確認版本列明",
    effectiveDate: "待最終確認版本列明",
    enactedBy: "候選內閣籌備草案",
    history: ["行政機關組織及問責草案；已加入學生立法優先、覆核及釋憲修訂補充條文。"],
    summary: "訂明學生行政機關的組織、職權、施政、預算執行及問責安排。",
  },
  {
    id: "student-legislature-rules",
    source: "《學生立法機關議事規則（草案）》",
    title: "基督教聖約教會堅樂中學學生立法機關議事規則（草案）",
    category: "立法機關",
    status: "草案",
    chapters: 16,
    articlesCount: 115,
    promulgationDate: "待最終確認版本列明",
    effectiveDate: "待最終確認版本列明",
    enactedBy: "候選內閣籌備草案",
    history: ["議事、立規及監督草案；已加入學生立法優先、覆核及釋憲修訂補充條文。", "第八十三條常設委員會清單新增評議委員會及學生儀容評議委員會，並增補第八十三條之一至之三（共115條）。"],
    summary: "訂明學生立法機關的議事、提案、審議、表決、預算審查及監督程序。",
  },
  {
    id: "student-judiciary-regulation",
    source: "《學生司法機關組織規程（草案）》",
    title: "基督教聖約教會堅樂中學學生司法機關組織規程（草案）",
    category: "司法機關",
    status: "草案",
    chapters: 16,
    articlesCount: 108,
    promulgationDate: "待最終確認版本列明",
    effectiveDate: "待最終確認版本列明",
    enactedBy: "候選內閣籌備草案",
    history: ["司法獨立及申訴程序草案；已加入學生立法優先、覆核及釋憲修訂補充條文。"],
    summary: "訂明學生司法機關、憲法法庭審理庭、法案覆核、釋憲及申訴程序。",
  },
  {
    id: "student-election-participation-regulation",
    source: "《學生選舉及公民參與規程（草案）》",
    title: "基督教聖約教會堅樂中學學生選舉及公民參與規程（草案）",
    category: "選舉及公民參與",
    status: "草案",
    chapters: 16,
    articlesCount: 141,
    promulgationDate: "待最終確認版本列明",
    effectiveDate: "待最終確認版本列明",
    enactedBy: "候選內閣籌備草案",
    history: ["選舉、聯署及公民投票草案；已加入學生立法優先、覆核及釋憲修訂補充條文。"],
    summary: "訂明學生選舉、聯署、公民投票、罷免及各類民主參與門檻與程序。",
  },
  {
    id: "student-supervision-regulation",
    source: "《學生獨立監察機關組織規程（草案）》",
    title: "基督教聖約教會堅樂中學學生獨立監察機關組織規程（草案）",
    category: "獨立監察機關",
    status: "草案",
    chapters: 16,
    articlesCount: 99,
    promulgationDate: "待最終確認版本列明",
    effectiveDate: "待最終確認版本列明",
    enactedBy: "候選內閣籌備草案",
    history: ["獨立監察機關組織規程草案；已加入學生立法優先、覆核及釋憲修訂補充條文。"],
    summary: "訂明學生獨立監察機關的組織、監察成員產生、投訴受理、調查、財政審查及報告跟進程序。",
  },
];

/**
 * 將來經學生立法機關或學生公投通過的法例，只需在此加入一筆 LawRecord，
 * 即會自動出現在法規列表、全文檢索、法規頁及智能查詢知識來源。
 * articles 每項須提供 id（錨點）、chapter、section、text。
 */
export const futureLaws: LawRecord[] = [];

const chunks = knowledge as KnowledgeChunk[];

export const laws: LawRecord[] = [
  ...registry.map(({ source, ...record }) => ({
    ...record,
    articles: chunks
      .filter((chunk) => chunk.source === source)
      .map((chunk, index) => ({
        id: `article-${index + 1}`,
        chapter: chunk.chapter || "文件說明",
        section: chunk.section,
        text: chunk.text,
      })),
  })),
  ...futureLaws,
];

export const lawCategories: LawCategory[] = [
  "自治制度",
  "組織章程",
  "行政機關",
  "立法機關",
  "司法機關",
  "獨立監察機關",
  "選舉及公民參與",
  "學生法例",
];

export const lawStatuses: LawStatus[] = ["草案", "現行有效", "已廢止"];

export function getLaw(id: string) {
  return laws.find((law) => law.id === id);
}

export interface LawKnowledgeChunk {
  id: string;
  source: string;
  section: string;
  chapter: string;
  text: string;
  href: string;
}

export const lawKnowledgeChunks: LawKnowledgeChunk[] = laws.flatMap((law) =>
  law.articles.map((article) => ({
    id: `${law.id}-${article.id}`,
    source: `《${law.title.replace(/^基督教聖約教會堅樂中學/, "")}》`,
    section: article.section,
    chapter: article.chapter,
    text: article.text,
    href: `/laws/${law.id}#${article.id}`,
  })),
);
