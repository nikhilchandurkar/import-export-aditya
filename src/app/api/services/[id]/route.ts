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
    const serviceId = Number(id);
    if (!Number.isInteger(serviceId)) {
      return NextResponse.json({ error: "Invalid service ID." }, { status: 400 });
    }

    const body = (await request.json()) as {
      title?: string;
      badge?: string;
      shortDesc?: string;
      included?: string[];
      isActive?: boolean;
    };

    const updated = await prisma.serviceItem.update({
      where: { id: serviceId },
      data: {
        ...(body.title !== undefined ? { title: body.title.trim() } : {}),
        ...(body.badge !== undefined ? { badge: body.badge.trim() } : {}),
        ...(body.shortDesc !== undefined
          ? { shortDesc: body.shortDesc.trim() }
          : {}),
        ...(body.included !== undefined
          ? { included: body.included.filter(Boolean) }
          : {}),
        ...(body.isActive !== undefined ? { isActive: body.isActive } : {}),
      },
    });

    revalidatePath("/");
    return NextResponse.json({ service: updated }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to update service.",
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
    const serviceId = Number(id);
    if (!Number.isInteger(serviceId)) {
      return NextResponse.json({ error: "Invalid service ID." }, { status: 400 });
    }

    await prisma.serviceItem.delete({ where: { id: serviceId } });
    revalidatePath("/");
    return NextResponse.json({ deleted: true }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to delete service.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
