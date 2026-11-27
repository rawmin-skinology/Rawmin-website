"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Inbox, 
  Search, 
  RefreshCw, 
  Mail, 
  Phone, 
  Calendar, 
  FileSpreadsheet,
  Lock,
  LogOut,
  ShieldCheck,
  KeyRound,
  ArrowRight,
  MessageSquare,
  AlertCircle
} from "lucide-react";
import type { Inquiry } from "@/lib/inquiries";

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [submittingAuth, setSubmittingAuth] = useState(false);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/inquiries", { cache: "no-store" });
      if (res.status === 401) {
        setIsAuthenticated(false);
        setInquiries([]);
        return;
      }

      const data = await res.json();
      if (data.ok && Array.isArray(data.inquiries)) {
        setIsAuthenticated(true);
        setInquiries(data.inquiries);
        if (data.inquiries.length > 0 && !selectedInquiry) {
          setSelectedInquiry(data.inquiries[0]);
        }
      } else {
        setIsAuthenticated(false);
      }
    } catch (e) {
      console.error("Failed to load inquiries", e);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setSubmittingAuth(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Authentication failed.");
      }

      setPassword("");
      setIsAuthenticated(true);
      fetchInquiries();
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : "Invalid password.");
    } finally {
      setSubmittingAuth(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/login", { method: "DELETE" });
      setIsAuthenticated(false);
      setInquiries([]);
      setSelectedInquiry(null);
    } catch (e) {
      console.error("Logout failed", e);
    }
  };

  const filtered = inquiries.filter((item) => {
    const q = search.toLowerCase();
    return (
      item.name?.toLowerCase().includes(q) ||
      item.company?.toLowerCase().includes(q) ||
      item.email?.toLowerCase().includes(q) ||
      item.phone?.toLowerCase().includes(q) ||
      item.category?.toLowerCase().includes(q) ||
      item.lookingFor?.toLowerCase().includes(q) ||
      item.message?.toLowerCase().includes(q)
    );
  });

  const exportCSV = () => {
    if (inquiries.length === 0) return;
    const headers = ["ID", "Date", "Name", "Company", "Email", "Phone", "Country", "Category", "Looking For", "MOQ", "Message"];
    const rows = inquiries.map((i) => [
      i.id,
      new Date(i.createdAt).toLocaleString(),
      `"${(i.name || "").replace(/"/g, '""')}"`,
      `"${(i.company || "").replace(/"/g, '""')}"`,
      `"${(i.email || "").replace(/"/g, '""')}"`,
      `"${(i.phone || "").replace(/"/g, '""')}"`,
      `"${(i.country || "").replace(/"/g, '""')}"`,
      `"${(i.category || "").replace(/"/g, '""')}"`,
      `"${(i.lookingFor || "").replace(/"/g, '""')}"`,
      `"${(i.quantity || "").replace(/"/g, '""')}"`,
      `"${(i.message || "").replace(/"/g, '""')}"`,
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `rawmin-inquiries-${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // If unauthenticated, display the secure admin login view
  if (isAuthenticated === false) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white/95 backdrop-blur-md rounded-3xl border border-stone-200/90 shadow-xl shadow-stone-900/5 p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#2CB6C4]/10 text-[#2CB6C4] flex items-center justify-center mx-auto mb-5 shadow-sm">
            <Lock className="w-7 h-7" />
          </div>
          <span className="text-[11px] font-semibold text-[#B89A60] uppercase tracking-[0.15em] block mb-1">
            Private Admin Portal
          </span>
          <h1 className="text-2xl font-serif font-medium text-[#121614] tracking-tight">
            Authentication Required
          </h1>
          <p className="text-xs text-stone-500 mt-2 leading-relaxed">
            Customer inquiries and formulation project briefs are confidential. Enter your administrator password to proceed.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4 text-left">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                Admin Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="Enter administrator secret key..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 bg-stone-50 text-sm focus:bg-white focus:outline-none focus:border-[#2CB6C4] focus:ring-4 focus:ring-[#2CB6C4]/10 transition-all"
                />
              </div>
            </div>

            {authError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submittingAuth}
              className="apple-press w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#121614] hover:bg-stone-800 text-white font-semibold py-3.5 text-xs uppercase tracking-widest transition-all shadow-md active:scale-95 disabled:opacity-50"
            >
              <span>{submittingAuth ? "Verifying..." : "Unlock Dashboard"}</span>
              <ArrowRight className="w-4 h-4 text-[#8DE3E8]" />
            </button>
          </form>

          <p className="text-[11px] text-stone-400 mt-6 font-mono">
            Protected by HttpOnly Session Cookies • SHA-256
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#121614] pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-stone-200">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-[#2CB6C4]/10 text-[#2CB6C4] text-[11px] font-semibold tracking-wider uppercase">
                Admin Console
              </span>
              <span className="text-xs text-stone-400">•</span>
              <span className="text-xs text-stone-500 font-mono">
                data/inquiries.jsonl
              </span>
            </div>
            <h1 className="text-3xl font-serif font-medium tracking-tight text-[#121614]">
              Website Leads &amp; Formulation Inquiries
            </h1>
            <p className="text-stone-600 text-sm mt-1">
              Total received submissions: <strong className="text-stone-900">{inquiries.length}</strong>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchInquiries}
              disabled={loading}
              className="apple-press inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-stone-200 hover:border-stone-300 text-xs font-medium text-stone-700 shadow-sm transition-all"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-[#2CB6C4]" : ""}`} />
              <span>Refresh</span>
            </button>

            <button
              onClick={exportCSV}
              disabled={inquiries.length === 0}
              className="apple-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#121614] hover:bg-stone-800 text-white text-xs font-medium shadow-sm transition-all"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#8DE3E8]" />
              <span>Export to CSV</span>
            </button>

            <button
              onClick={handleLogout}
              className="apple-press inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Content layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-8">
          {/* Left: Inquiries list */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search leads by name, brand, category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-white text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#2CB6C4] focus:ring-2 focus:ring-[#2CB6C4]/10 transition-all"
              />
            </div>

            {loading ? (
              <div className="p-12 text-center bg-white rounded-2xl border border-stone-200 text-stone-400 text-sm">
                <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-[#2CB6C4]" />
                Loading inquiries...
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-2xl border border-stone-200 text-stone-500 text-sm">
                <Inbox className="w-8 h-8 text-stone-300 mx-auto mb-2" />
                No inquiries match your criteria.
              </div>
            ) : (
              <div className="space-y-2.5 max-h-[700px] overflow-y-auto pr-1">
                {filtered.map((item) => {
                  const isSelected = selectedInquiry?.id === item.id;
                  const dateStr = new Date(item.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  });

                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedInquiry(item)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                        isSelected
                          ? "bg-white border-[#2CB6C4] shadow-md shadow-[#2CB6C4]/5 ring-1 ring-[#2CB6C4]"
                          : "bg-white/80 hover:bg-white border-stone-200 hover:border-stone-300"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <span className="font-semibold text-sm text-[#121614] truncate">
                          {item.company || item.name}
                        </span>
                        <span className="text-[10px] font-mono text-stone-400 shrink-0">
                          {dateStr}
                        </span>
                      </div>
                      <div className="text-xs text-stone-600 mb-2 truncate">
                        Contact: {item.name} • {item.email}
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        {item.category && (
                          <span className="px-2 py-0.5 rounded-full bg-stone-100 text-[10px] font-medium text-stone-700">
                            {item.category}
                          </span>
                        )}
                        {item.lookingFor && (
                          <span className="px-2 py-0.5 rounded-full bg-[#2CB6C4]/10 text-[10px] font-medium text-[#2CB6C4]">
                            {item.lookingFor}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Selected Inquiry Detail View */}
          <div className="lg:col-span-7">
            {selectedInquiry ? (
              <div className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-stone-100 gap-4">
                  <div>
                    <span className="text-[11px] font-semibold text-[#B89A60] uppercase tracking-wider block mb-1">
                      Lead Details
                    </span>
                    <h2 className="text-2xl font-serif text-[#121614]">
                      {selectedInquiry.company || selectedInquiry.name}
                    </h2>
                    <p className="text-xs text-stone-400 font-mono mt-0.5">
                      Submitted on {new Date(selectedInquiry.createdAt).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${selectedInquiry.email}?subject=Regarding your RAWMIN SKINOLOGY formulation inquiry`}
                      className="apple-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2CB6C4] hover:bg-[#254836] text-white text-xs font-medium shadow-sm transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Reply via Email</span>
                    </a>
                    {selectedInquiry.phone && (
                      <a
                        href={`https://wa.me/${selectedInquiry.phone.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="apple-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium shadow-sm transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Key metadata grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-6 border-b border-stone-100">
                  <div className="space-y-1">
                    <span className="text-[11px] uppercase tracking-wider text-stone-400 font-medium block">
                      Contact Person
                    </span>
                    <span className="text-sm font-semibold text-stone-900 block">
                      {selectedInquiry.name}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] uppercase tracking-wider text-stone-400 font-medium block">
                      Email Address
                    </span>
                    <a href={`mailto:${selectedInquiry.email}`} className="text-sm font-medium text-[#2CB6C4] hover:underline block truncate">
                      {selectedInquiry.email}
                    </a>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] uppercase tracking-wider text-stone-400 font-medium block">
                      Phone Number
                    </span>
                    <a href={`tel:${selectedInquiry.phone}`} className="text-sm font-medium text-stone-800 hover:underline block">
                      {selectedInquiry.phone}
                    </a>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] uppercase tracking-wider text-stone-400 font-medium block">
                      Product Category
                    </span>
                    <span className="text-sm font-semibold text-stone-800 block">
                      {selectedInquiry.category || "Not specified"}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] uppercase tracking-wider text-stone-400 font-medium block">
                      Service / Model
                    </span>
                    <span className="text-sm font-semibold text-[#2CB6C4] block">
                      {selectedInquiry.lookingFor || "Custom Formulation"}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] uppercase tracking-wider text-stone-400 font-medium block">
                      MOQ / Scale
                    </span>
                    <span className="text-sm font-semibold text-stone-800 block">
                      {selectedInquiry.quantity || "Not specified"}
                    </span>
                  </div>
                </div>

                {/* Brief Message */}
                <div className="pt-6">
                  <span className="text-[11px] uppercase tracking-wider text-stone-400 font-medium block mb-2">
                    Formulation Brief / Requirements:
                  </span>
                  <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 text-sm text-stone-800 leading-relaxed whitespace-pre-wrap font-sans">
                    {selectedInquiry.message}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-stone-200/80 p-12 text-center text-stone-400">
                Select an inquiry from the list to view its complete details.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
