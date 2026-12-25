import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendInquiryNotification } from "@/lib/mailer";

interface InquiryPayload {
  companyName?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  destinationPort?: string;
  commodity?: string;
  quantityMt?: string;
  incoterm?: string;
  notes?: string;
  website?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as InquiryPayload;
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        {
          accepted: true,
          referenceId: "AIG-FILTERED",
        },
        { status: 201 }
      );
    }
    const contactName = body.contactName?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const commodity = body.commodity?.trim() ?? "";

    if (!contactName || !email || !email.includes("@") || !commodity) {
      return NextResponse.json(
        {
          error:
            "Please provide your name, a valid email address, and product or service.",
        },
        { status: 400 }
      );
    }

    const referenceId = `AIG-${Date.now().toString(36).toUpperCase()}`;

    const created = await prisma.enquiry.create({
      data: {
        referenceId,
        contactName,
        companyName: body.companyName?.trim() || "Direct Enquiry",
        email,
        phone: body.phone?.trim() || "",
        destinationPort: body.destinationPort?.trim() || "Not specified",
        commodity,
        quantityMt: body.quantityMt?.trim() || "Not specified",
        incoterm: body.incoterm?.trim() || "CIF",
        notes: body.notes?.trim() || "",
        status: "NEW",
      },
    });

    const emailResult = await sendInquiryNotification({
      referenceId: created.referenceId,
      companyName: created.companyName,
      contactName: created.contactName,
      email: created.email,
      phone: created.phone,
      destinationPort: created.destinationPort,
      commodity: created.commodity,
      quantityMt: created.quantityMt,
      incoterm: created.incoterm,
      notes: created.notes,
    });

    return NextResponse.json(
      {
        accepted: true,
        referenceId: created.referenceId,
        receivedAt: created.createdAt.toISOString(),
        emailAlert: emailResult.sent ? "sent" : emailResult.skipped ? "smtp_not_configured" : "failed",
        summary: {
          companyName: created.companyName,
          contactName: created.contactName,
          email: created.email,
          phone: created.phone,
          destinationPort: created.destinationPort,
          commodity: created.commodity,
          quantityMt: created.quantityMt,
          incoterm: created.incoterm,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: "Unable to save enquiry right now.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
