import fs from "node:fs";
import path from "node:path";
import initSqlJs, { type Database, type SqlJsStatic } from "sql.js";
import type {
  BusinessProfile,
  FaqItem,
  Product,
  ServiceItem,
  TradeOverviewPayload,
} from "@/types/trade";

let sqlPromise: Promise<SqlJsStatic> | null = null;
let dbInstance: Database | null = null;

function resolveDataPath(filename: string): string {
  return path.join(process.cwd(), "data", filename);
}

async function getSqlJs(): Promise<SqlJsStatic> {
  if (!sqlPromise) {
    const wasmPath = resolveDataPath("sql-wasm.wasm");
    const wasmBuffer = fs.readFileSync(wasmPath);
    const wasmBinary = wasmBuffer.buffer.slice(
      wasmBuffer.byteOffset,
      wasmBuffer.byteOffset + wasmBuffer.byteLength
    );
    sqlPromise = initSqlJs({ wasmBinary });
  }
  return sqlPromise;
}

async function getDatabase(): Promise<Database> {
  if (!dbInstance) {
    const SQL = await getSqlJs();
    const dbBuffer = fs.readFileSync(resolveDataPath("catalog.db"));
    dbInstance = new SQL.Database(new Uint8Array(dbBuffer));
  }
  return dbInstance;
}

function queryAll<T>(
  db: Database,
  sql: string,
  params: (string | number)[] = []
): T[] {
  const stmt = db.prepare(sql);
  if (params.length > 0) {
    stmt.bind(params);
  }
  const rows: T[] = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject() as unknown as T);
  }
  stmt.free();
  return rows;
}

interface RawProductRow {
  id: number;
  slug: string;
  name: string;
  category: string;
  short_description: string;
  highlights_json: string;
  image_webp: string;
  wa_text: string;
  sort_order: number;
}

interface RawServiceRow {
  id: number;
  slug: string;
  title: string;
  badge: string;
  short_desc: string;
  included_json: string;
  wa_text: string;
  sort_order: number;
}

function safeParseList(jsonText: string): string[] {
  try {
    return JSON.parse(jsonText) as string[];
  } catch {
    return [];
  }
}

export async function getBusinessProfile(): Promise<BusinessProfile> {
  const db = await getDatabase();
  const rows = queryAll<BusinessProfile>(
    db,
    "SELECT * FROM business_profile WHERE id = 1 LIMIT 1"
  );
  if (!rows[0]) {
    throw new Error("Business profile missing in SQLite database.");
  }
  return rows[0];
}

export async function getProducts(category?: string): Promise<Product[]> {
  const db = await getDatabase();
  const rows =
    category && category !== "All"
      ? queryAll<RawProductRow>(
          db,
          "SELECT * FROM products WHERE category = ? ORDER BY sort_order ASC",
          [category]
        )
      : queryAll<RawProductRow>(
          db,
          "SELECT * FROM products ORDER BY sort_order ASC"
        );
  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    short_description: row.short_description,
    highlights: safeParseList(row.highlights_json),
    image_webp: row.image_webp,
    wa_text: row.wa_text,
    sort_order: row.sort_order,
  }));
}

export async function getServices(): Promise<ServiceItem[]> {
  const db = await getDatabase();
  const rows = queryAll<RawServiceRow>(
    db,
    "SELECT * FROM services ORDER BY sort_order ASC"
  );
  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    badge: row.badge,
    short_desc: row.short_desc,
    included: safeParseList(row.included_json),
    wa_text: row.wa_text,
    sort_order: row.sort_order,
  }));
}

export async function getFaqs(): Promise<FaqItem[]> {
  const db = await getDatabase();
  return queryAll<FaqItem>(db, "SELECT * FROM faqs ORDER BY id ASC");
}

export async function getTradeOverview(): Promise<TradeOverviewPayload> {
  const [business, products, services, faqs] = await Promise.all([
    getBusinessProfile(),
    getProducts(),
    getServices(),
    getFaqs(),
  ]);
  return { business, products, services, faqs };
}
