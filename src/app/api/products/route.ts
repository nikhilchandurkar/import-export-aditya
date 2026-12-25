import { NextRequest, NextResponse } from "next/server";
import { getProducts } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const category = request.nextUrl.searchParams.get("category") ?? undefined;
    const query = request.nextUrl.searchParams.get("q")?.trim().toLowerCase() ?? "";

    let products = await getProducts(category);
    if (query) {
      products = products.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.hs_code.toLowerCase().includes(query) ||
          item.origin_regions.toLowerCase().includes(query) ||
          item.varieties.some((v) => v.toLowerCase().includes(query))
      );
    }

    return NextResponse.json(
      {
        source: "sqlite:data/adoverseas.db",
        count: products.length,
        products,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to read products from SQLite database.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
