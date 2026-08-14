import React, { useState, useEffect } from "react";
import { recordSearchQuery } from "../../lib/searchHistoryService";
import {
  Code2,
  Sparkles,
  Copy,
  Check,
  Play,
  Terminal,
  Bug,
  FileCode,
  CheckCircle2,
  Loader2
} from "lucide-react";

export const CodingStudioView: React.FC = () => {
  const [task, setTask] = useState<"generate" | "explain" | "debug" | "refactor" | "sql" | "readme">("generate");
  const [language, setLanguage] = useState("typescript");
  const [codeOrPrompt, setCodeOrPrompt] = useState("");
  const [output, setOutput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sandboxOutput, setSandboxOutput] = useState<string | null>(null);

  useEffect(() => {
    const handleApplySearch = (e: Event) => {
      const ev = e as CustomEvent<{ query: string; section?: string }>;
      if (ev.detail?.query && (ev.detail.section === "coding" || !ev.detail.section)) {
        setCodeOrPrompt(ev.detail.query);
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

  const tasks = [
    { id: "generate" as const, label: "Generate Code" },
    { id: "explain" as const, label: "Explain Code" },
    { id: "debug" as const, label: "Debug & Fix" },
    { id: "refactor" as const, label: "Refactor" },
    { id: "sql" as const, label: "Generate SQL" },
    { id: "readme" as const, label: "Generate README" },
  ];

  const handleExecute = async () => {
    if (!codeOrPrompt.trim() || isProcessing) return;

    recordSearchQuery(codeOrPrompt, "coding", "Coding Studio");
    setIsProcessing(true);
    setSandboxOutput(null);

    try {
      const res = await fetch("/api/ai/coder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          task,
          codeOrPrompt,
          language,
        }),
      });

      const data = await res.json();
      setOutput(data.result || "No code output returned.");
    } catch (err) {
      console.error("Coding studio error:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRunSandbox = async () => {
    // Extract JavaScript or TypeScript code from output Markdown if present
    let codeToRun = output;
    const match = output.match(/```(?:javascript|typescript|js|ts)?\n([\s\S]*?)```/);
    if (match && match[1]) {
      codeToRun = match[1];
    } else if (!codeToRun || codeToRun.startsWith("// Output")) {
      codeToRun = codeOrPrompt || 'console.log("AQENIX Sandbox: Running default check..."); const x = [1, 2, 3].map(n => n * 2); console.log("Result:", x);';
    }

    setSandboxOutput("[AQENIX SANDBOX] Launching Node.js VM Sandbox Environment...");

    try {
      const res = await fetch("/api/coder/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: codeToRun, timeoutMs: 2000 }),
      });

      const data = await res.json();

      let logText = `[EXECUTION COMPLETED]\n`;
      logText += `• Execution Time: ${data.executionTimeMs} ms\n`;
      logText += `• Memory Overhead: ${data.memoryUsageMb} MB\n`;
      logText += `• Return Value: ${data.returnValue !== undefined ? data.returnValue : "undefined"}\n\n`;

      if (data.stdout && data.stdout.length > 0) {
        logText += `STDOUT:\n${data.stdout.map((line: string) => `> ${line}`).join("\n")}\n`;
      }
      if (data.stderr && data.stderr.length > 0) {
        logText += `STDERR:\n${data.stderr.map((line: string) => `! ${line}`).join("\n")}\n`;
      }
      if (data.error) {
        logText += `RUNTIME ERROR: ${data.error}\n`;
      }

      setSandboxOutput(logText);
    } catch (err: any) {
      setSandboxOutput(`[SANDBOX ERROR] Failed to connect to sandbox executor: ${err.message}`);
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
            <Code2 className="w-6 h-6 text-emerald-400" />
            <span>Coding Architect Studio</span>
          </h1>
          <p className="text-xs text-slate-400">
            Multi-language code generation, debugging, refactoring, SQL, and architecture reviews (gemini-3.1-pro-preview)
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Task Controls */}
        <div className="space-y-6 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 h-fit">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Task Mode
            </label>
            <div className="grid grid-cols-2 gap-2">
              {tasks.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTask(t.id)}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border text-left transition-all ${
                    task === t.id
                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/50"
                      : "bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Programming Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full bg-slate-950 text-xs text-slate-200 border border-slate-800 rounded-xl px-3 py-2 focus:outline-none focus:border-emerald-500 font-mono"
            >
              <option value="typescript">TypeScript / JavaScript</option>
              <option value="python">Python</option>
              <option value="sql">PostgreSQL / SQL</option>
              <option value="rust">Rust</option>
              <option value="go">Go</option>
              <option value="html">HTML / CSS / Tailwind</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Code or Prompt Input
            </label>
            <textarea
              value={codeOrPrompt}
              onChange={(e) => setCodeOrPrompt(e.target.value)}
              placeholder="Describe requirements or paste code snippet to debug/explain..."
              className="w-full h-36 bg-slate-950 text-slate-100 text-xs font-mono placeholder-slate-500 rounded-xl p-3 border border-slate-800 focus:outline-none focus:border-emerald-500 resize-none"
            />
          </div>

          <button
            onClick={handleExecute}
            disabled={!codeOrPrompt.trim() || isProcessing}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-95 text-white font-semibold text-xs rounded-xl shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Processing Code...</span>
              </>
            ) : (
              <>
                <Code2 className="w-4 h-4" />
                <span>Execute Coding Task</span>
              </>
            )}
          </button>
        </div>

        {/* Right Code Stage */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between min-h-[460px]">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider font-mono flex items-center gap-2">
                  <Terminal className="w-4 h-4" />
                  <span>{task.toUpperCase()} ({language})</span>
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      window.dispatchEvent(
                        new CustomEvent("aqenix-open-fix-modal", {
                          detail: {
                            content: output || codeOrPrompt,
                            contentType: "code",
                            instruction: "Fix syntax errors, resolve bugs, and optimize performance",
                          },
                        })
                      );
                    }}
                    className="px-3 py-1.5 bg-red-600/20 hover:bg-red-600/30 border border-red-500/40 text-red-300 font-semibold text-xs rounded-lg flex items-center gap-1.5 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> Fix & Diff
                  </button>

                  <button
                    onClick={handleRunSandbox}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 transition-colors shadow-sm"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" /> Run Sandbox
                  </button>
                  <button
                    onClick={handleCopy}
                    className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors"
                    title="Copy Code"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 text-xs font-mono text-emerald-300 leading-relaxed overflow-x-auto whitespace-pre-wrap min-h-[300px]">
                {output || "// Output code and architecture analysis will appear here..."}
              </div>
            </div>

            {/* Sandbox Runner Terminal Output */}
            {sandboxOutput && (
              <div className="mt-4 pt-4 border-t border-slate-800 bg-slate-950 p-4 rounded-xl font-mono text-[11px] text-slate-300 border border-emerald-500/30">
                <div className="flex items-center gap-2 text-emerald-400 font-bold mb-1">
                  <Terminal className="w-3 h-3" /> Console Logs:
                </div>
                <div className="whitespace-pre-wrap text-slate-400">{sandboxOutput}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
