import { NextResponse } from "next/server";
import { getCompanyProfile, getExportMarkets, getProducts } from "@/lib/db";

export async function GET() {
  try {
    const [company, products, markets] = await Promise.all([
      getCompanyProfile(),
      getProducts(),
      getExportMarkets(),
    ]);
    return NextResponse.json(
      {
        status: "ok",
        database: "sqlite (read-only)",
        company: company.name,
        dubaiHub: company.dubai_entity,
        productCount: products.length,
        marketCount: markets.length,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
