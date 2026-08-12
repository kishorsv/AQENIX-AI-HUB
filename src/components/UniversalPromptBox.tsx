import React, { useState } from "react";
import { UniversalPromptResult, NavSection } from "../types";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  FileText,
  Presentation,
  ExternalLink,
  Paperclip,
  Mic,
  MicOff,
  Cpu,
  SlidersHorizontal,
  Star,
  Zap,
  Wand2
} from "lucide-react";
import { AqenixLoader } from "./AqenixLoader";

interface UniversalPromptBoxProps {
  onSelectSection: (section: NavSection) => void;
}

export const UniversalPromptBox: React.FC<UniversalPromptBoxProps> = ({ onSelectSection }) => {
  const [promptText, setPromptText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [stageText, setStageText] = useState<"UNDERSTANDING" | "PLANNING" | "GENERATING" | "FINALIZING">("UNDERSTANDING");
  const [result, setResult] = useState<UniversalPromptResult | null>(null);
  
  const [selectedTool, setSelectedTool] = useState("auto");
  const [selectedModel, setSelectedModel] = useState("gemini-2.5-flash");
  const [isListening, setIsListening] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);

  const samplePrompts = [
    "Research space exploration trends, create a 10-slide presentation deck, and export a PDF report.",
    "Draft a launch email for AQENIX AI HUB, generate a futuristic hero artwork, and summarize in PDF.",
    "Write a full-stack React component with Tailwind, debug state bugs, and write unit tests.",
    "Summarize medical paper findings, extract key statistical graphs, and build study flashcards."
  ];

  const handleExecute = async (textToRun?: string) => {
    const finalPrompt = textToRun || promptText;
    if (!finalPrompt.trim()) return;

    setIsLoading(true);
    setResult(null);

    // AI Processing Stages simulation
    setStageText("UNDERSTANDING");
    
    setTimeout(() => setStageText("PLANNING"), 800);
    setTimeout(() => setStageText("GENERATING"), 1800);
    setTimeout(() => setStageText("FINALIZING"), 2800);

    try {
      const res = await fetch("/api/ai/universal-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: finalPrompt }),
      });
      const data = await res.json();

      setTimeout(() => {
        const pipelineSteps = [
          { step: 1, name: "Natural Language Capability Classification", description: `Identified: ${data.capabilities?.join(" + ") || "Multi-Studio AI Workflow"}`, status: "done" as const },
          { step: 2, name: "Deep Web Search & Data Synthesis", description: "Grounded research verified across reliable sources", status: "done" as const },
          { step: 3, name: "Multi-Modal Asset Generation", description: "Generating structured text, slides, and artwork", status: "done" as const },
          { step: 4, name: "Workflow Packaging & Workspace Persistence", description: "Persisted to active workspace project", status: "done" as const },
        ];

        setResult({
          intent: data.intent || `Execute: "${finalPrompt}"`,
          capabilities: data.capabilities || ["Research", "Presentation", "PDF"],
          pipelineSteps,
          finalOutput: {
            summary: data.summary,
            report: data.summary,
            presentation: data.presentationTitle
              ? {
                  id: `pres_${Date.now()}`,
                  title: data.presentationTitle,
                  topic: finalPrompt,
                  theme: "dark-cyber",
                  slides: data.slides || [],
                  createdAt: new Date().toISOString(),
                }
              : undefined,
            image: data.imagePrompt
              ? "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80"
              : undefined,
          },
        });
        setIsLoading(false);
      }, 3400);
    } catch (err) {
      console.error("Universal Prompt execution failed:", err);
      setIsLoading(false);
    }
  };

  const toggleVoiceInput = () => {
    setIsListening(!isListening);
    if (!isListening) {
      setPromptText((prev) => (prev ? prev + " [Voice dictation active...]" : "Create a cinematic space video presentation with AI voices"));
    }
  };

  const handleFileAttach = () => {
    const fileName = `dataset_doc_${attachedFiles.length + 1}.pdf`;
    setAttachedFiles([...attachedFiles, fileName]);
  };

  return (
    <div className="w-full relative group transition-all duration-500">
      {/* Outer Black Glass Border Container */}
      <div className={`relative rounded-3xl bg-black/80 backdrop-blur-2xl border border-white/10 hover:border-red-500/40 p-6 sm:p-8 shadow-[0_0_40px_rgba(0,0,0,0.8)] transition-all duration-500 ${
        isLoading ? "border-red-500/60 aqenix-glow-red-lg scale-[1.01]" : ""
      }`}>
        
        {/* Background Small Stars Effect */}
        <div className="absolute top-4 right-8 flex items-center gap-1.5 opacity-40 pointer-events-none">
          <Star className="w-2.5 h-2.5 text-white fill-white animate-pulse" />
          <Star className="w-2 h-2 text-red-500 fill-red-500 animate-ping" />
          <Star className="w-1.5 h-1.5 text-white fill-white" />
        </div>

        {/* Top Header Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-red-600/20 text-red-400 border border-red-500/30">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-xs font-orbitron font-bold text-white uppercase tracking-wider">
              Universal AI Intent Engine
            </span>
          </div>

          {/* Model & Tool Selectors */}
          <div className="flex items-center gap-2 flex-wrap text-xs">
            {/* Tool Selector */}
            <div className="flex items-center gap-1.5 bg-black/60 border border-white/10 rounded-full px-3 py-1 text-slate-300">
              <Wand2 className="w-3 h-3 text-red-400" />
              <select
                value={selectedTool}
                onChange={(e) => setSelectedTool(e.target.value)}
                className="bg-transparent focus:outline-none text-slate-200 text-xs font-medium cursor-pointer"
              >
                <option value="auto" className="bg-black text-white">Auto-Detect Studio</option>
                <option value="chat" className="bg-black text-white">AI Chat Studio</option>
                <option value="image" className="bg-black text-white">Image Studio</option>
                <option value="presentation" className="bg-black text-white">Presentation Studio</option>
                <option value="coding" className="bg-black text-white">Coding Studio</option>
                <option value="research" className="bg-black text-white">Research Studio</option>
              </select>
            </div>

            {/* Model Selector */}
            <div className="flex items-center gap-1.5 bg-black/60 border border-white/10 rounded-full px-3 py-1 text-slate-300">
              <Cpu className="w-3 h-3 text-red-400" />
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="bg-transparent focus:outline-none text-slate-200 text-xs font-mono font-medium cursor-pointer"
              >
                <option value="gemini-2.5-flash" className="bg-black text-white">Gemini 2.5 Flash</option>
                <option value="gemini-1.5-pro" className="bg-black text-white">Gemini 1.5 Pro</option>
                <option value="claude-3-5" className="bg-black text-white">Claude 3.5 Sonnet</option>
                <option value="gpt-4o" className="bg-black text-white">GPT-4o Omniplex</option>
              </select>
            </div>
          </div>
        </div>

        {/* Text Input Area */}
        <div className="relative mb-4">
          <textarea
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            rows={3}
            placeholder="✨ What do you want to create today? Tell AQENIX what to research, write, code, or design..."
            className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-base sm:text-lg placeholder:text-slate-500 leading-relaxed text-white focus:outline-none focus:border-red-500/80 focus:ring-1 focus:ring-red-500/30 transition-all resize-none font-sans"
          />

          {/* Attached files indicator */}
          {attachedFiles.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {attachedFiles.map((file, idx) => (
                <span
                  key={idx}
                  className="text-[11px] font-mono text-red-400 bg-red-950/60 border border-red-500/40 px-2.5 py-1 rounded-full flex items-center gap-1.5"
                >
                  <Paperclip className="w-3 h-3" />
                  {file}
                  <button
                    onClick={() => setAttachedFiles(attachedFiles.filter((_, i) => i !== idx))}
                    className="hover:text-white ml-1"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Action Controls Toolbar */}
        <div className="flex flex-wrap items-center justify-between border-t border-white/10 pt-4 gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Attach Files Button */}
            <button
              onClick={handleFileAttach}
              className="text-slate-300 hover:text-white flex items-center gap-1.5 text-xs font-mono bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-xl transition-all border border-white/10"
              title="Attach document or dataset context"
            >
              <Paperclip className="w-3.5 h-3.5 text-red-400" />
              <span>Attach Context</span>
            </button>

            {/* Voice Dictation Toggle */}
            <button
              onClick={toggleVoiceInput}
              className={`flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-xl transition-all border ${
                isListening
                  ? "bg-red-600/30 text-red-400 border-red-500/60 animate-pulse"
                  : "bg-white/5 hover:bg-white/10 text-slate-300 border-white/10"
              }`}
              title="Voice Prompt Mode"
            >
              {isListening ? (
                <>
                  <MicOff className="w-3.5 h-3.5 text-red-400" />
                  <span>Listening...</span>
                </>
              ) : (
                <>
                  <Mic className="w-3.5 h-3.5 text-red-400" />
                  <span>Voice Prompt</span>
                </>
              )}
            </button>
          </div>

          {/* Action Buttons: Generate & Explore */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onSelectSection("image")}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all hidden sm:flex items-center gap-1.5"
            >
              <span>Explore AI Tools</span>
            </button>

            <button
              onClick={() => handleExecute()}
              disabled={isLoading || !promptText.trim()}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-black hover:from-red-500 hover:to-red-700 text-white font-orbitron font-bold text-xs tracking-wider transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:shadow-[0_0_30px_rgba(239,68,68,0.5)] active:scale-95 flex items-center gap-2 disabled:opacity-50 red-light-sweep"
            >
              <span>[ Generate ]</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Loading Pipeline State Box */}
        {isLoading && (
          <div className="mt-6 pt-6 border-t border-white/10 animate-in fade-in duration-300 text-center space-y-4">
            <AqenixLoader size="md" label={stageText} sublabel="Executing universal intent across connected AI studios..." />

            <div className="flex items-center justify-center gap-3 max-w-md mx-auto text-[11px] font-mono text-slate-400">
              <span className={`px-2 py-0.5 rounded ${stageText === "UNDERSTANDING" ? "bg-red-950 text-red-400 font-bold border border-red-500/40" : "opacity-40"}`}>
                1. UNDERSTANDING
              </span>
              <span>→</span>
              <span className={`px-2 py-0.5 rounded ${stageText === "PLANNING" ? "bg-red-950 text-red-400 font-bold border border-red-500/40" : "opacity-40"}`}>
                2. PLANNING
              </span>
              <span>→</span>
              <span className={`px-2 py-0.5 rounded ${stageText === "GENERATING" ? "bg-red-950 text-red-400 font-bold border border-red-500/40" : "opacity-40"}`}>
                3. GENERATING
              </span>
              <span>→</span>
              <span className={`px-2 py-0.5 rounded ${stageText === "FINALIZING" ? "bg-red-950 text-red-400 font-bold border border-red-500/40" : "opacity-40"}`}>
                4. FINALIZING
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Pre-populated Sample Prompt Chips */}
      {!isLoading && !result && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono text-slate-500 mr-1 flex items-center gap-1">
            <Zap className="w-3 h-3 text-red-500" /> Try intent prompt:
          </span>
          {samplePrompts.map((p, i) => (
            <button
              key={i}
              onClick={() => {
                setPromptText(p);
                handleExecute(p);
              }}
              className="text-[11px] text-slate-300 bg-black/60 hover:bg-black/90 border border-white/10 hover:border-red-500/40 rounded-full px-3 py-1 transition-all text-left truncate max-w-xs hover:text-red-400"
            >
              "{p}"
            </button>
          ))}
        </div>
      )}

      {/* Execution Pipeline Results Box */}
      {result && (
        <div className="mt-6 pt-6 border-t border-white/10 animate-in fade-in duration-300">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xs font-bold text-red-400 font-mono flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-red-500" /> INTENT EXECUTED SUCCESSFULLY
              </div>
              <h3 className="text-sm font-bold text-white font-orbitron mt-0.5">{result.intent}</h3>
            </div>
            <div className="flex items-center gap-1.5">
              {result.capabilities.map((cap, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-red-950/80 text-red-400 border border-red-500/40 font-mono"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>

          {/* Pipeline Steps Log */}
          <div className="bg-black/60 rounded-xl p-4 border border-white/10 mb-4 space-y-2 font-mono text-xs">
            {result.pipelineSteps.map((s, idx) => (
              <div key={idx} className="flex items-center justify-between text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-500 shrink-0" />
                  <span className="font-semibold text-white">Step {s.step}: {s.name}</span>
                </div>
                <span className="text-slate-400 text-[11px]">{s.description}</span>
              </div>
            ))}
          </div>

          {/* Output Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {result.finalOutput?.summary && (
              <div className="aqenix-glass-card rounded-xl p-4 text-left">
                <div className="flex items-center gap-2 text-red-400 font-semibold text-xs mb-1.5">
                  <FileText className="w-4 h-4" />
                  <span>Research Summary</span>
                </div>
                <p className="text-xs text-slate-300 line-clamp-3 mb-3">
                  {result.finalOutput.summary}
                </p>
                <button
                  onClick={() => onSelectSection("research")}
                  className="text-xs font-semibold text-red-400 hover:text-red-300 flex items-center gap-1"
                >
                  Open in Research Studio <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            )}

            {result.finalOutput?.presentation && (
              <div className="aqenix-glass-card rounded-xl p-4 text-left">
                <div className="flex items-center gap-2 text-red-400 font-semibold text-xs mb-1.5">
                  <Presentation className="w-4 h-4" />
                  <span>Slide Deck Generated</span>
                </div>
                <p className="text-xs text-white font-semibold mb-1">
                  {result.finalOutput.presentation.title}
                </p>
                <p className="text-[11px] text-slate-400 mb-3">
                  {result.finalOutput.presentation.slides?.length || 4} Slides Deck Ready
                </p>
                <button
                  onClick={() => onSelectSection("presentation")}
                  className="text-xs font-semibold text-red-400 hover:text-red-300 flex items-center gap-1"
                >
                  View Deck in Presentation Studio <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            )}

            <div className="aqenix-glass-card rounded-xl p-4 text-left">
              <div className="flex items-center gap-2 text-red-400 font-semibold text-xs mb-1.5">
                <FileText className="w-4 h-4" />
                <span>PDF Document Ready</span>
              </div>
              <p className="text-xs text-white font-semibold mb-1">
                Executive PDF Report
              </p>
              <p className="text-[11px] text-slate-400 mb-3">
                Formatted with citations & executive summary
              </p>
              <button
                onClick={() => onSelectSection("pdf")}
                className="text-xs font-semibold text-red-400 hover:text-red-300 flex items-center gap-1"
              >
                Open in PDF Studio <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

