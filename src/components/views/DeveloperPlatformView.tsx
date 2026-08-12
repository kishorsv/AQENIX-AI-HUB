import React, { useState } from "react";
import {
  Terminal,
  Key,
  Code2,
  Database,
  Route,
  Zap,
  Copy,
  Plus,
  CheckCircle2,
  Server,
  Activity,
  Layers
} from "lucide-react";

export const DeveloperPlatformView: React.FC = () => {
  const [apiKeys, setApiKeys] = useState([
    { id: "key_1", name: "Production Gateway Key", key: "aqenix_live_9f83a21bc90d4e", created: "2026-08-01", usage: "142,390 reqs" },
    { id: "key_2", name: "Staging RAG Vector Index Key", key: "aqenix_test_3a71f08e92c", created: "2026-08-10", usage: "12,110 reqs" }
  ]);

  const [activeTab, setActiveTab] = useState<"keys" | "playground" | "rag" | "router" | "sdks">("keys");
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);

  const createApiKey = () => {
    const newKey = {
      id: `key_${Date.now()}`,
      name: `Developer App Key #${apiKeys.length + 1}`,
      key: `aqenix_live_${Math.random().toString(36).substring(2, 15)}`,
      created: new Date().toISOString().split("T")[0],
      usage: "0 reqs"
    };
    setApiKeys([...apiKeys, newKey]);
  };

  const copyToClipboard = (key: string, id: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKeyId(id);
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30">
              <Terminal className="w-5 h-5" />
            </div>
            <h1 className="font-orbitron font-extrabold text-2xl text-white tracking-wide">
              AI DEVELOPER PLATFORM & GATEWAY
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Build custom software with AQENIX AI API Keys, Embeddings RAG Vector Indexes, Model Gateway Routers, and SDKs.
          </p>
        </div>

        <button
          onClick={createApiKey}
          className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs flex items-center gap-2 shadow-[0_0_15px_rgba(239,68,68,0.4)]"
        >
          <Plus className="w-4 h-4" /> Create API Key
        </button>
      </div>

      {/* Developer Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3 text-xs font-mono">
        <button
          onClick={() => setActiveTab("keys")}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
            activeTab === "keys"
              ? "bg-red-600 text-white font-bold"
              : "bg-black/40 text-slate-400 hover:text-white border border-white/10"
          }`}
        >
          <Key className="w-3.5 h-3.5" /> API Keys & Gateway Secrets
        </button>

        <button
          onClick={() => setActiveTab("playground")}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
            activeTab === "playground"
              ? "bg-red-600 text-white font-bold"
              : "bg-black/40 text-slate-400 hover:text-white border border-white/10"
          }`}
        >
          <Code2 className="w-3.5 h-3.5" /> API Playground & cURL
        </button>

        <button
          onClick={() => setActiveTab("rag")}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
            activeTab === "rag"
              ? "bg-red-600 text-white font-bold"
              : "bg-black/40 text-slate-400 hover:text-white border border-white/10"
          }`}
        >
          <Database className="w-3.5 h-3.5" /> Embeddings & Vector RAG Builder
        </button>

        <button
          onClick={() => setActiveTab("router")}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
            activeTab === "router"
              ? "bg-red-600 text-white font-bold"
              : "bg-black/40 text-slate-400 hover:text-white border border-white/10"
          }`}
        >
          <Route className="w-3.5 h-3.5" /> Intelligent AI Model Router
        </button>
      </div>

      {/* Tab 1: API Keys List */}
      {activeTab === "keys" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {apiKeys.map((k) => (
              <div key={k.id} className="aqenix-glass-card p-5 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-orbitron font-bold text-sm text-white">{k.name}</h3>
                  <span className="text-[10px] font-mono bg-red-950/80 text-red-400 border border-red-500/40 px-2 py-0.5 rounded-full">
                    Active
                  </span>
                </div>

                <div className="bg-black/80 p-3 rounded-xl border border-white/10 flex items-center justify-between font-mono text-xs text-slate-300">
                  <span className="truncate max-w-[200px]">{k.key}</span>
                  <button
                    onClick={() => copyToClipboard(k.key, k.id)}
                    className="text-red-400 hover:text-white p-1"
                  >
                    {copiedKeyId === k.id ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-1">
                  <span>Created: {k.created}</span>
                  <span>Total Requests: {k.usage}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: API Playground */}
      {activeTab === "playground" && (
        <div className="aqenix-glass-card p-6 rounded-3xl space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-white font-bold uppercase flex items-center gap-2">
              <Server className="w-4 h-4 text-red-400" /> Endpoint: POST /api/v1/aqenix/intent
            </span>
            <span className="text-emerald-400 font-bold">200 OK (0.24s)</span>
          </div>

          <pre className="bg-black/90 p-4 rounded-2xl text-emerald-400 border border-white/10 overflow-x-auto">
{`curl -X POST "https://aqenix.ai/api/v1/intent" \\
  -H "Authorization: Bearer aqenix_live_9f83a21bc90d4e" \\
  -H "Content-Type: application/json" \\
  -d '{
    "prompt": "Research market trends and compile presentation",
    "model": "gemini-2.5-flash",
    "enableWebSearch": true,
    "outputFormats": ["summary", "presentation", "pdf"]
  }'`}
          </pre>
        </div>
      )}

      {/* Tab 3: RAG Builder */}
      {activeTab === "rag" && (
        <div className="aqenix-glass-card p-6 rounded-3xl space-y-4">
          <h3 className="font-orbitron font-bold text-sm text-white uppercase flex items-center gap-2">
            <Database className="w-4 h-4 text-red-400" /> Vector Database RAG Indexer
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Upload text, PDF, markdown or JSON datasets to generate 1536-dimensional embeddings with cosine similarity vector search for grounded AI knowledge.
          </p>
          <div className="p-8 border-2 border-dashed border-white/20 rounded-2xl text-center space-y-2 hover:border-red-500/50 cursor-pointer">
            <Database className="w-8 h-8 text-red-400 mx-auto" />
            <p className="text-xs font-mono text-white">Drag & Drop knowledge files to index into Vector DB</p>
            <p className="text-[10px] text-slate-500">Supports .pdf, .txt, .csv, .json, .md</p>
          </div>
        </div>
      )}
    </div>
  );
};
