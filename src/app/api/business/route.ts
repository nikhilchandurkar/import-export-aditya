import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getBusinessProfile } from "@/lib/db";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const business = await getBusinessProfile();
    return NextResponse.json({ business }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch business profile.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      name?: string;
      tagline?: string;
      founder?: string;
      gstNumber?: string;
      phoneDisplay?: string;
      phoneRaw?: string;
      email?: string;
      addressFull?: string;
      instagramUrl?: string;
      linkedinUrl?: string;
      indiamartUrl?: string;
    };

    const existing = await prisma.businessProfile.findFirst({
      orderBy: { id: "asc" },
    });
    if (!existing) {
      return NextResponse.json({ error: "Profile not found." }, { status: 404 });
    }

    const phoneRaw = body.phoneRaw?.replace(/\D/g, "") || existing.phoneRaw;
    const updated = await prisma.businessProfile.update({
      where: { id: existing.id },
      data: {
        ...(body.name !== undefined ? { name: body.name.trim() } : {}),
        ...(body.tagline !== undefined ? { tagline: body.tagline.trim() } : {}),
        ...(body.founder !== undefined ? { founder: body.founder.trim() } : {}),
        ...(body.gstNumber !== undefined
          ? { gstNumber: body.gstNumber.trim() }
          : {}),
        ...(body.phoneDisplay !== undefined
          ? { phoneDisplay: body.phoneDisplay.trim() }
          : {}),
        phoneRaw,
        phoneTel: `+${phoneRaw}`,
        ...(body.email !== undefined ? { email: body.email.trim() } : {}),
        ...(body.addressFull !== undefined
          ? { addressFull: body.addressFull.trim() }
          : {}),
        ...(body.instagramUrl !== undefined
          ? { instagramUrl: body.instagramUrl.trim() }
          : {}),
        ...(body.linkedinUrl !== undefined
          ? { linkedinUrl: body.linkedinUrl.trim() }
          : {}),
        ...(body.indiamartUrl !== undefined
          ? { indiamartUrl: body.indiamartUrl.trim() }
          : {}),
      },
    });

    revalidatePath("/");
    return NextResponse.json({ business: updated }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to update business profile.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
