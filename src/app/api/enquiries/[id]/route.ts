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
    const enquiryId = Number(id);
    if (!Number.isInteger(enquiryId)) {
      return NextResponse.json({ error: "Invalid enquiry ID." }, { status: 400 });
    }

    const body = (await request.json()) as { status?: string };
    const status = body.status?.trim().toUpperCase();
    if (!status || !["NEW", "CONTACTED", "QUOTED", "CLOSED"].includes(status)) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    }

    const updated = await prisma.enquiry.update({
      where: { id: enquiryId },
      data: { status },
    });
    return NextResponse.json({ enquiry: updated }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to update enquiry.",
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
    const enquiryId = Number(id);
    if (!Number.isInteger(enquiryId)) {
      return NextResponse.json({ error: "Invalid enquiry ID." }, { status: 400 });
    }

    await prisma.enquiry.delete({ where: { id: enquiryId } });
    return NextResponse.json({ deleted: true }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to delete enquiry.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
