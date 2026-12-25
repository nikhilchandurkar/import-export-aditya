import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/auth";
import { getBusinessProfile, getProducts, getServices } from "@/lib/db";
import { prisma } from "@/lib/prisma";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Operations Desk",
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = "force-dynamic";

export default async function HiddenManageDeskPage() {
  const authenticated = await isAdminAuthenticated();
  const [business, products, services, rawEnquiries] = await Promise.all([
    getBusinessProfile(),
    getProducts(undefined, authenticated),
    getServices(authenticated),
    authenticated
      ? prisma.enquiry.findMany({ orderBy: { createdAt: "desc" } })
      : Promise.resolve([]),
  ]);

  const enquiries = rawEnquiries.map((e) => ({
    id: e.id,
    referenceId: e.referenceId,
    contactName: e.contactName,
    companyName: e.companyName,
    email: e.email,
    phone: e.phone,
    destinationPort: e.destinationPort,
    commodity: e.commodity,
    quantityMt: e.quantityMt,
    incoterm: e.incoterm,
    notes: e.notes,
    status: e.status,
    createdAt: e.createdAt.toISOString(),
  }));

  return (
    <AdminDashboardClient
      initialAuthenticated={authenticated}
      initialBusiness={business}
      initialProducts={products}
      initialServices={services}
      initialEnquiries={enquiries}
    />
  );
}
