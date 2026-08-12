import React, { useState } from "react";
import {
  Briefcase,
  Sparkles,
  TrendingUp,
  FileText,
  DollarSign,
  PieChart,
  CheckCircle2,
  Zap,
  Target
} from "lucide-react";

export const BusinessView: React.FC = () => {
  const [businessName, setBusinessName] = useState("AQENIX Enterprise Swarms");
  const [industry, setIndustry] = useState("Autonomous AI Infrastructure");
  const [businessTool, setBusinessTool] = useState<"plan" | "pitch" | "swot" | "financial">("plan");
  const [isGenerating, setIsGenerating] = useState(false);
  const [outputResult, setOutputResult] = useState("");

  const handleGenerateBusinessStrategy = () => {
    if (!businessName.trim()) return;
    setIsGenerating(true);

    setTimeout(() => {
      setOutputResult(
        `[AQENIX AI Business Strategy Report for: "${businessName}"]\n\n1. Executive Summary:\n${businessName} operates in ${industry}, providing high-performance server-side AI execution pipelines with zero-latency multimodal agent routing.\n\n2. Market Opportunity:\nThe global market for enterprise AI workflow automation is projected to reach $140B by 2030.\n\n3. Value Proposition:\n- Serverless multi-model routing across Gemini 2.5 Flash, Claude 3.5, and GPT-4o.\n- Unified Workspace & Canvas with zero key leaks.\n- Instant PDF and presentation deck generation.`
      );
      setIsGenerating(false);
    }, 1200);
  };

  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30">
              <Briefcase className="w-5 h-5" />
            </div>
            <h1 className="font-orbitron font-extrabold text-2xl text-white tracking-wide">
              AI BUSINESS & STRATEGY SUITE
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Generate Business Plans, Startup Pitch Decks, SWOT Analyses, Financial Reports, Proposals, and Sales Strategies.
          </p>
        </div>

        {/* Tool Switcher */}
        <div className="flex items-center gap-2 bg-black/60 border border-white/10 p-1 rounded-2xl text-xs font-mono">
          <button
            onClick={() => setBusinessTool("plan")}
            className={`px-3 py-1.5 rounded-xl transition-all ${
              businessTool === "plan" ? "bg-red-600 text-white font-bold" : "text-slate-400 hover:text-white"
            }`}
          >
            📄 Business Plan
          </button>
          <button
            onClick={() => setBusinessTool("pitch")}
            className={`px-3 py-1.5 rounded-xl transition-all ${
              businessTool === "pitch" ? "bg-red-600 text-white font-bold" : "text-slate-400 hover:text-white"
            }`}
          >
            📊 Pitch Deck Outline
          </button>
          <button
            onClick={() => setBusinessTool("swot")}
            className={`px-3 py-1.5 rounded-xl transition-all ${
              businessTool === "swot" ? "bg-red-600 text-white font-bold" : "text-slate-400 hover:text-white"
            }`}
          >
            🎯 SWOT Analysis
          </button>
        </div>
      </div>

      {/* Input Box */}
      <div className="aqenix-glass-card p-6 rounded-3xl space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">Business / Project Name</label>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full bg-black/60 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-red-500 font-sans"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">Industry / Sector</label>
            <input
              type="text"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full bg-black/60 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-red-500 font-sans"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleGenerateBusinessStrategy}
            disabled={isGenerating || !businessName.trim()}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-black hover:from-red-500 text-white font-orbitron font-bold text-xs flex items-center gap-2"
          >
            <Zap className="w-4 h-4 text-red-400" />
            <span>{isGenerating ? "Analyzing Business Model..." : "Generate Business Output"}</span>
          </button>
        </div>
      </div>

      {/* Output Content */}
      {outputResult && (
        <div className="aqenix-glass-card p-6 rounded-3xl space-y-4 font-sans text-xs text-slate-200 leading-relaxed whitespace-pre-wrap border border-red-500/30">
          <div className="flex items-center gap-2 text-red-400 font-orbitron font-bold text-sm border-b border-white/10 pb-3">
            <TrendingUp className="w-4 h-4" /> Strategic Business Intelligence Report
          </div>
          <p>{outputResult}</p>
        </div>
      )}
    </div>
  );
};
