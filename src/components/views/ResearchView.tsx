import React, { useState, useEffect } from "react";
import { ResearchReport } from "../../types";
import { recordRecentAccess } from "../../lib/recentFilesService";
import { recordSearchQuery } from "../../lib/searchHistoryService";
import {
  Search,
  Sparkles,
  Globe,
  ExternalLink,
  Download,
  Loader2,
  FileText,
  CheckCircle2,
  Copy,
  Check,
  Maximize2,
  Minimize2,
  Layers
} from "lucide-react";

interface ResearchViewProps {
  reports: ResearchReport[];
  activeProjectId?: string;
}

export const ResearchView: React.FC<ResearchViewProps> = ({ reports: initialReports, activeProjectId }) => {
  const [reports, setReports] = useState<ResearchReport[]>(initialReports);
  const [selectedReport, setSelectedReport] = useState<ResearchReport | null>(initialReports[0] || null);
  const [topic, setTopic] = useState("");
  const [historyQuery, setHistoryQuery] = useState("");
  const [isResearching, setIsResearching] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleOpenItem = (e: Event) => {
      const ev = e as CustomEvent<{ id: string; type?: string }>;
      if (ev.detail?.id) {
        const found = reports.find((r) => r.id === ev.detail.id);
        if (found) {
          setSelectedReport(found);
        }
      }
    };

    const handleApplySearch = (e: Event) => {
      const ev = e as CustomEvent<{ query: string; section?: string }>;
      if (ev.detail?.query && (ev.detail.section === "research" || !ev.detail.section)) {
        setTopic(ev.detail.query);
      }
    };

    window.addEventListener("aqenix-open-item", handleOpenItem);
    window.addEventListener("aqenix-apply-search-query", handleApplySearch);
    return () => {
      window.removeEventListener("aqenix-open-item", handleOpenItem);
      window.removeEventListener("aqenix-apply-search-query", handleApplySearch);
    };
  }, [reports]);

  useEffect(() => {
    if (selectedReport) {
      recordRecentAccess({
        id: selectedReport.id,
        title: selectedReport.topic,
        type: "research",
        section: "research",
        subtitle: `Deep Research Report • ${selectedReport.sources.length} citations`,
        projectId: selectedReport.projectId,
      });
    }
  }, [selectedReport]);

  const handleResearch = async () => {
    if (!topic.trim() || isResearching) return;

    recordSearchQuery(topic, "research", "Deep Research");
    setIsResearching(true);
    try {
      const res = await fetch("/api/ai/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          projectId: activeProjectId,
        }),
      });

      const data = await res.json();
      setReports([data, ...reports]);
      setSelectedReport(data);
    } catch (err) {
      console.error("Research error:", err);
    } finally {
      setIsResearching(false);
    }
  };

  const handleCopyReport = () => {
    if (!selectedReport) return;
    const content = `${selectedReport.topic}\n\nKey Findings:\n${selectedReport.keyFindings.map(f => `- ${f}`).join("\n")}\n\nFull Report:\n${selectedReport.fullReport}`;
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadReport = () => {
    if (!selectedReport) return;
    const content = `# ${selectedReport.topic}\n\n## Key Findings\n${selectedReport.keyFindings.map(f => `- ${f}`).join("\n")}\n\n## Full Report\n${selectedReport.fullReport}\n\n## Sources\n${selectedReport.sources.map(s => `- [${s.title}](${s.url})`).join("\n")}`;
    const blob = new Blob([content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${selectedReport.topic.toLowerCase().replace(/[^a-z0-9]/g, "-")}-report.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredHistory = reports.filter((r) =>
    r.topic.toLowerCase().includes(historyQuery.toLowerCase()) ||
    r.summary.toLowerCase().includes(historyQuery.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Search className="w-6 h-6 text-cyan-400" />
            <span>Deep Search & Grounded Research Studio</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Automated web research with verified source citations, fact extraction, and clear full-text report generation
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Topic Input & Saved Reports Sidebar */}
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Start Deep Research</span>
            </h2>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. 'India's lunar & Mars space programs, commercial payloads, and satellite launches in 2026'"
              className="w-full h-32 bg-slate-950 text-slate-100 text-xs placeholder-slate-500 rounded-xl p-3 border border-slate-800 focus:outline-none focus:border-cyan-500 resize-none font-sans"
            />
            <button
              onClick={handleResearch}
              disabled={!topic.trim() || isResearching}
              className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 hover:opacity-95 text-white font-semibold text-xs rounded-xl shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 disabled:opacity-50 transition-all font-mono"
            >
              {isResearching ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Researching Web Sources...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Run Deep Research</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-cyan-400" />
                <span>Research History</span>
              </h3>
              <span className="text-[10px] font-mono text-slate-500">{reports.length} saved</span>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                value={historyQuery}
                onChange={(e) => setHistoryQuery(e.target.value)}
                placeholder="Filter saved reports..."
                className="w-full bg-slate-950 text-xs text-slate-200 placeholder-slate-500 rounded-xl pl-8 pr-3 py-1.5 border border-slate-800 focus:outline-none focus:border-cyan-500/50 font-mono"
              />
            </div>

            <div className="space-y-1.5 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">
              {filteredHistory.map((r) => (
                <div
                  key={r.id}
                  onClick={() => setSelectedReport(r)}
                  className={`p-3 rounded-2xl border text-left cursor-pointer transition-all ${
                    selectedReport?.id === r.id
                      ? "bg-cyan-950/60 border-cyan-500/60 text-slate-100 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                      : "bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-900 hover:border-slate-700"
                  }`}
                >
                  <div className="font-bold text-xs text-slate-200 line-clamp-2">{r.topic}</div>
                  <div className="text-[10px] text-slate-400 line-clamp-2 mt-1">{r.summary}</div>
                </div>
              ))}
              {filteredHistory.length === 0 && (
                <div className="text-center py-6 text-slate-500 text-xs">No matching research reports found.</div>
              )}
            </div>
          </div>
        </div>

        {/* Report Display Stage */}
        <div className="lg:col-span-2 space-y-6">
          {selectedReport ? (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl">
              <div className="flex items-start justify-between border-b border-slate-800 pb-4 gap-4 flex-wrap">
                <div>
                  <h2 className="text-lg font-bold text-slate-100 leading-snug">{selectedReport.topic}</h2>
                  <p className="text-xs text-slate-400 mt-0.5 font-mono">Grounded Deep Research Output</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyReport}
                    className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-300 hover:text-white transition-all flex items-center gap-1.5 font-mono"
                    title="Copy full report text"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                    <span>{copied ? "Copied!" : "Copy Report"}</span>
                  </button>

                  <button
                    onClick={handleDownloadReport}
                    className="px-3 py-1.5 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 hover:text-white rounded-xl text-xs transition-all flex items-center gap-1.5 font-mono"
                    title="Download report as Markdown file"
                  >
                    <Download className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Download</span>
                  </button>

                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="p-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-700 rounded-xl text-slate-400 hover:text-white transition-all"
                    title={isExpanded ? "Standard height view" : "Expand full report view"}
                  >
                    {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Key Findings List */}
              <div className="bg-slate-950/80 rounded-2xl p-4.5 border border-slate-800 space-y-3">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono block">
                  Key Findings & Insights
                </span>
                <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                  {selectedReport.keyFindings.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-slate-200">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Verified Sources */}
              <div className="space-y-2.5">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-cyan-400" /> Grounded Web Citations ({selectedReport.sources.length})
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedReport.sources.map((s, idx) => (
                    <a
                      key={idx}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 bg-slate-950 rounded-2xl border border-slate-800 hover:border-cyan-500/50 transition-all block text-left group"
                    >
                      <div className="text-xs font-bold text-slate-200 group-hover:text-cyan-300 transition-colors flex items-center justify-between gap-2">
                        <span className="truncate">{s.title}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-cyan-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-normal">{s.snippet}</div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Full Text Report Section - Fully Readable Without Cutting */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-cyan-400" /> Full Analytical Report
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">Auto-formatted</span>
                </div>

                <div
                  className={`bg-slate-950 rounded-2xl p-6 border border-slate-800 text-xs text-slate-200 leading-relaxed font-sans whitespace-pre-wrap transition-all custom-scrollbar ${
                    isExpanded ? "min-h-[500px]" : "min-h-[280px] max-h-[550px] overflow-y-auto"
                  }`}
                >
                  {selectedReport.fullReport}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-12 text-center text-slate-500 text-xs font-mono">
              Select or run a research topic to view report and web citations.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

