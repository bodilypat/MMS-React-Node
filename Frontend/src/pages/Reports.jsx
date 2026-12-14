/* 
  Reports page component for the MMS application.
  Handles fetching, displaying, generating, and downloading reports.
 */

import React, { useCallback, useEffect, useMemo, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_URL || "";

async function requestReports(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: "include",
    ...options,
    headers: { ...(options.body ? { "Content-Type": "application/json" } : {}), ...options.headers },
  });
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return response;
}

const Icons = {
  report: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>
  ),
  calendar: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>
  ),
  download: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14"/></svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
  ),
  filter: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>
  ),
};

const Reports = () => {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All types");
  const [reports, setReports] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  const loadReports = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await requestReports("/api/reports");
      const data = await response.json();
      setReports(Array.isArray(data) ? data : data.reports || []);
      setSummary(Array.isArray(data) ? null : data.summary || data.stats || null);
    } catch (requestError) {
      setError(requestError.message || "Unable to load reports.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadReports(); }, [loadReports]);

  const handleGenerate = async () => {
    setGenerating(true);
    setError("");
    try {
      await requestReports("/api/reports/generate", { method: "POST", body: "{}" });
      await loadReports();
    } catch (requestError) {
      setError(requestError.message || "Unable to generate a report.");
    } finally {
      setGenerating(false);
    }
  };

  const handleDownload = async (report) => {
    try {
      const response = await requestReports(`/api/reports/${encodeURIComponent(report.id)}/download`);
      const file = await response.blob();
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      const safeName = (report.name || report.id || "report").replace(/[\\/:*?"<>|]/g, "-");
      link.href = url;
      link.download = `${safeName}.${(report.format || "pdf").toLowerCase().replace(/^\./, "")}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 0);
    } catch (requestError) {
      setError(requestError.message || "Unable to download this report.");
    }
  };

  const normalizedReports = useMemo(() => reports.map((report) => ({
    ...report,
    name: report.name || "Untitled report",
    id: report.id ? String(report.id) : "—",
    type: report.type || "Other",
    date: report.date || report.generatedAt || report.createdAt || "—",
    status: report.status || "Processing",
  })), [reports]);

  const readyCount = normalizedReports.filter((report) => report.status.toLowerCase() === "ready").length;
  const processingCount = normalizedReports.filter((report) => report.status.toLowerCase() === "processing").length;

  const metrics = [
    ["Total reports", summary?.total ?? normalizedReports.length, "Available reports", "#eaf2ff", "#1f78e8"],
    ["Ready to download", summary?.ready ?? readyCount, "Ready reports", "#e9f8ef", "#24a866"],
    ["Processing", summary?.processing ?? processingCount, "In progress", "#fff5df", "#d99118"],
    ["This month", summary?.thisMonth ?? "—", "Generated this month", "#f1edff", "#7b61d1"],
  ];

  const filteredReports = useMemo(() => {
    const search = query.trim().toLowerCase();
    return normalizedReports.filter((report) => {
      const matchesQuery = !search || report.name.toLowerCase().includes(search) || report.id.toLowerCase().includes(search);
      const matchesType = type === "All types" || report.type === type;
      return matchesQuery && matchesType;
    });
  }, [normalizedReports, query, type]);

  const reportTypes = useMemo(() => [...new Set(normalizedReports.map((report) => report.type))].sort(), [normalizedReports]);

  const formatDate = (value) => {
    if (!value || value === "—") return "—";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  };

  return (
    <main style={{ minHeight: "100vh", background: "#f5f7fb", padding: "32px", color: "#172033", fontFamily: "Inter, Arial, sans-serif", boxSizing: "border-box" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 26, gap: 16, flexWrap: "wrap" }}>
          <div>
            <p style={{ margin: "0 0 6px", color: "#69758a", fontSize: 14 }}>Analytics & documentation</p>
            <h1 style={{ margin: 0, fontSize: 30, letterSpacing: "-0.02em" }}>Reports</h1>
          </div>
          <button type="button" onClick={handleGenerate} disabled={generating} style={{ display: "flex", alignItems: "center", gap: 9, border: 0, borderRadius: 10, background: "#1f78e8", color: "white", padding: "12px 16px", fontWeight: 700, cursor: generating ? "wait" : "pointer", opacity: generating ? 0.7 : 1, boxShadow: "0 6px 16px rgba(31,120,232,.18)" }}>
            <span style={{ width: 18, height: 18 }}>{Icons.report}</span>
            {generating ? "Generating…" : "Generate report"}
          </button>
        </header>

        {error && <div role="alert" style={{ marginBottom: 16, padding: "12px 16px", borderRadius: 9, background: "#fff0f0", color: "#a32929" }}>{error}</div>}

        <section aria-label="Report summary" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 20 }}>
          {metrics.map(([label, value, detail, bg, color]) => (
            <article key={label} style={{ background: "white", border: "1px solid #e8edf4", borderRadius: 14, padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                <span style={{ color: "#69758a", fontSize: 14, fontWeight: 600 }}>{label}</span>
                <span style={{ width: 38, height: 38, borderRadius: 10, background: bg, color, display: "grid", placeItems: "center" }}>
                  <span style={{ width: 19, height: 19 }}>{Icons.report}</span>
                </span>
              </div>
              <strong style={{ display: "block", fontSize: 26, marginBottom: 5 }}>{value}</strong>
              <span style={{ color: "#8791a3", fontSize: 13 }}>{detail}</span>
            </article>
          ))}
        </section>

        <section style={{ background: "white", border: "1px solid #e8edf4", borderRadius: 14, overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", gap: 12, borderBottom: "1px solid #edf0f5", flexWrap: "wrap" }}>
            <h2 style={{ margin: 0, fontSize: 17 }}>Recent reports</h2>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <label style={{ position: "relative", display: "flex", alignItems: "center" }}>
                <span style={{ position: "absolute", left: 12, width: 17, height: 17, color: "#98a2b3" }}>{Icons.search}</span>
                <input aria-label="Search reports" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search reports" style={{ width: 210, height: 38, border: "1px solid #dde4ee", borderRadius: 9, padding: "0 12px 0 38px", outline: "none", color: "#172033", background: "#fff", boxSizing: "border-box" }} />
              </label>
              <label style={{ position: "relative", display: "flex", alignItems: "center" }}>
                <span style={{ position: "absolute", left: 10, width: 16, height: 16, color: "#98a2b3", pointerEvents: "none" }}>{Icons.filter}</span>
                <select aria-label="Filter report type" value={type} onChange={(event) => setType(event.target.value)} style={{ height: 38, border: "1px solid #dde4ee", borderRadius: 9, padding: "0 34px 0 32px", outline: "none", color: "#4b5567", background: "white" }}>
                  <option>All types</option>
                  {reportTypes.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
            </div>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 760, borderCollapse: "collapse", textAlign: "left" }}>
              <thead>
                <tr style={{ color: "#8791a3", fontSize: 12, textTransform: "uppercase", letterSpacing: ".04em", background: "#fafbfc" }}>
                  <th style={{ padding: "13px 20px", fontWeight: 700 }}>Report name</th>
                  <th style={{ padding: "13px 12px", fontWeight: 700 }}>Type</th>
                  <th style={{ padding: "13px 12px", fontWeight: 700 }}>Generated</th>
                  <th style={{ padding: "13px 12px", fontWeight: 700 }}>Status</th>
                  <th style={{ padding: "13px 20px", fontWeight: 700, textAlign: "right" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredReports.map((report) => {
                  const isReady = report.status.toLowerCase() === "ready";
                  return (
                    <tr key={report.id} style={{ borderTop: "1px solid #edf0f5", fontSize: 14 }}>
                      <td style={{ padding: "15px 20px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <span style={{ width: 36, height: 36, borderRadius: 9, background: "#eef5ff", color: "#1f78e8", display: "grid", placeItems: "center", flexShrink: 0 }}>
                            <span style={{ width: 18, height: 18 }}>{Icons.report}</span>
                          </span>
                          <div><strong style={{ display: "block", marginBottom: 3 }}>{report.name}</strong><span style={{ color: "#98a2b3", fontSize: 12 }}>{report.id}</span></div>
                        </div>
                      </td>
                      <td style={{ padding: "15px 12px", color: "#69758a" }}>{report.type}</td>
                      <td style={{ padding: "15px 12px", color: "#69758a" }}><span style={{ display: "flex", alignItems: "center", gap: 7, whiteSpace: "nowrap" }}><span style={{ width: 16, height: 16, color: "#98a2b3" }}>{Icons.calendar}</span>{formatDate(report.date)}</span></td>
                      <td style={{ padding: "15px 12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: 7, borderRadius: 999, padding: "6px 10px", fontSize: 12, fontWeight: 700, background: isReady ? "#eaf8ef" : "#fff4df", color: isReady ? "#228b52" : "#b67816" }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor" }} />{report.status}</span></td>
                      <td style={{ padding: "15px 20px", textAlign: "right" }}>
                        <button type="button" onClick={() => handleDownload(report)} disabled={!isReady} aria-label={`Download ${report.name}`} title={isReady ? `Download ${report.name}` : "Report is not ready"} style={{ width: 36, height: 36, border: "1px solid #dde4ee", borderRadius: 8, background: "white", color: isReady ? "#526174" : "#bbc3cf", display: "inline-grid", placeItems: "center", cursor: isReady ? "pointer" : "not-allowed" }}><span style={{ width: 16, height: 16 }}>{Icons.download}</span></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {!loading && filteredReports.length === 0 && <div style={{ padding: 40, textAlign: "center", color: "#8791a3" }}>{error ? "Reports could not be loaded." : "No reports match your search."}</div>}
            {loading && <div role="status" style={{ padding: 40, textAlign: "center", color: "#8791a3" }}>Loading reports…</div>}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Reports;
