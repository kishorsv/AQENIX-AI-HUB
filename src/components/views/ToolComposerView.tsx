import React, { useState } from "react";
import {
  SlidersHorizontal,
  Plus,
  Sparkles,
  Search,
  PenTool,
  Image as ImageIcon,
  FileText,
  Presentation,
  Code2,
  Zap,
  CheckCircle2,
  Trash2,
  Play
} from "lucide-react";

interface CompositeEngine {
  id: string;
  name: string;
  icon: any;
  desc: string;
}

export const ToolComposerView: React.FC = () => {
  const availableEngines: CompositeEngine[] = [
    { id: "research", name: "Deep Web Search", icon: Search, desc: "Grounding research with citations" },
    { id: "writer", name: "AI Writer & Editor", icon: PenTool, desc: "Draft structured reports or blogs" },
    { id: "image", name: "Artwork Generator", icon: ImageIcon, desc: "Generate hero images & graphics" },
    { id: "pdf", name: "Executive PDF Exporter", icon: FileText, desc: "Compile into downloadable PDF" },
    { id: "presentation", name: "Slide Deck Builder", icon: Presentation, desc: "Generate presentation slides" },
    { id: "code", name: "Code & SQL Assistant", icon: Code2, desc: "Write technical code blocks" }
  ];

  const [toolName, setToolName] = useState("Market Research & Deck Publisher");
  const [selectedEngineIds, setSelectedEngineIds] = useState<string[]>(["research", "writer", "image", "pdf"]);
  const [testInput, setTestInput] = useState("Research AI startup funding trends in 2026, write a summary, generate an artwork cover, and produce a PDF report.");
  const [isRunningTool, setIsRunningTool] = useState(false);
  const [executionLog, setExecutionLog] = useState<string[]>([]);

  const toggleEngine = (id: string) => {
    if (selectedEngineIds.includes(id)) {
      setSelectedEngineIds(selectedEngineIds.filter((e) => e !== id));
    } else {
      setSelectedEngineIds([...selectedEngineIds, id]);
    }
  };

  const handleTestTool = () => {
    if (!testInput.trim()) return;
    setIsRunningTool(true);
    setExecutionLog([]);

    selectedEngineIds.forEach((id, index) => {
      setTimeout(() => {
        const engineObj = availableEngines.find((e) => e.id === id);
        setExecutionLog((prev) => [...prev, `[Step ${index + 1}] Executing ${engineObj?.name}... OK`]);
        if (index === selectedEngineIds.length - 1) {
          setTimeout(() => {
            setExecutionLog((prev) => [...prev, "✨ Composite AI Tool Workflow Completed Successfully!"]);
            setIsRunningTool(false);
          }, 600);
        }
      }, (index + 1) * 700);
    });
  };

  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <h1 className="font-orbitron font-extrabold text-2xl text-white tracking-wide">
              AI TOOL COMPOSER
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Compose custom multi-engine tools by chaining Research + Writer + Artwork + Presentation + PDF engines together.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Tool Composer Studio Configuration */}
        <div className="aqenix-glass-card p-6 rounded-3xl space-y-6">
          <h2 className="font-orbitron font-bold text-sm text-white uppercase flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-red-400" /> 1. Name & Select Studio Engines
          </h2>

          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-400">Custom Tool Title</label>
            <input
              type="text"
              value={toolName}
              onChange={(e) => setToolName(e.target.value)}
              className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-red-500"
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-mono text-slate-400">Stack AI Capabilities ({selectedEngineIds.length} Selected)</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {availableEngines.map((eng) => {
                const Icon = eng.icon;
                const isSelected = selectedEngineIds.includes(eng.id);
                return (
                  <button
                    key={eng.id}
                    onClick={() => toggleEngine(eng.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                      isSelected
                        ? "bg-red-950/60 border-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                        : "bg-black/40 border-white/10 text-slate-400 hover:border-white/20"
                    }`}
                  >
                    <div className={`p-2 rounded-xl shrink-0 ${isSelected ? "bg-red-600 text-white" : "bg-white/5 text-slate-400"}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-orbitron font-bold text-xs text-white">{eng.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">{eng.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Execution Tester */}
        <div className="aqenix-glass-card p-6 rounded-3xl space-y-6 flex flex-col justify-between">
          <div>
            <h2 className="font-orbitron font-bold text-sm text-white uppercase flex items-center gap-2 mb-4">
              <Play className="w-4 h-4 text-red-400" /> 2. Test Composite Tool Run
            </h2>

            <div className="space-y-3">
              <label className="text-xs font-mono text-slate-400">Input Prompt Test Case</label>
              <textarea
                value={testInput}
                onChange={(e) => setTestInput(e.target.value)}
                rows={4}
                className="w-full bg-black/60 border border-white/10 rounded-2xl p-3 text-xs text-white focus:outline-none focus:border-red-500"
              />

              <button
                onClick={handleTestTool}
                disabled={isRunningTool || selectedEngineIds.length === 0}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-black hover:from-red-500 text-white font-orbitron font-bold text-xs flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 text-red-400" />
                <span>{isRunningTool ? "Executing Stack..." : "Run Composite Tool"}</span>
              </button>
            </div>
          </div>

          {/* Execution Pipeline Console */}
          <div className="bg-black/90 p-4 rounded-2xl border border-white/10 space-y-2 font-mono text-xs min-h-[160px]">
            <div className="text-[10px] text-slate-500 uppercase border-b border-white/10 pb-1 mb-2">
              Execution Logs & Step Chain
            </div>
            {executionLog.length === 0 ? (
              <span className="text-slate-600 italic">Click "Run Composite Tool" to view real-time engine execution...</span>
            ) : (
              executionLog.map((log, idx) => (
                <div key={idx} className="flex items-center gap-2 text-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  <span>{log}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
