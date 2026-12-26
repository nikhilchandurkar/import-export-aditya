import { NextResponse } from "next/server";
import { jsPDF } from "jspdf";
import { getTradeOverview } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { business, products, services } = await getTradeOverview();

    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    let y = 18;

    // Header Navy Banner
    doc.setFillColor(11, 42, 74);
    doc.rect(0, 0, pageWidth, 38, "F");
    doc.setFillColor(200, 50, 38);
    doc.rect(0, 38, pageWidth, 2, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text(business.name.toUpperCase(), 14, 17);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(253, 224, 71);
    doc.text("GLOBAL TRADING  ·  EXPORT & IMPORT  ·  COMPANY PROFILE", 14, 24);

    doc.setTextColor(226, 232, 240);
    doc.setFontSize(9);
    doc.text(
      `GSTIN: ${business.gst_number}   |   ${business.address_city}, ${business.address_state}, India`,
      14,
      31
    );

    y = 50;

    // Corporate Details Block
    doc.setTextColor(11, 42, 74);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Registered Business Credentials", 14, y);
    y += 6;

    doc.setDrawColor(226, 232, 240);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(14, y, pageWidth - 28, 34, 2, 2, "FD");

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85);
    const details = [
      `Proprietor / Contact: ${business.founder}`,
      `Phones: ${business.phone_display}  /  ${business.secondary_phone_display || "+91 7666121956"}`,
      `Emails: ${business.email}  /  adityajumde1208@gmail.com`,
      `Domain: ${business.domain} (Registered June 2026 · DNSSEC Signed)  |  @${business.instagram_handle}`,
      `Address: ${business.address_full} (Naka No. 2, Kamptee Road)`,
    ];
    let dy = y + 7;
    for (const line of details) {
      const wrapped = doc.splitTextToSize(line, pageWidth - 36) as string[];
      doc.text(wrapped, 18, dy);
      dy += wrapped.length * 5.2;
    }

    y += 42;

    // Specializations & Services
    doc.setTextColor(11, 42, 74);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Core Specializations & Trade Services", 14, y);
    y += 6;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85);
    doc.text(
      "• Division 01: Agricultural Export & Import (Coconut, Fresh Fruits, Vegetables, Rice, Pulses, Spices & FMCG)",
      16,
      y
    );
    y += 5.5;
    doc.text(
      "• Division 02: Electronics & Infrastructure Supplies (Electrical Equipment, Utility Poles & Hardware)",
      16,
      y
    );
    y += 7;

    for (const svc of services) {
      if (y > pageHeight - 30) {
        doc.addPage();
        y = 20;
      }
      doc.setFont("helvetica", "bold");
      doc.setTextColor(11, 42, 74);
      doc.text(`- ${svc.title} (${svc.badge})`, 16, y);
      y += 4.5;
      doc.setFont("helvetica", "normal");
      doc.setTextColor(71, 85, 105);
      const descLines = doc.splitTextToSize(svc.short_desc, pageWidth - 34) as string[];
      doc.text(descLines, 20, y);
      y += descLines.length * 4.5 + 2;
    }

    y += 4;
    if (y > pageHeight - 40) {
      doc.addPage();
      y = 20;
    }

    // Export Product Catalog Line Sheet
    doc.setTextColor(11, 42, 74);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text(`Export Product Line Sheet (${products.length} Categories)`, 14, y);
    y += 7;

    products.forEach((product, idx) => {
      if (y > pageHeight - 28) {
        doc.addPage();
        y = 20;
      }
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(11, 42, 74);
      doc.text(
        `${String(idx + 1).padStart(2, "0")}. ${product.name}  [${product.category}]`,
        16,
        y
      );
      y += 4.5;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      const lines = doc.splitTextToSize(
        product.short_description,
        pageWidth - 36
      ) as string[];
      doc.text(lines, 20, y);
      y += lines.length * 4.3 + 2.5;
    });

    // Footer bar on last page
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `Generated from live catalog · ${business.name} · ${business.email} · +91 7666121956`,
      14,
      pageHeight - 10
    );

    const pdfArrayBuffer = doc.output("arraybuffer");

    return new NextResponse(Buffer.from(pdfArrayBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition":
          'attachment; filename="Asha-Infinity-Global-Company-Profile.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Unable to generate PDF profile right now.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
