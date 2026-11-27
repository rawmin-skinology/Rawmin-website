"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Lock,
  Mail,
  Phone,
  Building,
  Calendar,
  Download,
  Search,
  Filter,
  LogOut,
  RefreshCw,
  ExternalLink,
  MessageSquare,
  Package,
  Layers,
  Sparkles,
  CheckCircle,
  Clock,
  ArrowRight,
  AlertCircle,
  Send
} from "lucide-react";
import { SITE } from "@/lib/constants";

interface Inquiry {
  id: string | number;
  createdAt: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  country?: string;
  category?: string;
  lookingFor?: string;
  quantity?: string;
  message: string;
  referenceFile?: string;
  emailStatus?: "sent" | "failed" | "pending";
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [retryingEmailId, setRetryingEmailId] = useState<string | number | null>(null);
  const [retryMessage, setRetryMessage] = useState<string | null>(null);

  // Check auth on load
  const checkAuth = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/me");
      if (res.ok) {
        setAuthenticated(true);
      } else {
        setAuthenticated(false);
      }
    } catch {
      setAuthenticated(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // Load inquiries from SQLite Database
  const loadInquiries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/inquiries");
      if (res.ok) {
        const data = await res.json();
        setInquiries(data.inquiries || []);
      } else if (res.status === 401) {
        setAuthenticated(false);
      }
    } catch {
      // Failed to load
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadInquiries();
    }
  }, [authenticated, loadInquiries]);

  // Handle Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (res.ok) {
        setAuthenticated(true);
        setPassword("");
      } else {
        setLoginError(data.error || "Incorrect password. Default dev password is rawmin2026.");
      }
    } catch {
      setLoginError("Failed to sign in. Please verify your connection.");
    } finally {
      setLoggingIn(false);
    }
  };

  // Handle Logout
  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      setAuthenticated(false);
      setInquiries([]);
    }
  };

  // Retry sending notification email
  const handleRetryEmail = async (id: string | number) => {
    setRetryingEmailId(id);
    setRetryMessage(null);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "retry_email", id }),
      });
      const data = await res.json();
      if (data.ok) {
        setRetryMessage(`Notification email successfully sent for Lead #${id}`);
        loadInquiries();
      } else {
        setRetryMessage(`Email attempt failed: ${data.error || "Check SMTP settings in environment"}`);
      }
    } catch {
      setRetryMessage("Failed to connect to email service.");
    } finally {
      setRetryingEmailId(null);
    }
  };

  // Filter inquiries
  const filtered = inquiries.filter((item) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      item.name?.toLowerCase().includes(q) ||
      item.company?.toLowerCase().includes(q) ||
      item.email?.toLowerCase().includes(q) ||
      item.phone?.toLowerCase().includes(q) ||
      item.message?.toLowerCase().includes(q) ||
      item.category?.toLowerCase().includes(q);

    const matchesCategory =
      categoryFilter === "all" || item.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  // Export to CSV
  const handleExportCSV = () => {
    if (filtered.length === 0) return;

    const headers = [
      "ID",
      "Date",
      "Full Name",
      "Company Name",
      "Email",
      "Phone",
      "Country",
      "Product Category",
      "Looking For",
      "Quantity / MOQ",
      "Email Notification Status",
      "Message Requirements",
    ];

    const rows = filtered.map((inq) => [
      `"${inq.id}"`,
      `"${new Date(inq.createdAt).toLocaleString("en-IN")}"`,
      `"${(inq.name || "").replace(/"/g, '""')}"`,
      `"${(inq.company || "").replace(/"/g, '""')}"`,
      `"${(inq.email || "").replace(/"/g, '""')}"`,
      `"${(inq.phone || "").replace(/"/g, '""')}"`,
      `"${(inq.country || "").replace(/"/g, '""')}"`,
      `"${(inq.category || "").replace(/"/g, '""')}"`,
      `"${(inq.lookingFor || "").replace(/"/g, '""')}"`,
      `"${(inq.quantity || "").replace(/"/g, '""')}"`,
      `"${inq.emailStatus || "pending"}"`,
      `"${(inq.message || "").replace(/"/g, '""').replace(/\n/g, " ")}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `rawmin-inquiries-${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Categories present in submissions
  const allCategories = Array.from(
    new Set(inquiries.map((i) => i.category).filter(Boolean))
  );

  // Loading state
  if (authenticated === null) {
    return (
      <div className="min-h-screen bg-[#FBF9F5] flex items-center justify-center">
        <div className="flex items-center gap-3 text-[#187580] font-mono text-sm">
          <RefreshCw className="w-5 h-5 animate-spin" />
          <span>Connecting to RAWMIN Admin...</span>
        </div>
      </div>
    );
  }

  // Login Screen
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#E6F7F9] via-[#FBF9F5] to-[#E3F5F7] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-[#2CB6C4]/30 shadow-2xl p-8 sm:p-10 space-y-6">
          <div className="text-center space-y-3">
            <Link href="/" className="inline-block">
              <div className="bg-[#FBF9F5] p-3 rounded-2xl inline-block border border-[#2CB6C4]/20 shadow-xs">
                <Image
                  src={SITE.logoSrc}
                  alt={SITE.logoAlt}
                  width={150}
                  height={50}
                  className="object-contain"
                />
              </div>
            </Link>
            <h1 className="text-2xl font-bold text-[#16393C] tracking-tight">
              Admin Access Portal
            </h1>
            <p className="text-xs text-[#274F54] leading-relaxed">
              Sign in to view customer inquiries, project briefs, and manage submissions.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="password"
                className="block text-xs font-mono uppercase tracking-wider text-[#16393C]/80 mb-2 font-semibold"
              >
                Admin Security Key / Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  required
                  autoFocus
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#2CB6C4]/30 bg-[#FBF9F5] text-sm text-[#16393C] focus:outline-none focus:ring-2 focus:ring-[#2CB6C4] transition"
                />
                <Lock className="w-4 h-4 text-[#2CB6C4] absolute left-3.5 top-3.5" />
              </div>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs leading-relaxed">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#2CB6C4] text-white py-3.5 rounded-xl text-xs font-mono uppercase tracking-wider font-semibold hover:bg-[#239DAA] transition shadow-md active:scale-[0.99] disabled:opacity-50"
            >
              <span>{loggingIn ? "Verifying..." : "Sign In to Admin"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-4 border-t border-[#E8F8F9] text-center">
            <Link
              href="/"
              className="text-xs text-[#187580] hover:underline font-medium"
            >
              ← Back to RAWMIN Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated Dashboard
  return (
    <div className="min-h-screen bg-[#F7FAF9] text-[#16393C]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#2CB6C4]/20 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="inline-block">
              <Image
                src={SITE.logoSrc}
                alt={SITE.logoAlt}
                width={120}
                height={40}
                className="object-contain"
              />
            </Link>
            <div className="h-6 w-px bg-stone-200 hidden sm:block" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#187580] hidden sm:inline">
              Inquiry Management Console (Database + Email)
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadInquiries}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#2CB6C4]/30 text-xs font-medium text-[#187580] hover:bg-[#EDF8F9] transition"
              title="Refresh list"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              onClick={handleExportCSV}
              disabled={filtered.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2CB6C4] text-white text-xs font-medium hover:bg-[#239DAA] transition shadow-xs disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV ({filtered.length})</span>
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-medium text-red-600 hover:bg-red-50 transition"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {retryMessage && (
          <div className="p-4 rounded-2xl bg-white border border-[#2CB6C4]/30 shadow-xs flex items-center justify-between text-xs text-[#16393C]">
            <span>{retryMessage}</span>
            <button
              onClick={() => setRetryMessage(null)}
              className="text-[#187580] font-bold px-2 py-1 hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-[#2CB6C4]/20 shadow-xs">
            <div className="flex items-center justify-between text-xs text-[#187580] font-mono uppercase tracking-wider">
              <span>Database Records</span>
              <Package className="w-4 h-4 text-[#2CB6C4]" />
            </div>
            <p className="text-3xl font-bold text-[#16393C] mt-2">
              {inquiries.length}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#2CB6C4]/20 shadow-xs">
            <div className="flex items-center justify-between text-xs text-[#187580] font-mono uppercase tracking-wider">
              <span>Email Delivery</span>
              <Mail className="w-4 h-4 text-[#2CB6C4]" />
            </div>
            <p className="text-sm font-semibold text-[#16393C] mt-2">
              info@rawminskinology.com
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#2CB6C4]/20 shadow-xs">
            <div className="flex items-center justify-between text-xs text-[#187580] font-mono uppercase tracking-wider">
              <span>Top Category</span>
              <Layers className="w-4 h-4 text-[#2CB6C4]" />
            </div>
            <p className="text-sm font-semibold text-[#16393C] mt-2 truncate">
              {allCategories[0] || "Skin Care"}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#2CB6C4]/20 shadow-xs">
            <div className="flex items-center justify-between text-xs text-[#187580] font-mono uppercase tracking-wider">
              <span>Database Storage</span>
              <CheckCircle className="w-4 h-4 text-[#2CB6C4]" />
            </div>
            <p className="text-sm font-semibold text-[#16393C] mt-2">
              SQLite (rawmin.db)
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white p-4 rounded-2xl border border-[#2CB6C4]/20 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by client, brand, email, phone..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-stone-200 text-xs bg-[#FBF9F5] focus:outline-none focus:ring-2 focus:ring-[#2CB6C4]"
            />
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-[#187580] shrink-0" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full sm:w-48 px-3 py-2 rounded-xl border border-stone-200 text-xs bg-[#FBF9F5] focus:outline-none focus:ring-2 focus:ring-[#2CB6C4]"
            >
              <option value="all">All Categories ({inquiries.length})</option>
              {allCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Inquiries Table / List */}
        <div className="bg-white rounded-2xl border border-[#2CB6C4]/20 shadow-xs overflow-hidden">
          {loading && inquiries.length === 0 ? (
            <div className="p-12 text-center text-xs text-stone-500 font-mono">
              Loading customer inquiries from database...
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center space-y-2">
              <p className="text-sm font-semibold text-[#16393C]">
                No inquiries found
              </p>
              <p className="text-xs text-stone-500">
                {search || categoryFilter !== "all"
                  ? "Try adjusting your search query or category filter."
                  : "When customers submit the inquiry form on your website, their submissions will appear here in real-time."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#F0F9FA] text-[#187580] font-mono uppercase tracking-wider border-b border-[#2CB6C4]/20">
                    <th className="py-3 px-4 font-semibold">Lead ID &amp; Date</th>
                    <th className="py-3 px-4 font-semibold">Client &amp; Brand</th>
                    <th className="py-3 px-4 font-semibold">Contact Info</th>
                    <th className="py-3 px-4 font-semibold">Category &amp; Scope</th>
                    <th className="py-3 px-4 font-semibold">Email Notification</th>
                    <th className="py-3 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filtered.map((item) => (
                    <tr
                      key={item.id}
                      onClick={() => setSelectedInquiry(item)}
                      className="hover:bg-[#F7FCFD] cursor-pointer transition"
                    >
                      <td className="py-3 px-4 whitespace-nowrap font-mono text-stone-500">
                        <span className="font-bold text-[#187580]">#{item.id}</span>
                        <br />
                        <span className="text-[11px] text-stone-600">
                          {new Date(item.createdAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </td>

                      <td className="py-3 px-4">
                        <span className="font-semibold text-[#16393C] text-sm block">
                          {item.company}
                        </span>
                        <span className="text-stone-500">{item.name}</span>
                        {item.country && (
                          <span className="text-[10px] text-[#187580] font-medium block">
                            📍 {item.country}
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-4">
                        <a
                          href={`mailto:${item.email}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-[#187580] hover:underline font-medium block"
                        >
                          {item.email}
                        </a>
                        <a
                          href={`tel:${item.phone.replace(/[^0-9+]/g, "")}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-stone-600 hover:text-[#2CB6C4] block text-[11px]"
                        >
                          {item.phone}
                        </a>
                      </td>

                      <td className="py-3 px-4">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#2CB6C4]/15 text-[#187580] font-semibold text-[11px] mb-1">
                          {item.category || "General"}
                        </span>
                        <span className="block text-[11px] text-stone-500">
                          {item.lookingFor || "Custom Formulation"}
                        </span>
                        {item.quantity && (
                          <span className="block text-[10px] text-stone-400 font-mono">
                            Qty: {item.quantity}
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-4 whitespace-nowrap">
                        {item.emailStatus === "sent" ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-[11px]">
                            <CheckCircle className="w-3 h-3 text-emerald-600" />
                            <span>Email Sent</span>
                          </span>
                        ) : item.emailStatus === "failed" ? (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRetryEmail(item.id);
                            }}
                            disabled={retryingEmailId === item.id}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 font-semibold text-[11px] hover:bg-amber-100 transition"
                            title="Click to retry email notification"
                          >
                            <AlertCircle className="w-3 h-3 text-amber-600" />
                            <span>{retryingEmailId === item.id ? "Retrying..." : "Email Failed (Retry)"}</span>
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 text-stone-600 font-semibold text-[11px]">
                            <Clock className="w-3 h-3 text-stone-500" />
                            <span>Pending</span>
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                        <a
                          href={`https://wa.me/${item.phone.replace(/[^0-9]/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition font-medium text-[11px]"
                          title="Message on WhatsApp"
                        >
                          <MessageSquare className="w-3 h-3" />
                          <span>WhatsApp</span>
                        </a>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedInquiry(item);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#2CB6C4]/10 text-[#187580] hover:bg-[#2CB6C4]/20 transition font-medium text-[11px]"
                        >
                          <span>View Brief</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Inquiry Detail Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl border border-[#2CB6C4]/30 animate-in fade-in duration-200">
            <div className="flex items-start justify-between border-b border-stone-100 pb-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#187580] font-semibold">
                  Database Lead #{selectedInquiry.id}
                </span>
                <h3 className="text-xl font-bold text-[#16393C] mt-1">
                  {selectedInquiry.company}
                </h3>
                <p className="text-xs text-stone-500">
                  Submitted on{" "}
                  {new Date(selectedInquiry.createdAt).toLocaleString("en-IN")}
                </p>
              </div>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="w-8 h-8 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 flex items-center justify-center text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="bg-[#F7FAFA] p-3 rounded-xl border border-stone-100">
                <span className="text-stone-400 font-mono uppercase block mb-1">
                  Contact Person
                </span>
                <span className="font-semibold text-[#16393C] text-sm">
                  {selectedInquiry.name}
                </span>
              </div>

              <div className="bg-[#F7FAFA] p-3 rounded-xl border border-stone-100">
                <span className="text-stone-400 font-mono uppercase block mb-1">
                  Country
                </span>
                <span className="font-semibold text-[#16393C] text-sm">
                  {selectedInquiry.country || "India"}
                </span>
              </div>

              <div className="bg-[#F7FAFA] p-3 rounded-xl border border-stone-100">
                <span className="text-stone-400 font-mono uppercase block mb-1">
                  Email
                </span>
                <a
                  href={`mailto:${selectedInquiry.email}`}
                  className="font-semibold text-[#187580] hover:underline"
                >
                  {selectedInquiry.email}
                </a>
              </div>

              <div className="bg-[#F7FAFA] p-3 rounded-xl border border-stone-100">
                <span className="text-stone-400 font-mono uppercase block mb-1">
                  Phone
                </span>
                <a
                  href={`tel:${selectedInquiry.phone.replace(/[^0-9+]/g, "")}`}
                  className="font-semibold text-[#16393C] hover:underline"
                >
                  {selectedInquiry.phone}
                </a>
              </div>

              <div className="bg-[#F7FAFA] p-3 rounded-xl border border-stone-100">
                <span className="text-stone-400 font-mono uppercase block mb-1">
                  Category
                </span>
                <span className="font-semibold text-[#16393C]">
                  {selectedInquiry.category || "Skin Care"}
                </span>
              </div>

              <div className="bg-[#F7FAFA] p-3 rounded-xl border border-stone-100">
                <span className="text-stone-400 font-mono uppercase block mb-1">
                  Target Quantity
                </span>
                <span className="font-semibold text-[#16393C]">
                  {selectedInquiry.quantity || "Standard Launch"}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#187580] font-semibold block">
                Project Requirements &amp; Message
              </span>
              <div className="bg-[#FBF9F5] p-4 rounded-xl border border-stone-200 text-xs text-[#16393C] leading-relaxed whitespace-pre-wrap">
                {selectedInquiry.message}
              </div>
            </div>

            <div className="p-3 bg-[#F0F9FA] rounded-xl border border-[#2CB6C4]/20 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#187580]" />
                <span className="font-medium text-[#16393C]">
                  Email Notification to info@rawminskinology.com:
                </span>
                <span className="font-bold text-[#187580]">
                  {selectedInquiry.emailStatus === "sent" ? "Delivered" : selectedInquiry.emailStatus === "failed" ? "Failed" : "Pending"}
                </span>
              </div>
              <button
                onClick={() => handleRetryEmail(selectedInquiry.id)}
                disabled={retryingEmailId === selectedInquiry.id}
                className="text-[11px] font-semibold text-[#187580] underline hover:text-[#2CB6C4]"
              >
                {retryingEmailId === selectedInquiry.id ? "Sending..." : "Resend Notification"}
              </button>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={`mailto:${selectedInquiry.email}?subject=RAWMIN Skinology Quotation / Inquiry for ${encodeURIComponent(selectedInquiry.company)}`}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#2CB6C4] text-white py-3 rounded-xl text-xs font-semibold hover:bg-[#239DAA] transition shadow-xs"
              >
                <Mail className="w-4 h-4" />
                <span>Reply to Client</span>
              </a>
              <a
                href={`https://wa.me/${selectedInquiry.phone.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 text-white py-3 rounded-xl text-xs font-semibold hover:bg-emerald-700 transition shadow-xs"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Client</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
