import React, { useState } from "react";
import { ResearchReport } from "../../types";
import {
  Search,
  Sparkles,
  Globe,
  ExternalLink,
  Download,
  Loader2,
  FileText,
  CheckCircle2
} from "lucide-react";

interface ResearchViewProps {
  reports: ResearchReport[];
  activeProjectId?: string;
}

export const ResearchView: React.FC<ResearchViewProps> = ({ reports: initialReports, activeProjectId }) => {
  const [reports, setReports] = useState<ResearchReport[]>(initialReports);
  const [selectedReport, setSelectedReport] = useState<ResearchReport | null>(initialReports[0] || null);
  const [topic, setTopic] = useState("");
  const [isResearching, setIsResearching] = useState(false);

  const handleResearch = async () => {
    if (!topic.trim() || isResearching) return;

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

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Search className="w-6 h-6 text-cyan-400" />
            <span>Deep Search & Grounded Research Studio</span>
          </h1>
          <p className="text-xs text-slate-400">
            Automated web research with verified source citations, fact extraction, and report generation
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Topic Input & Saved Reports Sidebar */}
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Start Deep Research</span>
            </h2>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. 'India's lunar & Mars space programs, commercial payloads, and satellite launches in 2026'"
              className="w-full h-32 bg-slate-950 text-slate-100 text-xs placeholder-slate-500 rounded-xl p-3 border border-slate-800 focus:outline-none focus:border-cyan-500 resize-none"
            />
            <button
              onClick={handleResearch}
              disabled={!topic.trim() || isResearching}
              className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 hover:opacity-95 text-white font-semibold text-xs rounded-xl shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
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

          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
              Research History
            </h3>
            <div className="space-y-1">
              {reports.map((r) => (
                <div
                  key={r.id}
                  onClick={() => setSelectedReport(r)}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                    selectedReport?.id === r.id
                      ? "bg-cyan-600/20 border-cyan-500/50 text-slate-100"
                      : "bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-900"
                  }`}
                >
                  <div className="font-semibold text-xs text-slate-200 truncate">{r.topic}</div>
                  <div className="text-[10px] text-slate-400 line-clamp-1">{r.summary}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Report Display Stage */}
        <div className="lg:col-span-2 space-y-6">
          {selectedReport ? (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-100">{selectedReport.topic}</h2>
                  <p className="text-xs text-slate-400">Deep search grounded report</p>
                </div>
              </div>

              {/* Key Findings List */}
              <div className="bg-slate-950/80 rounded-2xl p-4 border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono block">
                  Key Findings
                </span>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {selectedReport.keyFindings.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Verified Sources */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-cyan-400" /> Grounded Web Citations
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedReport.sources.map((s, idx) => (
                    <a
                      key={idx}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 bg-slate-950 rounded-xl border border-slate-800 hover:border-cyan-500/40 transition-colors block text-left"
                    >
                      <div className="text-xs font-semibold text-slate-200 truncate flex items-center justify-between">
                        <span>{s.title}</span>
                        <ExternalLink className="w-3 h-3 text-cyan-400 shrink-0" />
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1 line-clamp-1">{s.snippet}</div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Full Text Report */}
              <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 text-xs text-slate-300 leading-relaxed font-sans whitespace-pre-wrap max-h-80 overflow-y-auto">
                {selectedReport.fullReport}
              </div>
            </div>
          ) : (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-12 text-center text-slate-500 text-xs">
              Select or run a research topic to view report and web citations.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
