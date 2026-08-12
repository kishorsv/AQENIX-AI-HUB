import React, { useState } from "react";
import {
  LayoutGrid,
  Plus,
  Sparkles,
  FileText,
  Image as ImageIcon,
  Code2,
  Bot,
  BarChart3,
  StickyNote,
  Trash2,
  Maximize2,
  Zap,
  Download,
  Share2,
  Move
} from "lucide-react";

interface CanvasNode {
  id: string;
  type: "text" | "image" | "code" | "pdf" | "chart" | "agent" | "note";
  title: string;
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color?: string;
}

export const CanvasView: React.FC = () => {
  const [nodes, setNodes] = useState<CanvasNode[]>([
    {
      id: "node_1",
      type: "text",
      title: "Research Executive Summary",
      content: "AQENIX AI Core identified top trends in autonomous agent swarms and multimodal AI reasoning frameworks.",
      x: 50,
      y: 60,
      width: 320,
      height: 180,
      color: "border-red-500/40"
    },
    {
      id: "node_2",
      type: "image",
      title: "Cybernetic AI Core Visual",
      content: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      x: 410,
      y: 60,
      width: 300,
      height: 220,
      color: "border-purple-500/40"
    },
    {
      id: "node_3",
      type: "code",
      title: "React Multimodal Hook",
      content: "export const useAQENIX = () => {\n  const [state, setState] = useState();\n  return { state };\n};",
      x: 50,
      y: 270,
      width: 330,
      height: 200,
      color: "border-emerald-500/40"
    },
    {
      id: "node_4",
      type: "agent",
      title: "Deployed Research Agent",
      content: "Status: Active • Auto-crawling web citations every 6 hours.",
      x: 410,
      y: 310,
      width: 300,
      height: 160,
      color: "border-cyan-500/40"
    }
  ]);

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [aiTransformPrompt, setAiTransformPrompt] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const addNode = (type: CanvasNode["type"]) => {
    const newNode: CanvasNode = {
      id: `node_${Date.now()}`,
      type,
      title: `New ${type.toUpperCase()} Node`,
      content:
        type === "image"
          ? "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          : type === "code"
          ? "// Insert code snippet here"
          : "Type node thoughts or prompt instructions...",
      x: 100 + Math.random() * 200,
      y: 100 + Math.random() * 150,
      width: 280,
      height: 180,
      color: "border-white/20"
    };
    setNodes([...nodes, newNode]);
    setSelectedNodeId(newNode.id);
  };

  const deleteNode = (id: string) => {
    setNodes(nodes.filter((n) => n.id !== id));
    if (selectedNodeId === id) setSelectedNodeId(null);
  };

  const handleAITransform = () => {
    if (!selectedNodeId || !aiTransformPrompt.trim()) return;
    setIsProcessing(true);

    setTimeout(() => {
      setNodes((prev) =>
        prev.map((n) => {
          if (n.id === selectedNodeId) {
            return {
              ...n,
              content: `[AI Transformed via "${aiTransformPrompt}"]\n\n${n.content}`
            };
          }
          return n;
        })
      );
      setIsProcessing(false);
      setAiTransformPrompt("");
    }, 1200);
  };

  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30">
              <LayoutGrid className="w-5 h-5" />
            </div>
            <h1 className="font-orbitron font-extrabold text-2xl text-white tracking-wide">
              AI CANVAS WORKSPACE
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Infinite spatial workspace to combine text, artwork, code, charts, PDFs, and active AI Agents.
          </p>
        </div>

        {/* Toolbar Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => addNode("text")}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 flex items-center gap-1.5 transition-all"
          >
            <FileText className="w-3.5 h-3.5 text-red-400" /> + Text
          </button>
          <button
            onClick={() => addNode("image")}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 flex items-center gap-1.5 transition-all"
          >
            <ImageIcon className="w-3.5 h-3.5 text-purple-400" /> + Image
          </button>
          <button
            onClick={() => addNode("code")}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 flex items-center gap-1.5 transition-all"
          >
            <Code2 className="w-3.5 h-3.5 text-emerald-400" /> + Code
          </button>
          <button
            onClick={() => addNode("agent")}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 flex items-center gap-1.5 transition-all"
          >
            <Bot className="w-3.5 h-3.5 text-cyan-400" /> + Agent
          </button>
          <button
            onClick={() => addNode("note")}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 flex items-center gap-1.5 transition-all"
          >
            <StickyNote className="w-3.5 h-3.5 text-amber-400" /> + Note
          </button>
        </div>
      </div>

      {/* AI Spatial Command Bar */}
      {selectedNodeId && (
        <div className="bg-black/90 border border-red-500/40 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-[0_0_25px_rgba(239,68,68,0.2)]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-red-400 animate-pulse" />
            <span className="text-xs font-mono font-bold text-white uppercase">
              Transform Node Selected ({selectedNodeId})
            </span>
          </div>

          <div className="flex-1 flex items-center gap-2 max-w-xl">
            <input
              type="text"
              value={aiTransformPrompt}
              onChange={(e) => setAiTransformPrompt(e.target.value)}
              placeholder="e.g. Summarize into bullet points, rewrite in Python, or extract keywords..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
            />
            <button
              onClick={handleAITransform}
              disabled={isProcessing}
              className="px-4 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs shrink-0 flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{isProcessing ? "Executing..." : "Apply AI"}</span>
            </button>
          </div>

          <button
            onClick={() => deleteNode(selectedNodeId)}
            className="text-red-400 hover:text-red-300 p-1.5 hover:bg-white/5 rounded-lg text-xs flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" /> Remove Node
          </button>
        </div>
      )}

      {/* Infinite Grid Canvas Workspace Frame */}
      <div className="relative w-full h-[550px] rounded-3xl bg-black/80 border border-white/10 overflow-hidden shadow-2xl relative cursor-crosshair flex flex-col justify-between p-6">
        {/* Subtle Spatial Dot Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #ef4444 1px, transparent 1px)",
            backgroundSize: "28px 28px"
          }}
        />

        {/* Nodes Grid Layout */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto max-h-full p-2 custom-scrollbar">
          {nodes.map((node) => {
            const isSelected = selectedNodeId === node.id;
            return (
              <div
                key={node.id}
                onClick={() => setSelectedNodeId(node.id)}
                className={`aqenix-glass-card rounded-2xl p-4 transition-all duration-300 cursor-pointer relative group ${
                  isSelected
                    ? "border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)] scale-[1.02]"
                    : `${node.color || "border-white/10"} hover:border-white/30`
                }`}
              >
                {/* Node Title Header */}
                <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                  <div className="flex items-center gap-2">
                    <Move className="w-3.5 h-3.5 text-slate-500 group-hover:text-red-400" />
                    <span className="text-xs font-orbitron font-bold text-white truncate max-w-[160px]">
                      {node.title}
                    </span>
                  </div>
                  <span className="text-[9px] font-mono uppercase bg-white/5 border border-white/10 px-2 py-0.5 rounded text-slate-400">
                    {node.type}
                  </span>
                </div>

                {/* Node Body Content */}
                {node.type === "image" ? (
                  <div className="space-y-2">
                    <img
                      src={node.content}
                      alt={node.title}
                      className="w-full h-36 object-cover rounded-xl border border-white/10"
                    />
                  </div>
                ) : node.type === "code" ? (
                  <pre className="bg-black/90 p-3 rounded-xl text-[11px] font-mono text-emerald-400 border border-white/5 overflow-x-auto max-h-36">
                    {node.content}
                  </pre>
                ) : (
                  <p className="text-xs text-slate-300 leading-relaxed font-sans line-clamp-5 whitespace-pre-wrap">
                    {node.content}
                  </p>
                )}

                {/* Node Quick Controls */}
                <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                  <span>ID: {node.id}</span>
                  <span className="text-red-400 hover:text-white">Click to transform →</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Canvas Controls */}
        <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>Active Nodes: {nodes.length}</span>
          <div className="flex items-center gap-3">
            <span>Canvas Scale: 100%</span>
            <span>Spatial Grid: Snap On</span>
          </div>
        </div>
      </div>
    </div>
  );
};
