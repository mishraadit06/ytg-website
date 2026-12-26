"use client";

import { useState } from "react";
import { Download, Lock, RefreshCw } from "lucide-react";
import type { EnquiryRecord } from "@/lib/db";
import { enquiryStatuses, type EnquiryStatus } from "@/lib/validation";

export default function AdminEnquiriesPage() {
  const [token, setToken] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchEnquiries = async (accessToken: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/enquiries/", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const data = (await res.json()) as {
        enquiries?: EnquiryRecord[];
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Authentication failed.");
        setAuthenticated(false);
        return;
      }
      setEnquiries(data.enquiries ?? []);
      setAuthenticated(true);
    } catch {
      setError("Network error while loading enquiries.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!token.trim()) return;
    void fetchEnquiries(token.trim());
  };

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    try {
      const res = await fetch("/api/admin/enquiries/", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token.trim()}`,
        },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) return;
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    } catch {
      // keep existing state on network error
    }
  };

  const handleDownloadCsv = async () => {
    const res = await fetch("/api/admin/enquiries/?format=csv", {
      headers: { Authorization: `Bearer ${token.trim()}` },
    });
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ytg-enquiries.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return (
      <section className="mx-auto max-w-md px-4 py-20 sm:px-6">
        <div className="rounded-2xl border border-[#dce4f0] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-2 text-[#082F66]">
            <Lock className="h-5 w-5 text-[#159447]" />
            <h1 className="text-xl font-bold">Admin Enquiry Viewer</h1>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Enter your configured <code>ADMIN_ACCESS_TOKEN</code> to view and
            export enquiries.
          </p>

          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="adminToken"
                className="block text-sm font-semibold text-[#082F66]"
              >
                Access Token
              </label>
              <input
                id="adminToken"
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                required
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#159447] focus:outline-none"
              />
            </div>

            {error && <p className="text-xs text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#082F66] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#051e42] disabled:opacity-70"
            >
              {loading ? "Verifying..." : "View Enquiries"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#082F66]">
            Client Enquiries ({enquiries.length})
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Protected internal view. Update status or export CSV.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void fetchEnquiries(token.trim())}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#082F66] hover:bg-slate-50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
          <button
            type="button"
            onClick={() => void handleDownloadCsv()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#159447] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#107638]"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto rounded-xl border border-[#dce4f0] bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
          <thead className="bg-[#f6f8fb] text-[#082F66]">
            <tr>
              <th className="px-4 py-3 font-semibold">Date</th>
              <th className="px-4 py-3 font-semibold">Client</th>
              <th className="px-4 py-3 font-semibold">Service</th>
              <th className="px-4 py-3 font-semibold">Requirement</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {enquiries.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                  No enquiries recorded yet.
                </td>
              </tr>
            ) : (
              enquiries.map((item) => (
                <tr key={item.id} className="align-top">
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                    {new Date(item.created_at).toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-[#082F66]">{item.full_name}</p>
                    <p className="text-slate-600">{item.mobile}</p>
                    <p className="text-slate-600">{item.email}</p>
                    {item.entity_type && (
                      <p className="mt-1 text-[11px] text-slate-500">
                        Entity: {item.entity_type}
                      </p>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-[#082F66]">
                    {item.service_required}
                  </td>
                  <td className="max-w-md px-4 py-3 text-slate-700">
                    {item.requirement_summary}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      aria-label={`Status for ${item.full_name}`}
                      value={item.status}
                      onChange={(e) =>
                        void handleStatusChange(
                          item.id,
                          e.target.value as EnquiryStatus
                        )
                      }
                      className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#082F66]"
                    >
                      {enquiryStatuses.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
