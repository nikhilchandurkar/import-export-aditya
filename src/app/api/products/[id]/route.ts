import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const productId = Number(id);
    if (!Number.isInteger(productId)) {
      return NextResponse.json({ error: "Invalid product ID." }, { status: 400 });
    }

    const body = (await request.json()) as {
      name?: string;
      category?: string;
      shortDescription?: string;
      highlights?: string[];
      imageWebp?: string;
      waText?: string;
      sortOrder?: number;
      isActive?: boolean;
    };

    const updated = await prisma.product.update({
      where: { id: productId },
      data: {
        ...(body.name !== undefined ? { name: body.name.trim() } : {}),
        ...(body.category !== undefined
          ? { category: body.category.trim() }
          : {}),
        ...(body.shortDescription !== undefined
          ? { shortDescription: body.shortDescription.trim() }
          : {}),
        ...(body.highlights !== undefined
          ? { highlights: body.highlights.filter(Boolean) }
          : {}),
        ...(body.imageWebp !== undefined
          ? { imageWebp: body.imageWebp.trim() }
          : {}),
        ...(body.waText !== undefined ? { waText: body.waText.trim() } : {}),
        ...(body.sortOrder !== undefined
          ? { sortOrder: Number(body.sortOrder) }
          : {}),
        ...(body.isActive !== undefined ? { isActive: body.isActive } : {}),
      },
    });

    revalidatePath("/");
    return NextResponse.json({ product: updated }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to update product.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const productId = Number(id);
    if (!Number.isInteger(productId)) {
      return NextResponse.json({ error: "Invalid product ID." }, { status: 400 });
    }

    await prisma.product.delete({ where: { id: productId } });
    revalidatePath("/");
    return NextResponse.json({ deleted: true }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to delete product.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
