import { NextResponse } from "next/server";
import { getBusinessProfile, getProducts, getServices } from "@/lib/db";

export async function GET() {
  try {
    const [business, products, services] = await Promise.all([
      getBusinessProfile(),
      getProducts(),
      getServices(),
    ]);
    return NextResponse.json(
      {
        status: "ok",
        database: "sqlite (read-only)",
        company: business.name,
        gst: business.gst_number,
        productCount: products.length,
        serviceCount: services.length,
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
