import { NextResponse} from "next/server";
import { getLawKnowledgeChunks } from "@/lib/laws-db";
import { documents, organs, policies, reformSteps, team} from "@/content/site";

export const dynamic = "force-dynamic";

const MAX_MESSAGE_LENGTH = 500;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX = 30;
const GEMINI_TIMEOUT_MS = 30_000;
const DEFAULT_MODEL = "gemini-2.5-flash";
const DEFAULT_BASE_URL = "https://generativelanguage.googleapis.com/v1beta";
const rateLimits = new Map<string, number[]>();

interface Chunk { id: string; source: string; section: string; chapter: string; text: string; href?: string }
interface Source { source: string; section: string; chapter: string; excerpt: string; href?: string }

const siteChunks: Chunk[] = [
...policies.map((policy, index) => ({
id: `site-policy-${index + 1}`,
source: "希望之光政綱總覽",
section: policy.title,
chapter: policy.status,
text: `${policy.summary} 重點：${policy.points.join("；")}。`,
})),
...reformSteps.map((step, index) => ({
id: `site-reform-${index + 1}`,
source: "希望之光校園生活指引改革政綱",
section: `${step.phase}：${step.title}`,
chapter: "核心政綱",
text: step.text,
})),
...organs.map((organ, index) => ({
id: `site-organ-${index + 1}`,
source: "希望之光學生自治制度政綱",
section: organ.name,
chapter: organ.role,
text: organ.text,
})),
{
id: "site-review-committee",
source: "希望之光評議及權益保障政綱",
section: "堅樂中學評議委員會及學生儀容評議委員會（草案訂明／將會設立）",
chapter: "政綱構想",
text: "將會設立堅樂中學評議委員會，轄下學生立法機關，由學生代表會、全體學生及校方各派5名代表組成，共15人，負責《校園生活指引》詮釋、投訴及申訴評議。涉及校方正式紀律覆核，必須以校方認可及授權為前提。另將會設立學生儀容評議委員會，同樣轄下學生立法機關，委員由學生議員擔任，就學生儀容相關指引及爭議作評議，職能細節由相關規程訂明。兩者已列入《學生立法機關議事規則（草案）》第八十三條之一至之三，屬草案，尚未生效。",
},
{
id: "site-team",
source: "希望之光候選團隊名單",
section: "現階段分工",
chapter: "籌備中／未全部確認",
text: `候選團隊仍在籌備，未全部確認。${team.map((member) => `${member.role}：${member.names}`).join("；")}。行政組組長／文書及福利組組長待定。`,
},
{
id: "site-documents",
source: "希望之光制度文件庫",
section: "七份制度草案",
chapter: "全部屬草案",
text: documents.map((document) => `《${document.title}（草案）》${document.chapters}章、${document.articles}條，${document.note}`).join("；") + "。所有文件尚未生效，亦未獲校方認可。",
},
{
id: "site-contact",
source: "希望之光聯絡資料",
section: "聯絡我們",
chapter: "正式聯絡方式待公布",
text: "正式聯絡電郵及社交平台帳戶仍待內閣確認，確認後會在網站聯絡頁公布。現階段可先使用智能查詢查閱政綱及制度草案。",
},
];



const synonyms: Record<string, string[]> = {
"幾多": ["多少", "50%", "百分比", "門檻"],
"幾時": ["何時", "一星期", "一個月", "時間"],
"邊個": ["哪", "機關", "負責"],
"邊度": ["哪裡", "機關"],
"點算": ["抵觸", "無效", "處理"],
"點樣": ["如何", "程序"],
"可唔可以": ["可以", "能否"],
"校規": ["校園生活指引", "學生立法", "抵觸"],
"聯署": ["50%", "全校學生", "有效聯署"],
"憲法法庭": ["司法機關", "司法審理庭", "釋憲"],
"釋憲": ["憲法法庭", "聯合國兒童權利公約", "學生自治制度"],
"覆核": ["任何人士", "法案", "未獲通過"],
"主席": ["范信浠", "候選團隊"],
"團隊": ["候選團隊", "籌備中", "待確認"],
"聯絡": ["正式聯絡方式待公布", "智能查詢"],
};

function normalize(text: string) {
return text.toLowerCase().replace(/[\s，。！？、；：「」『』《》（）()\[\]·・／/\\|_-]/g, "");
}

function queryTerms(question: string) {
const terms = new Set<string>();
const normalized = normalize(question);
for (let index = 0; index < normalized.length - 1; index += 1) {
terms.add(normalized.slice(index, index + 2));
}
for (const [word, expansions] of Object.entries(synonyms)) {
if (question.includes(word)) expansions.forEach((term) => terms.add(normalize(term)));
}
const important = ["憲法法庭", "司法機關", "司法審理庭", "釋憲", "覆核", "聯合國兒童權利公約", "學生自治制度", "校規", "抵觸", "全部無效", "直接修改", "聯署", "50%", "校園生活指引", "一星期", "一個月", "評議委員會", "學生儀容評議委員會", "儀容", "獨立監察", "行政機關", "立法機關", "候選團隊", "范信浠"];
important.forEach((term) => { if (question.includes(term)) terms.add(normalize(term));});
return [...terms].filter((term) => term.length >= 2);
}

function retrieve(question: string, lawChunks: Chunk[]): Source[] {
const allChunks: Chunk[] = [...siteChunks, ...lawChunks];
const domainTerms = ["希望之光", "政綱", "校規", "校園生活指引", "聯署", "公投", "公民投票", "覆核", "釋憲", "憲法法庭", "司法", "立法", "行政機關", "監察", "自治", "評議", "團隊", "主席", "副主席", "秘書長", "組長", "文件", "草案", "聯絡", "參與", "議案", "選舉", "學生代表會", "兒童權利"];
if (!domainTerms.some((term) => question.includes(term))) return [];
const terms = queryTerms(question);
const scored = allChunks.map((chunk) => {
const haystack = normalize(`${chunk.source}${chunk.chapter}${chunk.section}${chunk.text}`);
const section = normalize(`${chunk.chapter}${chunk.section}`);
let score = 0;
for (const term of terms) {
if (!term) continue;
if (section.includes(term)) score += term.length >= 4? 18: 8;
let position = haystack.indexOf(term);
let count = 0;
while (position >= 0 && count < 4) {
score += term.length >= 4? 7: 2;
count += 1;
position = haystack.indexOf(term, position + term.length);
}
}
if (question.includes("憲法法庭") && chunk.text.includes("憲法法庭為") && chunk.text.includes("司法")) score += 80;
if ((question.includes("聯署") || question.includes("百分比")) && chunk.text.includes("50%")) score += 60;
if (question.includes("校規") && chunk.text.includes("抵觸部分全部無效")) score += 60;
if ((question.includes("主席") || question.includes("團隊") || question.includes("成員")) && chunk.id === "site-team") score += 160;
if (question.includes("聯絡") && chunk.id === "site-contact") score += 160;
if (question.includes("評議") && chunk.id === "site-review-committee") score += 120;
return { chunk, score};
}).filter((item) => item.score >= 10).sort((a, b) => b.score - a.score);

const selected: Source[] = [];
const seen = new Set<string>();
const seenText = new Set<string>();
for (const { chunk} of scored) {
const key = `${chunk.source}|${chunk.section}`;
const textKey = normalize(chunk.text).slice(0, 180);
if (seen.has(key) || seenText.has(textKey)) continue;
seen.add(key);
seenText.add(textKey);
selected.push({
source: chunk.source,
section: chunk.section,
chapter: chunk.chapter,
excerpt: chunk.text.length > 520? `${chunk.text.slice(0, 520)}……`: chunk.text,
    href: chunk.href,
});
if (selected.length >= 4) break;
}
return selected;
}

function extractiveAnswer(question: string, sources: Source[]) {
if (sources.length === 0) {
return "本網站現有政綱及七份制度草案中，未能找到足以回答此問題的資料。請改用較具體的關鍵詞查詢，或查閱制度文件庫；正式聯絡方式公布後，亦可向內閣查詢。";
}
const lines = sources.slice(0, 3).map((source, index) => `${index + 1}. ${source.excerpt}`);
return `根據網站政綱及制度草案檢索結果：\n${lines.join("\n")}\n\n以上內容屬候選內閣政綱或制度草案；制度文件尚未生效，亦未獲校方認可。`;
}

async function callGemini(question: string, sources: Source[]): Promise<string | null> {
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey || sources.length === 0) return null;
const baseUrl = (process.env.GEMINI_API_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, "");
const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
const context = sources.map((source, index) => `[來源${index + 1}] ${source.source}｜${source.chapter}｜${source.section}\n${source.excerpt}`).join("\n\n");
const controller = new AbortController();
const timer = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS);
try {
const response = await fetch(`${baseUrl}/models/${encodeURIComponent(model)}:generateContent`, {
method: "POST",
headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey},
body: JSON.stringify({
contents: [{ role: "user", parts: [{ text: `問題：${question}\n\n檢索資料：\n${context}`}]}],
systemInstruction: { parts: [{ text: "你是基督教聖約教會堅樂中學第28屆學生代表會候選內閣「希望之光」的智能查詢系統。只可根據提供的檢索資料，以繁體中文書面語及香港中學校園用語回答。不得補充資料以外的事實，不得聲稱制度草案已生效或獲校方認可。答案應直接、清楚，必要時分點；如資料不足，明確表示未有足夠資料。不要自行編造來源，來源會由系統另行顯示。"}]},
generationConfig: { maxOutputTokens: 800, temperature: 0.2},
}),
signal: controller.signal,
});
if (!response.ok) {
console.error("智能查詢 Gemini 呼叫失敗，狀態碼：", response.status);
return null;
}
const data = await response.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: unknown}>}; finishReason?: string}>; promptFeedback?: { blockReason?: string}};
if (data.promptFeedback?.blockReason) return null;
const candidate = data.candidates?.[0];
if (!candidate || candidate.finishReason === "SAFETY") return null;
const text = (candidate.content?.parts?? []).map((part) => typeof part.text === "string"? part.text: "").join("").trim();
return text || null;
} catch {
console.error("智能查詢 Gemini 呼叫失敗：網絡錯誤或逾時。");
return null;
} finally {
clearTimeout(timer);
}
}

function checkRateLimit(request: Request) {
const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
const key = forwarded || request.headers.get("x-real-ip") || "unknown";
const now = Date.now();
const recent = (rateLimits.get(key)?? []).filter((time) => now - time < RATE_LIMIT_WINDOW_MS);
if (recent.length >= RATE_LIMIT_MAX) return false;
recent.push(now);
rateLimits.set(key, recent);
return true;
}

export async function POST(request: Request) {
let body: unknown;
try { body = await request.json();} catch {
return NextResponse.json({ error: "請求內容無效。"}, { status: 400});
}
if (!body || typeof body!== "object") {
return NextResponse.json({ error: "請求內容無效。"}, { status: 400});
}
const message = typeof (body as { message?: unknown}).message === "string"
? ((body as { message: string}).message).trim(): "";
if (!message || message.length > MAX_MESSAGE_LENGTH) {
return NextResponse.json({ error: "請輸入問題，內容不可超過500字。"}, { status: 400});
}
if (!checkRateLimit(request)) {
return NextResponse.json({ error: "查詢次數已達上限，請稍後再試。"}, { status: 429});
}
const sources = retrieve(message, await getLawKnowledgeChunks());
const geminiAnswer = await callGemini(message, sources);
return NextResponse.json({
answer: geminiAnswer?? extractiveAnswer(message, sources),
sources,
mode: geminiAnswer? "gemini": "knowledge",
modeLabel: geminiAnswer? "AI智能作答（依檢索資料）": "知識庫檢索模式",
});
}
