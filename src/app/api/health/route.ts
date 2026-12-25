import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const [business, productCount, serviceCount, enquiryCount] =
      await Promise.all([
        prisma.businessProfile.findFirst({ orderBy: { id: "asc" } }),
        prisma.product.count({ where: { isActive: true } }),
        prisma.serviceItem.count({ where: { isActive: true } }),
        prisma.enquiry.count(),
      ]);

    return NextResponse.json(
      {
        status: "ok",
        database: "prisma-postgres",
        company: business?.name ?? "Asha Infinity Global",
        gst: business?.gstNumber ?? "",
        productCount,
        serviceCount,
        enquiryCount,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        detail: error instanceof Error ? error.message : "Database error",
      },
      { status: 500 }
    );
  }
}
