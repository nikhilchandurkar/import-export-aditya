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
          item.short_description.toLowerCase().includes(query) ||
          item.highlights.some((h) => h.toLowerCase().includes(query))
      );
    }

    return NextResponse.json(
      {
        source: "sqlite:data/catalog.db",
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
