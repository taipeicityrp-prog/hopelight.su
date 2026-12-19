import { Pool } from "pg";
import {
  laws as bundledLaws,
  lawKnowledgeChunks as bundledChunks,
  type LawCategory,
  type LawKnowledgeChunk,
  type LawRecord,
  type LawStatus,
} from "@/content/laws";

/**
 * 法規資料庫（Neon / PostgreSQL）。
 * 設定 DATABASE_URL 後，首次存取會冪等建立 laws / law_articles 資料表，
 * 並以 bundled 法規 registry + content/knowledge.json 種子匯入六份草案。
 * 之後法規列表、全文、搜尋及智能查詢均優先讀取 Neon；
 * 將來新法例寫入 Neon 後會自動出現。
 * 未設定 DATABASE_URL 或資料庫暫時不可用時，使用 bundled 資料 fallback。
 * 連線字串只可由 Vercel 環境變數提供，絕不寫入 repo。
 */

let pool: Pool | null = null;
let readyPromise: Promise<boolean> | null = null;

function getPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;
  if (!pool) {
    pool = new Pool({
      connectionString,
      max: 3,
      ssl: connectionString.includes("localhost") ? undefined : { rejectUnauthorized: false },
    });
  }
  return pool;
}

async function ensureDatabase(): Promise<boolean> {
  const db = getPool();
  if (!db) return false;
  if (!readyPromise) {
    readyPromise = (async () => {
      const client = await db.connect();
      try {
        await client.query("BEGIN");
        await client.query(`
          CREATE TABLE IF NOT EXISTS laws (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            category TEXT NOT NULL,
            status TEXT NOT NULL,
            chapters INTEGER NOT NULL DEFAULT 0,
            articles_count INTEGER NOT NULL DEFAULT 0,
            promulgation_date TEXT NOT NULL DEFAULT '待最終確認版本列明',
            effective_date TEXT NOT NULL DEFAULT '待最終確認版本列明',
            enacted_by TEXT NOT NULL DEFAULT '',
            history JSONB NOT NULL DEFAULT '[]'::jsonb,
            summary TEXT NOT NULL DEFAULT '',
            sort_order INTEGER NOT NULL DEFAULT 100,
            created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
            updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
          );
          CREATE TABLE IF NOT EXISTS law_articles (
            law_id TEXT NOT NULL REFERENCES laws(id) ON DELETE CASCADE,
            article_id TEXT NOT NULL,
            chapter TEXT NOT NULL DEFAULT '',
            section TEXT NOT NULL,
            body TEXT NOT NULL,
            sort_order INTEGER NOT NULL DEFAULT 0,
            created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
            updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
            PRIMARY KEY (law_id, article_id)
          );
          CREATE INDEX IF NOT EXISTS law_articles_law_idx ON law_articles(law_id, sort_order);
          CREATE INDEX IF NOT EXISTS laws_category_status_idx ON laws(category, status, sort_order);
        `);

        for (const [index, law] of bundledLaws.entries()) {
          await client.query(
            `INSERT INTO laws
               (id, title, category, status, chapters, articles_count, promulgation_date,
                effective_date, enacted_by, history, summary, sort_order, updated_at)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11,$12,now())
             ON CONFLICT (id) DO UPDATE SET
               title=EXCLUDED.title, category=EXCLUDED.category, status=EXCLUDED.status,
               chapters=EXCLUDED.chapters, articles_count=EXCLUDED.articles_count,
               promulgation_date=EXCLUDED.promulgation_date,
               effective_date=EXCLUDED.effective_date, enacted_by=EXCLUDED.enacted_by,
               history=EXCLUDED.history, summary=EXCLUDED.summary,
               sort_order=EXCLUDED.sort_order, updated_at=now()`,
            [
              law.id, law.title, law.category, law.status, law.chapters, law.articlesCount,
              law.promulgationDate, law.effectiveDate, law.enactedBy,
              JSON.stringify(law.history), law.summary, index + 1,
            ],
          );

          const batchSize = 100;
          for (let start = 0; start < law.articles.length; start += batchSize) {
            const batch = law.articles.slice(start, start + batchSize);
            const values: unknown[] = [];
            const placeholders = batch.map((article, offset) => {
              const base = offset * 6;
              values.push(law.id, article.id, article.chapter, article.section, article.text, start + offset + 1);
              return `($${base + 1},$${base + 2},$${base + 3},$${base + 4},$${base + 5},$${base + 6},now())`;
            });
            await client.query(
              `INSERT INTO law_articles
                 (law_id, article_id, chapter, section, body, sort_order, updated_at)
               VALUES ${placeholders.join(",")}
               ON CONFLICT (law_id, article_id) DO UPDATE SET
                 chapter=EXCLUDED.chapter, section=EXCLUDED.section, body=EXCLUDED.body,
                 sort_order=EXCLUDED.sort_order, updated_at=now()`,
              values,
            );
          }
        }
        await client.query("COMMIT");
        return true;
      } catch (error) {
        await client.query("ROLLBACK").catch(() => undefined);
        console.error("法規資料庫初始化失敗，改用 bundled 資料。", error instanceof Error ? error.message : "unknown");
        readyPromise = null;
        return false;
      } finally {
        client.release();
      }
    })();
  }
  return readyPromise;
}

interface LawRow {
  id: string;
  title: string;
  category: LawCategory;
  status: LawStatus;
  chapters: number;
  articles_count: number;
  promulgation_date: string;
  effective_date: string;
  enacted_by: string;
  history: string[];
  summary: string;
}

interface ArticleRow {
  law_id: string;
  article_id: string;
  chapter: string;
  section: string;
  body: string;
}

export async function getLaws(): Promise<LawRecord[]> {
  if (!(await ensureDatabase())) return bundledLaws;
  const db = getPool();
  if (!db) return bundledLaws;
  try {
    const lawResult = await db.query<LawRow>(
      `SELECT id, title, category, status, chapters, articles_count,
              promulgation_date, effective_date, enacted_by, history, summary
       FROM laws ORDER BY sort_order, title`,
    );
    if (lawResult.rows.length === 0) return bundledLaws;
    const articleResult = await db.query<ArticleRow>(
      `SELECT law_id, article_id, chapter, section, body
       FROM law_articles ORDER BY law_id, sort_order`,
    );
    const articlesByLaw = new Map<string, LawRecord["articles"]>();
    for (const row of articleResult.rows) {
      const list = articlesByLaw.get(row.law_id) ?? [];
      list.push({ id: row.article_id, chapter: row.chapter, section: row.section, text: row.body });
      articlesByLaw.set(row.law_id, list);
    }
    return lawResult.rows.map((row) => ({
      id: row.id,
      title: row.title,
      category: row.category,
      status: row.status,
      chapters: row.chapters,
      articlesCount: row.articles_count,
      promulgationDate: row.promulgation_date,
      effectiveDate: row.effective_date,
      enactedBy: row.enacted_by,
      history: Array.isArray(row.history) ? row.history : [],
      summary: row.summary,
      articles: articlesByLaw.get(row.id) ?? [],
    }));
  } catch (error) {
    console.error("法規資料庫讀取失敗，改用 bundled 資料。", error instanceof Error ? error.message : "unknown");
    return bundledLaws;
  }
}

export async function getLawById(id: string): Promise<LawRecord | undefined> {
  const all = await getLaws();
  return all.find((law) => law.id === id);
}

export async function getLawKnowledgeChunks(): Promise<LawKnowledgeChunk[]> {
  const all = await getLaws();
  if (all === bundledLaws) return bundledChunks;
  return all.flatMap((law) =>
    law.articles.map((article) => ({
      id: `${law.id}-${article.id}`,
      source: `《${law.title.replace(/^基督教聖約教會堅樂中學/, "")}》`,
      section: article.section,
      chapter: article.chapter,
      text: article.text,
      href: `/laws/${law.id}#${article.id}`,
    })),
  );
}

export function lawsDatabaseConfigured() {
  return Boolean(process.env.DATABASE_URL);
}
