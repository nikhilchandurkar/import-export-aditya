import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getServices } from "@/lib/db";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const includeInactive =
      request.nextUrl.searchParams.get("all") === "1" &&
      (await isAdminAuthenticated());
    const services = await getServices(includeInactive);
    return NextResponse.json({ count: services.length, services }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to load services.",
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
      title?: string;
      badge?: string;
      shortDesc?: string;
      included?: string[];
      waText?: string;
      sortOrder?: number;
    };

    const title = body.title?.trim();
    const shortDesc = body.shortDesc?.trim();
    if (!title || !shortDesc) {
      return NextResponse.json(
        { error: "Service title and description are required." },
        { status: 400 }
      );
    }

    const baseSlug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const slug = `${baseSlug || "service"}-${Date.now().toString(36)}`;

    const created = await prisma.serviceItem.create({
      data: {
        slug,
        title,
        badge: body.badge?.trim() || "Trade Service",
        shortDesc,
        included: Array.isArray(body.included)
          ? body.included.filter(Boolean)
          : [],
        waText:
          body.waText?.trim() ||
          `Hello Asha Infinity Global, I need help with ${title}. Please share details.`,
        sortOrder: Number(body.sortOrder) || 99,
        isActive: true,
      },
    });

    revalidatePath("/");
    return NextResponse.json({ service: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to create service.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
