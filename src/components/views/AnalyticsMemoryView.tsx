import React, { useState } from "react";
import {
  BarChart3,
  Brain,
  Trash2,
  CheckCircle2,
  Coins,
  Cpu,
  Clock,
  Sparkles,
  Zap,
  Plus
} from "lucide-react";

interface SavedMemoryItem {
  id: string;
  category: "preference" | "project_context" | "agent_rule";
  key: string;
  value: string;
  updatedAt: string;
}

export const AnalyticsMemoryView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"analytics" | "memory">("analytics");

  const [memories, setMemories] = useState<SavedMemoryItem[]>([
    { id: "mem_1", category: "preference", key: "Default Presentation Theme", value: "dark-cyber", updatedAt: "2026-08-11" },
    { id: "mem_2", category: "project_context", key: "Company Tagline", value: "AQENIX AI HUB - Multimodal Autonomous AI Platform", updatedAt: "2026-08-10" },
    { id: "mem_3", category: "agent_rule", key: "Code Generation Style", value: "Use TypeScript with strict interfaces and Tailwind CSS utility classes", updatedAt: "2026-08-08" }
  ]);

  const [newKey, setNewKey] = useState("");
  const [newValue, setNewValue] = useState("");

  const deleteMemory = (id: string) => {
    setMemories(memories.filter((m) => m.id !== id));
  };

  const addMemory = () => {
    if (!newKey.trim() || !newValue.trim()) return;
    const item: SavedMemoryItem = {
      id: `mem_${Date.now()}`,
      category: "preference",
      key: newKey,
      value: newValue,
      updatedAt: new Date().toISOString().split("T")[0]
    };
    setMemories([...memories, item]);
    setNewKey("");
    setNewValue("");
  };

  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h1 className="font-orbitron font-extrabold text-2xl text-white tracking-wide">
              USAGE ANALYTICS & AI MEMORY
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Track token utilization, estimated API costs, generation metrics, and manage persistent AI memory context.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 bg-black/60 border border-white/10 p-1 rounded-2xl text-xs font-mono">
          <button
            onClick={() => setActiveTab("analytics")}
            className={`px-4 py-1.5 rounded-xl transition-all ${
              activeTab === "analytics"
                ? "bg-red-600 text-white font-bold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            📊 Cost & Usage Dashboard
          </button>
          <button
            onClick={() => setActiveTab("memory")}
            className={`px-4 py-1.5 rounded-xl transition-all ${
              activeTab === "memory"
                ? "bg-red-600 text-white font-bold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            🧠 AI Memory Manager
          </button>
        </div>
      </div>

      {activeTab === "analytics" ? (
        <div className="space-y-6">
          {/* Top Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="aqenix-glass-card p-5 rounded-2xl space-y-2">
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <Coins className="w-4 h-4 text-amber-400" /> Credits Remaining
              </span>
              <div className="text-2xl font-orbitron font-bold text-white">24,500 Cr</div>
              <p className="text-[10px] text-slate-500">Max limit: 30,000 Cr / month</p>
            </div>

            <div className="aqenix-glass-card p-5 rounded-2xl space-y-2">
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-red-400" /> Total Tokens Processed
              </span>
              <div className="text-2xl font-orbitron font-bold text-white">1.28 Million</div>
              <p className="text-[10px] text-slate-500">Across 12 connected studios</p>
            </div>

            <div className="aqenix-glass-card p-5 rounded-2xl space-y-2">
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-cyan-400" /> Avg Latency
              </span>
              <div className="text-2xl font-orbitron font-bold text-white">410 ms</div>
              <p className="text-[10px] text-slate-500">Accelerated via Cloud Run</p>
            </div>

            <div className="aqenix-glass-card p-5 rounded-2xl space-y-2">
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-emerald-400" /> Estimated Cost
              </span>
              <div className="text-2xl font-orbitron font-bold text-white">$1.42</div>
              <p className="text-[10px] text-slate-500">Based on standard API rates</p>
            </div>
          </div>

          {/* Dataset Upload & Analysis Engine (Requirement #15) */}
          <DatasetAnalyzerSection />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Add Memory Control */}
          <div className="aqenix-glass-card p-6 rounded-3xl space-y-4">
            <h3 className="font-orbitron font-bold text-sm text-white uppercase flex items-center gap-2">
              <Brain className="w-4 h-4 text-red-400" /> Store Persistent Context / Preference Rule
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Key (e.g. Preferred Writing Tone)"
                value={newKey}
                onChange={(e) => setNewKey(e.target.value)}
                className="bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              />
              <input
                type="text"
                placeholder="Value (e.g. Technical, concise, no marketing buzzwords)"
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                className="bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              />
            </div>

            <button
              onClick={addMemory}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Save Context Memory
            </button>
          </div>

          {/* Stored Context Memories */}
          <div className="space-y-3">
            <h3 className="font-orbitron font-bold text-sm text-white uppercase">Active AI Memory Keys ({memories.length})</h3>
            <div className="grid grid-cols-1 gap-3">
              {memories.map((m) => (
                <div key={m.id} className="aqenix-glass-card p-4 rounded-2xl flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-mono text-red-400 uppercase bg-red-950/80 px-2 py-0.5 rounded border border-red-500/40 mr-2">
                      {m.category}
                    </span>
                    <span className="text-xs font-bold text-white">{m.key}: </span>
                    <span className="text-xs text-slate-300">{m.value}</span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[10px] font-mono text-slate-500">{m.updatedAt}</span>
                    <button
                      onClick={() => deleteMemory(m.id)}
                      className="text-red-400 hover:text-white p-1"
                      title="Delete Stored Memory"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const DatasetAnalyzerSection: React.FC = () => {
  const [csvContent, setCsvContent] = useState(`date,region,revenue,active_users,error_rate
2026-08-01,US-East,12400,3200,0.02
2026-08-02,US-East,14500,3450,0.01
2026-08-03,US-East,16200,3900,0.015
2026-08-04,EU-West,9800,2100,0.03
2026-08-05,EU-West,11200,2400,0.025
2026-08-06,APAC,8500,1800,0.04`);

  const [analysisResult, setAnalysisResult] = useState<any | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleRunAnalysis = async () => {
    if (!csvContent.trim() || isAnalyzing) return;
    setIsAnalyzing(true);
    try {
      const res = await fetch("/api/data/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: csvContent, fileName: "telemetry_metrics.csv" }),
      });
      const data = await res.json();
      setAnalysisResult(data);
    } catch (err) {
      console.error("Dataset analysis failed", err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="aqenix-glass-card p-6 rounded-3xl space-y-4">
      <h3 className="font-orbitron font-bold text-sm text-white uppercase flex items-center gap-2">
        <BarChart3 className="w-4 h-4 text-cyan-400" /> Statistical Dataset Analyzer (CSV / JSON)
      </h3>

      <textarea
        value={csvContent}
        onChange={(e) => setCsvContent(e.target.value)}
        placeholder="Paste CSV or JSON dataset here..."
        className="w-full h-32 bg-black/60 border border-white/10 rounded-xl p-3 font-mono text-xs text-slate-200 focus:outline-none focus:border-cyan-500 resize-none"
      />

      <button
        onClick={handleRunAnalysis}
        disabled={!csvContent.trim() || isAnalyzing}
        className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-mono font-bold text-xs flex items-center gap-2"
      >
        <Sparkles className="w-4 h-4" /> Run Dataset Statistical Analysis
      </button>

      {analysisResult && (
        <div className="p-4 bg-slate-950 rounded-2xl border border-cyan-500/30 text-xs text-slate-300 space-y-3 font-mono">
          <div className="font-bold text-cyan-400 flex items-center justify-between">
            <span>[Analysis Overview] {analysisResult.rowCount} Rows | {analysisResult.columnCount} Columns</span>
            <span>Quality: High</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {analysisResult.columns.map((c: any) => (
              <div key={c.name} className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                <div className="font-bold text-slate-100 flex items-center justify-between">
                  <span>{c.name}</span>
                  <span className="text-[10px] text-cyan-400 uppercase">{c.type}</span>
                </div>
                <div className="text-[10px] text-slate-400">
                  Missing: {c.nullCount} ({c.nullPercentage}%)
                </div>
                {c.stats && (
                  <div className="text-[10px] text-slate-500">
                    Mean: {c.stats.mean} | Range: [{c.stats.min} .. {c.stats.max}]
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-800 space-y-1">
            <span className="font-bold text-cyan-300">AI Data Insights:</span>
            <ul className="list-disc list-inside space-y-1 text-slate-400 text-[11px]">
              {analysisResult.insights.map((ins: string, idx: number) => (
                <li key={idx}>{ins}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

