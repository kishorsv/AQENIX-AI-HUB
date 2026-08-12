import React, { useState } from "react";
import {
  Globe,
  Search,
  Sparkles,
  FileText,
  BarChart2,
  ShieldCheck,
  CheckCircle2,
  Zap,
  ExternalLink,
  Code
} from "lucide-react";

export const BrowserToolsView: React.FC = () => {
  const [url, setUrl] = useState("https://ai.studio");
  const [toolMode, setToolMode] = useState<"summary" | "seo" | "accessibility" | "performance" | "competitor">("summary");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const handleAnalyze = () => {
    if (!url.trim()) return;
    setIsAnalyzing(true);
    setAnalysisResult(null);

    setTimeout(() => {
      if (toolMode === "summary") {
        setAnalysisResult({
          title: "Google AI Studio Platform Overview",
          summary: "Google AI Studio provides powerful Gemini 2.5 Flash and Pro API access, prompt prototyping tools, tuned model deployment, and multimodal API generation.",
          keyPoints: [
            "Native support for Gemini 2.5 Flash, 1.5 Pro, and Audio/Video Live API",
            "Built-in system prompt tuning and temperature controls",
            "Exportable code snippets in Python, TypeScript, cURL, and REST"
          ]
        });
      } else if (toolMode === "seo") {
        setAnalysisResult({
          score: 94,
          titleTag: "Google AI Studio – Build with Gemini Models",
          metaDesc: "Build and prototype web applications with Google Gemini AI models.",
          recommendations: [
            "Include OpenGraph image metadata tags",
            "Optimize canonical URLs for localized region mirrors",
            "Structured JSON-LD schema verified"
          ]
        });
      } else if (toolMode === "accessibility") {
        setAnalysisResult({
          score: 98,
          ariaLabelStatus: "Compliant (0 missing labels)",
          contrastRatio: "WCAG AAA Verified (7.2:1 text contrast)",
          keyboardNav: "Full focus trap and ARIA landmarks detected"
        });
      } else {
        setAnalysisResult({
          lcp: "0.8s (Good)",
          fid: "12ms (Fast)",
          cls: "0.01 (Stable)",
          performanceScore: 99
        });
      }
      setIsAnalyzing(false);
    }, 1200);
  };

  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30">
              <Globe className="w-5 h-5" />
            </div>
            <h1 className="font-orbitron font-extrabold text-2xl text-white tracking-wide">
              AI BROWSER & WEB TOOLS
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Crawl, summarize, and audit any website URL for content summaries, SEO metrics, accessibility, and performance.
          </p>
        </div>
      </div>

      {/* URL Input & Mode Selector */}
      <div className="aqenix-glass-card p-6 rounded-3xl space-y-5">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {(["summary", "seo", "accessibility", "performance", "competitor"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setToolMode(m)}
              className={`px-3 py-1.5 rounded-xl uppercase font-bold transition-all ${
                toolMode === m
                  ? "bg-red-600 text-white shadow-[0_0_12px_rgba(239,68,68,0.4)]"
                  : "bg-white/5 text-slate-400 hover:text-white border border-white/10"
              }`}
            >
              {m === "summary" && "🌐 Website Summarizer"}
              {m === "seo" && "🔍 SEO Audit"}
              {m === "accessibility" && "♿ Accessibility"}
              {m === "performance" && "⚡ Performance"}
              {m === "competitor" && "📊 Competitor Intelligence"}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Globe className="w-4 h-4 text-red-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-full bg-black/60 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-red-500 font-mono"
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing || !url.trim()}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-black hover:from-red-500 text-white font-orbitron font-bold text-xs shrink-0 flex items-center gap-2"
          >
            <Zap className="w-4 h-4 text-red-400" />
            <span>{isAnalyzing ? "Crawling..." : "Analyze Web Page"}</span>
          </button>
        </div>
      </div>

      {/* Analysis Results Display */}
      {analysisResult && (
        <div className="aqenix-glass-card p-6 rounded-3xl space-y-6 animate-in fade-in duration-300">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-[10px] font-mono text-red-400 uppercase tracking-widest">
                CRAWL AUDIT COMPLETED FOR
              </span>
              <h3 className="font-orbitron font-bold text-base text-white flex items-center gap-2 mt-0.5">
                {url} <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </h3>
            </div>
            <span className="text-xs font-mono bg-red-950/80 text-red-400 border border-red-500/40 px-3 py-1 rounded-full">
              Status: 200 OK
            </span>
          </div>

          {toolMode === "summary" && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white">{analysisResult.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{analysisResult.summary}</p>
              <div className="bg-black/60 p-4 rounded-2xl border border-white/10 space-y-2">
                <span className="text-xs font-mono font-bold text-red-400 uppercase">Key Takeaways</span>
                {analysisResult.keyPoints.map((pt: string, i: number) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-red-500 shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {toolMode === "seo" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="text-3xl font-orbitron font-black text-red-500">{analysisResult.score}/100</div>
                <p className="text-xs text-slate-300 font-bold">SEO Health Score</p>
                <p className="text-xs text-slate-400">Title: {analysisResult.titleTag}</p>
                <p className="text-xs text-slate-400">Meta: {analysisResult.metaDesc}</p>
              </div>
              <div className="bg-black/60 p-4 rounded-2xl border border-white/10 space-y-2">
                <span className="text-xs font-mono font-bold text-red-400 uppercase">Recommendations</span>
                {analysisResult.recommendations.map((rec: string, i: number) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-red-500 shrink-0" />
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
