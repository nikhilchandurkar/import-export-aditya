import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getProducts } from "@/lib/db";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const category = request.nextUrl.searchParams.get("category") ?? undefined;
    const includeInactive =
      request.nextUrl.searchParams.get("all") === "1" &&
      (await isAdminAuthenticated());

    const products = await getProducts(category, includeInactive);
    return NextResponse.json({ count: products.length, products }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to load products.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      name?: string;
      category?: string;
      shortDescription?: string;
      highlights?: string[];
      imageWebp?: string;
      waText?: string;
      sortOrder?: number;
    };

    const name = body.name?.trim();
    const category = body.category?.trim() || "Agro Export";
    const shortDescription = body.shortDescription?.trim();
    if (!name || !shortDescription) {
      return NextResponse.json(
        { error: "Product name and description are required." },
        { status: 400 }
      );
    }

    const baseSlug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const slug = `${baseSlug || "product"}-${Date.now().toString(36)}`;

    const created = await prisma.product.create({
      data: {
        slug,
        name,
        category,
        shortDescription,
        highlights: Array.isArray(body.highlights)
          ? body.highlights.filter(Boolean)
          : [],
        imageWebp: body.imageWebp?.trim() || "/images/hero-port.webp",
        waText:
          body.waText?.trim() ||
          `Hello Asha Infinity Global, I am interested in ${name}. Please share details.`,
        sortOrder: Number(body.sortOrder) || 99,
        isActive: true,
      },
    });

    revalidatePath("/");
    return NextResponse.json({ product: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to create product.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
