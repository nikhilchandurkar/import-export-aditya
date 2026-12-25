"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  Inbox,
  Lock,
  LogOut,
  Package,
  Plus,
  Trash2,
  Wrench,
} from "lucide-react";
import type {
  BusinessProfile,
  EnquiryItem,
  Product,
  ServiceItem,
} from "@/types/trade";

interface AdminDashboardClientProps {
  initialAuthenticated: boolean;
  initialBusiness: BusinessProfile;
  initialProducts: Product[];
  initialServices: ServiceItem[];
  initialEnquiries: EnquiryItem[];
}

const IMAGE_CHOICES = [
  { label: "Coconuts", value: "/images/coconuts.webp" },
  { label: "Fresh Vegetables", value: "/images/vegetables.webp" },
  { label: "Fresh Fruits", value: "/images/fruits.webp" },
  { label: "Herbs & Spices", value: "/images/spices.webp" },
  { label: "Basmati & Rice", value: "/images/rice.webp" },
  { label: "Pulses & Lentils", value: "/images/pulses.webp" },
  { label: "Cereals & Grains", value: "/images/cereals.webp" },
  { label: "FMCG Packaged Goods", value: "/images/fmcg.webp" },
  { label: "Electrical & Electronics", value: "/images/electronics.webp" },
  { label: "Utility Poles & Infra", value: "/images/infrastructure.webp" },
  { label: "Export Port Vessel", value: "/images/hero-port.webp" },
];

export function AdminDashboardClient({
  initialAuthenticated,
  initialBusiness,
  initialProducts,
  initialServices,
  initialEnquiries,
}: AdminDashboardClientProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<"enquiries" | "products" | "services" | "business">(
    "enquiries"
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [enquiries, setEnquiries] = useState<EnquiryItem[]>(initialEnquiries);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [business, setBusiness] = useState<BusinessProfile>(initialBusiness);

  // New Product Form
  const [newProdName, setNewProdName] = useState("");
  const [newProdCategory, setNewProdCategory] = useState("Agro Export");
  const [newProdDesc, setNewProdDesc] = useState("");
  const [newProdHighlights, setNewProdHighlights] = useState("");
  const [newProdImage, setNewProdImage] = useState("/images/coconuts.webp");

  // New Service Form
  const [newSvcTitle, setNewSvcTitle] = useState("");
  const [newSvcBadge, setNewSvcBadge] = useState("Trade Service");
  const [newSvcDesc, setNewSvcDesc] = useState("");
  const [newSvcIncluded, setNewSvcIncluded] = useState("");

  const notify = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(null), 3500);
  };

  const refreshAdminData = async () => {
    const [enqRes, prodRes, svcRes, bizRes] = await Promise.all([
      fetch("/api/enquiries"),
      fetch("/api/products?all=1"),
      fetch("/api/services?all=1"),
      fetch("/api/business"),
    ]);
    if (enqRes.ok) {
      const d = await enqRes.json();
      setEnquiries(d.enquiries ?? []);
    }
    if (prodRes.ok) {
      const d = await prodRes.json();
      setProducts(d.products ?? []);
    }
    if (svcRes.ok) {
      const d = await svcRes.json();
      setServices(d.services ?? []);
    }
    if (bizRes.ok) {
      const d = await bizRes.json();
      if (d.business) setBusiness(d.business);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        const d = await res.json();
        setLoginError(d.error || "Invalid username or password.");
      } else {
        setAuthenticated(true);
        setPassword("");
        await refreshAdminData();
      }
    } catch {
      setLoginError("Login request failed.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
  };

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b2a4a] text-white">
              <Lock className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-lg font-bold text-[#0b2a4a]">
                {business.name} Admin
              </h1>
              <p className="text-xs text-slate-500">
                Manage products, services &amp; customer enquiries
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-username"
                className="text-xs font-semibold text-[#0b2a4a]"
              >
                Admin Username / Email
              </label>
              <input
                id="admin-username"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin@ashainfinityglobal.com"
                className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-password"
                className="text-xs font-semibold text-[#0b2a4a]"
              >
                Admin Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 pr-10 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:outline-none"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-[#0b2a4a]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {loginError && (
              <p className="text-xs font-medium text-rose-600">{loginError}</p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-lg bg-[#0b2a4a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#143d66] disabled:opacity-60"
            >
              {loggingIn ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-5 border-t border-slate-100 pt-4 text-center">
            <Link
              href="/"
              className="text-xs font-semibold text-slate-600 hover:text-[#0b2a4a]"
            >
              ← Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const updateEnquiryStatus = async (id: number, status: string) => {
    const res = await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status } : e))
      );
      notify("Enquiry status updated.");
    }
  };

  const deleteEnquiry = async (id: number) => {
    const res = await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      notify("Enquiry removed.");
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newProdName,
        category: newProdCategory,
        shortDescription: newProdDesc,
        highlights: newProdHighlights
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        imageWebp: newProdImage,
        sortOrder: products.length + 1,
      }),
    });
    if (res.ok) {
      setNewProdName("");
      setNewProdDesc("");
      setNewProdHighlights("");
      await refreshAdminData();
      notify("Product added to live catalog.");
    }
  };

  const toggleProductActive = async (prod: Product) => {
    const res = await fetch(`/api/products/${prod.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !prod.is_active }),
    });
    if (res.ok) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === prod.id ? { ...p, is_active: !prod.is_active } : p
        )
      );
      notify(`Updated visibility for ${prod.name}.`);
    }
  };

  const deleteProduct = async (id: number) => {
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      notify("Product deleted.");
    }
  };

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newSvcTitle,
        badge: newSvcBadge,
        shortDesc: newSvcDesc,
        included: newSvcIncluded
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        sortOrder: services.length + 1,
      }),
    });
    if (res.ok) {
      setNewSvcTitle("");
      setNewSvcDesc("");
      setNewSvcIncluded("");
      await refreshAdminData();
      notify("Service added.");
    }
  };

  const toggleServiceActive = async (svc: ServiceItem) => {
    const res = await fetch(`/api/services/${svc.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !svc.is_active }),
    });
    if (res.ok) {
      setServices((prev) =>
        prev.map((s) =>
          s.id === svc.id ? { ...s, is_active: !svc.is_active } : s
        )
      );
      notify(`Updated visibility for ${svc.title}.`);
    }
  };

  const deleteService = async (id: number) => {
    const res = await fetch(`/api/services/${id}`, { method: "DELETE" });
    if (res.ok) {
      setServices((prev) => prev.filter((s) => s.id !== id));
      notify("Service deleted.");
    }
  };

  const handleSaveBusiness = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/business", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: business.name,
        tagline: business.tagline,
        founder: business.founder,
        gstNumber: business.gst_number,
        phoneDisplay: business.phone_display,
        phoneRaw: business.phone_raw,
        email: business.email,
        addressFull: business.address_full,
        instagramUrl: business.instagram_url,
        linkedinUrl: business.linkedin_url,
        indiamartUrl: business.indiamart_url,
      }),
    });
    if (res.ok) {
      notify("Business details saved to Postgres.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.webp"
              alt={business.name}
              width={36}
              height={36}
              className="h-9 w-9 rounded-full border border-slate-200"
            />
            <div>
              <h1 className="text-base font-extrabold text-[#0b2a4a]">
                {business.name} — Admin Console
              </h1>
              <p className="text-xs text-slate-500">
                Connected to Vercel Prisma Postgres
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-[#0b2a4a] hover:bg-slate-50"
            >
              View Live Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {statusMessage && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          <button
            type="button"
            onClick={() => setTab("enquiries")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === "enquiries"
                ? "bg-[#0b2a4a] text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            <Inbox className="h-4 w-4" />
            <span>Enquiries ({enquiries.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("products")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === "products"
                ? "bg-[#0b2a4a] text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            <Package className="h-4 w-4" />
            <span>Products ({products.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("services")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === "services"
                ? "bg-[#0b2a4a] text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            <Wrench className="h-4 w-4" />
            <span>Services ({services.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("business")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === "business"
                ? "bg-[#0b2a4a] text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            <Building2 className="h-4 w-4" />
            <span>Business Info</span>
          </button>
        </div>

        {/* ENQUIRIES TAB */}
        {tab === "enquiries" && (
          <section className="mt-6 space-y-4">
            {enquiries.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                <p className="text-sm font-semibold text-[#0b2a4a]">
                  No customer enquiries yet.
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Submissions from the website enquiry form appear here automatically.
                </p>
              </div>
            ) : (
              enquiries.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs font-bold text-amber-700">
                        {item.referenceId}
                      </span>
                      <h2 className="mt-0.5 text-base font-bold text-[#0b2a4a]">
                        {item.contactName} · {item.companyName}
                      </h2>
                      <p className="text-xs text-slate-600">
                        {item.email} {item.phone ? `· ${item.phone}` : ""} · Target:{" "}
                        {item.destinationPort}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        aria-label={`Status for ${item.referenceId}`}
                        value={item.status}
                        onChange={(e) =>
                          updateEnquiryStatus(item.id, e.target.value)
                        }
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0b2a4a]"
                      >
                        <option value="NEW">NEW</option>
                        <option value="CONTACTED">CONTACTED</option>
                        <option value="QUOTED">QUOTED</option>
                        <option value="CLOSED">CLOSED</option>
                      </select>
                      <button
                        type="button"
                        aria-label="Delete enquiry"
                        onClick={() => deleteEnquiry(item.id)}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                    <strong>Topic:</strong> {item.commodity} ·{" "}
                    <strong>Volume:</strong> {item.quantityMt} ·{" "}
                    <strong>Incoterm:</strong> {item.incoterm}
                    {item.notes ? <p className="mt-1">{item.notes}</p> : null}
                  </div>
                </div>
              ))
            )}
          </section>
        )}

        {/* PRODUCTS TAB */}
        {tab === "products" && (
          <section className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddProduct}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 h-fit"
            >
              <h2 className="flex items-center gap-2 text-base font-bold text-[#0b2a4a]">
                <Plus className="h-4 w-4" />
                <span>Add New Product</span>
              </h2>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#0b2a4a]">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  placeholder="e.g. Turmeric Powder"
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0b2a4a]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-[#0b2a4a]">
                    Category
                  </label>
                  <input
                    type="text"
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0b2a4a]"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-[#0b2a4a]">
                    Image
                  </label>
                  <select
                    value={newProdImage}
                    onChange={(e) => setNewProdImage(e.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0b2a4a]"
                  >
                    {IMAGE_CHOICES.map((img) => (
                      <option key={img.value} value={img.value}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#0b2a4a]">
                  Short Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0b2a4a]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#0b2a4a]">
                  Highlights (one per line)
                </label>
                <textarea
                  rows={3}
                  value={newProdHighlights}
                  onChange={(e) => setNewProdHighlights(e.target.value)}
                  placeholder={"Export grade sorting\n25 kg PP bags\nSea & air freight"}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0b2a4a]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#0b2a4a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#143d66]"
              >
                Save Product
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {products.map((prod) => (
                <div
                  key={prod.id}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                      <Image
                        src={prod.image_webp}
                        alt={prod.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase text-amber-700">
                        {prod.category}
                      </span>
                      <h3 className="text-sm font-bold text-[#0b2a4a]">
                        {prod.name}
                      </h3>
                      <p className="line-clamp-1 text-xs text-slate-500">
                        {prod.short_description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleProductActive(prod)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                        prod.is_active
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-slate-200 bg-slate-100 text-slate-600"
                      }`}
                    >
                      {prod.is_active ? (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>Visible</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>Hidden</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${prod.name}`}
                      onClick={() => deleteProduct(prod.id)}
                      className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SERVICES TAB */}
        {tab === "services" && (
          <section className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddService}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 h-fit"
            >
              <h2 className="flex items-center gap-2 text-base font-bold text-[#0b2a4a]">
                <Plus className="h-4 w-4" />
                <span>Add New Service</span>
              </h2>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#0b2a4a]">
                  Service Title *
                </label>
                <input
                  type="text"
                  required
                  value={newSvcTitle}
                  onChange={(e) => setNewSvcTitle(e.target.value)}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0b2a4a]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#0b2a4a]">
                  Badge
                </label>
                <input
                  type="text"
                  value={newSvcBadge}
                  onChange={(e) => setNewSvcBadge(e.target.value)}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0b2a4a]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#0b2a4a]">
                  Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={newSvcDesc}
                  onChange={(e) => setNewSvcDesc(e.target.value)}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0b2a4a]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#0b2a4a]">
                  Included Points (one per line)
                </label>
                <textarea
                  rows={3}
                  value={newSvcIncluded}
                  onChange={(e) => setNewSvcIncluded(e.target.value)}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0b2a4a]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#0b2a4a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#143d66]"
              >
                Save Service
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {services.map((svc) => (
                <div
                  key={svc.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase text-amber-700">
                      {svc.badge}
                    </span>
                    <h3 className="text-sm font-bold text-[#0b2a4a]">
                      {svc.title}
                    </h3>
                    <p className="text-xs text-slate-500">{svc.short_desc}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleServiceActive(svc)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                        svc.is_active
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-slate-200 bg-slate-100 text-slate-600"
                      }`}
                    >
                      {svc.is_active ? "Visible" : "Hidden"}
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${svc.title}`}
                      onClick={() => deleteService(svc.id)}
                      className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* BUSINESS INFO TAB */}
        {tab === "business" && (
          <form
            onSubmit={handleSaveBusiness}
            className="mt-6 max-w-3xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6"
          >
            <h2 className="text-base font-bold text-[#0b2a4a]">
              Company &amp; Contact Settings
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#0b2a4a]">
                  Business Name
                </label>
                <input
                  type="text"
                  value={business.name}
                  onChange={(e) =>
                    setBusiness({ ...business, name: e.target.value })
                  }
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0b2a4a]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#0b2a4a]">
                  Proprietor / Contact
                </label>
                <input
                  type="text"
                  value={business.founder}
                  onChange={(e) =>
                    setBusiness({ ...business, founder: e.target.value })
                  }
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0b2a4a]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#0b2a4a]">
                  GSTIN
                </label>
                <input
                  type="text"
                  value={business.gst_number}
                  onChange={(e) =>
                    setBusiness({ ...business, gst_number: e.target.value })
                  }
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0b2a4a]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#0b2a4a]">
                  Email
                </label>
                <input
                  type="email"
                  value={business.email}
                  onChange={(e) =>
                    setBusiness({ ...business, email: e.target.value })
                  }
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0b2a4a]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#0b2a4a]">
                  Phone Display
                </label>
                <input
                  type="text"
                  value={business.phone_display}
                  onChange={(e) =>
                    setBusiness({ ...business, phone_display: e.target.value })
                  }
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0b2a4a]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#0b2a4a]">
                  WhatsApp Digits (e.g. 917769960473)
                </label>
                <input
                  type="text"
                  value={business.phone_raw}
                  onChange={(e) =>
                    setBusiness({ ...business, phone_raw: e.target.value })
                  }
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0b2a4a]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#0b2a4a]">
                Tagline
              </label>
              <input
                type="text"
                value={business.tagline}
                onChange={(e) =>
                  setBusiness({ ...business, tagline: e.target.value })
                }
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0b2a4a]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#0b2a4a]">
                Full Office Address
              </label>
              <input
                type="text"
                value={business.address_full}
                onChange={(e) =>
                  setBusiness({ ...business, address_full: e.target.value })
                }
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0b2a4a]"
              />
            </div>

            <button
              type="submit"
              className="rounded-lg bg-[#0b2a4a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#143d66]"
            >
              Save Business Details
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
