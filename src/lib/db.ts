import fs from "node:fs";
import path from "node:path";
import initSqlJs, { type Database, type SqlJsStatic } from "sql.js";
import type {
  CompanyProfile,
  ExportMarket,
  Initiative,
  Product,
  SupplyChainPillar,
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
    const dbBuffer = fs.readFileSync(resolveDataPath("adoverseas.db"));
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
  hs_code: string;
  short_description: string;
  full_description: string;
  origin_regions: string;
  varieties_json: string;
  packaging_options: string;
  moq_metric_tons: string;
  shelf_life: string;
  image_webp: string;
  is_featured: number;
  sort_order: number;
}

function mapProduct(row: RawProductRow): Product {
  let varieties: string[] = [];
  try {
    varieties = JSON.parse(row.varieties_json) as string[];
  } catch {
    varieties = [];
  }
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    hs_code: row.hs_code,
    short_description: row.short_description,
    full_description: row.full_description,
    origin_regions: row.origin_regions,
    varieties,
    packaging_options: row.packaging_options,
    moq_metric_tons: row.moq_metric_tons,
    shelf_life: row.shelf_life,
    image_webp: row.image_webp,
    is_featured: Boolean(row.is_featured),
    sort_order: row.sort_order,
  };
}

export async function getCompanyProfile(): Promise<CompanyProfile> {
  const db = await getDatabase();
  const rows = queryAll<CompanyProfile>(
    db,
    "SELECT * FROM company_profile WHERE id = 1 LIMIT 1"
  );
  if (!rows[0]) {
    throw new Error("Company profile missing in SQLite database.");
  }
  return rows[0];
}

export async function getProducts(category?: string): Promise<Product[]> {
  const db = await getDatabase();
  const rows = category && category !== "All"
    ? queryAll<RawProductRow>(
        db,
        "SELECT * FROM products WHERE category = ? ORDER BY sort_order ASC",
        [category]
      )
    : queryAll<RawProductRow>(
        db,
        "SELECT * FROM products ORDER BY sort_order ASC"
      );
  return rows.map(mapProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const db = await getDatabase();
  const rows = queryAll<RawProductRow>(
    db,
    "SELECT * FROM products WHERE slug = ? LIMIT 1",
    [slug]
  );
  return rows[0] ? mapProduct(rows[0]) : null;
}

export async function getExportMarkets(): Promise<ExportMarket[]> {
  const db = await getDatabase();
  return queryAll<ExportMarket>(
    db,
    "SELECT * FROM export_markets ORDER BY id ASC"
  );
}

export async function getSupplyChainPillars(): Promise<SupplyChainPillar[]> {
  const db = await getDatabase();
  return queryAll<SupplyChainPillar>(
    db,
    "SELECT * FROM supply_chain_pillars ORDER BY id ASC"
  );
}

export async function getInitiatives(): Promise<Initiative[]> {
  const db = await getDatabase();
  return queryAll<Initiative>(db, "SELECT * FROM initiatives ORDER BY id ASC");
}

export async function getTradeOverview(): Promise<TradeOverviewPayload> {
  const [company, products, markets, pillars, initiatives] = await Promise.all([
    getCompanyProfile(),
    getProducts(),
    getExportMarkets(),
    getSupplyChainPillars(),
    getInitiatives(),
  ]);
  return { company, products, markets, pillars, initiatives };
}
