import { NextRequest, NextResponse } from "next/server";

interface InquiryPayload {
  companyName?: string;
  contactName?: string;
  email?: string;
  destinationPort?: string;
  commodity?: string;
  quantityMt?: string;
  incoterm?: string;
  notes?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as InquiryPayload;
    const contactName = body.contactName?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const commodity = body.commodity?.trim() ?? "";

    if (!contactName || !email || !email.includes("@") || !commodity) {
      return NextResponse.json(
        { error: "Please provide your name, a valid business email, and commodity." },
        { status: 400 }
      );
    }

    const referenceId = `AD-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        accepted: true,
        referenceId,
        receivedAt: new Date().toISOString(),
        summary: {
          companyName: body.companyName?.trim() || "Direct Buyer",
          contactName,
          email,
          destinationPort: body.destinationPort?.trim() || "Jebel Ali, UAE",
          commodity,
          quantityMt: body.quantityMt?.trim() || "1 x 20ft FCL",
          incoterm: body.incoterm?.trim() || "CIF",
          notes: body.notes?.trim() || "",
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
