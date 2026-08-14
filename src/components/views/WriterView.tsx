import React, { useState, useEffect } from "react";
import { recordSearchQuery } from "../../lib/searchHistoryService";
import {
  PenTool,
  Sparkles,
  Copy,
  Check,
  Download,
  BookOpen,
  Mail,
  FileText,
  Share2,
  RefreshCw,
  Globe,
  Loader2
} from "lucide-react";

export const WriterView: React.FC = () => {
  const [contentType, setContentType] = useState("Blog Article");
  const [prompt, setPrompt] = useState("");
  const [tone, setTone] = useState("Professional");
  const [outputLength, setOutputLength] = useState("Medium");
  const [targetLanguage, setTargetLanguage] = useState("English");
  const [output, setOutput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleApplySearch = (e: Event) => {
      const ev = e as CustomEvent<{ query: string; section?: string }>;
      if (ev.detail?.query && (ev.detail.section === "writer" || !ev.detail.section)) {
        setPrompt(ev.detail.query);
      }
    };

    const handleApplyFix = (e: Event) => {
      const ev = e as CustomEvent<{ fixedContent: string }>;
      if (ev.detail?.fixedContent) {
        setOutput(ev.detail.fixedContent);
      }
    };

    window.addEventListener("aqenix-apply-search-query", handleApplySearch);
    window.addEventListener("aqenix-apply-fixed-content", handleApplyFix);
    return () => {
      window.removeEventListener("aqenix-apply-search-query", handleApplySearch);
      window.removeEventListener("aqenix-apply-fixed-content", handleApplyFix);
    };
  }, []);

  const templates = [
    { id: "Blog Article", icon: BookOpen },
    { id: "Executive Email", icon: Mail },
    { id: "Resume & Cover Letter", icon: FileText },
    { id: "Social Media Post", icon: Share2 },
    { id: "Grammar & Fix", icon: RefreshCw },
    { id: "Translate Content", icon: Globe },
  ];

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;

    recordSearchQuery(prompt, "writer", "AI Writer");
    setIsGenerating(true);
    try {
      const res = await fetch("/api/ai/writer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: contentType,
          prompt,
          tone: contentType === "Translate Content" ? `Translate to ${targetLanguage}` : tone,
          length: outputLength,
        }),
      });

      const data = await res.json();
      setOutput(data.content || "No output generated.");
    } catch (err) {
      console.error("Writer error:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Studio Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <PenTool className="w-6 h-6 text-amber-400" />
            <span>AI Writer & Author Studio</span>
          </h1>
          <p className="text-xs text-slate-400">
            High-impact content authoring for blogs, articles, emails, resumes, and translations
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Controls */}
        <div className="space-y-6 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 h-fit">
          {/* Template Chips */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Content Format
            </label>
            <div className="grid grid-cols-2 gap-2">
              {templates.map((tpl) => {
                const Icon = tpl.icon;
                return (
                  <button
                    key={tpl.id}
                    onClick={() => setContentType(tpl.id)}
                    className={`p-2.5 rounded-xl text-xs font-medium border text-left flex items-center gap-2 transition-all ${
                      contentType === tpl.id
                        ? "bg-amber-500/20 text-amber-300 border-amber-500/50"
                        : "bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0 text-amber-400" />
                    <span className="truncate">{tpl.id}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Topic or Instructions
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Provide core message, key points, or text to refine..."
              className="w-full h-32 bg-slate-950 text-slate-100 text-xs placeholder-slate-500 rounded-xl p-3 border border-slate-800 focus:outline-none focus:border-amber-500 resize-none"
            />
          </div>

          {contentType === "Translate Content" ? (
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
                Target Language
              </label>
              <select
                value={targetLanguage}
                onChange={(e) => setTargetLanguage(e.target.value)}
                className="w-full bg-slate-950 text-xs text-slate-200 border border-slate-800 rounded-xl px-3 py-2 focus:outline-none focus:border-amber-500 font-mono"
              >
                <option value="English">English</option>
                <option value="Spanish">Spanish</option>
                <option value="French">French</option>
                <option value="German">German</option>
                <option value="Japanese">Japanese</option>
                <option value="Hindi">Hindi</option>
                <option value="Mandarin">Mandarin</option>
              </select>
            </div>
          ) : (
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
                Tone
              </label>
              <div className="flex gap-2">
                {["Professional", "Persuasive", "Casual", "Urgent"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    className={`flex-1 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                      tone === t
                        ? "bg-amber-500/20 text-amber-300 border-amber-500/50"
                        : "bg-slate-950 text-slate-400 border-slate-800"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:opacity-95 text-white font-semibold text-xs rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Writing Content...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Content</span>
              </>
            )}
          </button>
        </div>

        {/* Right Output Workspace */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between min-h-[480px]">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider font-mono">
                {contentType} Output
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("aqenix-open-fix-modal", {
                        detail: {
                          content: output || prompt,
                          contentType: "text",
                          instruction: "Improve flow, correct grammar, and polish vocabulary",
                        },
                      })
                    );
                  }}
                  className="px-3 py-1.5 bg-red-600/20 hover:bg-red-600/30 border border-red-500/40 text-red-300 font-semibold text-xs rounded-lg flex items-center gap-1.5 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Fix & Improve
                </button>

                {output && (
                  <button
                    onClick={handleCopy}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-lg flex items-center gap-1.5 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "Copied!" : "Copy Content"}</span>
                  </button>
                )}
              </div>
            </div>

            <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800 text-xs sm:text-sm text-slate-200 leading-relaxed font-sans whitespace-pre-wrap min-h-[340px]">
              {output || "Generated document content will appear here..."}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
