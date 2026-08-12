import React, { useState } from "react";
import { AgentConfig } from "../../types";
import {
  Bot,
  Plus,
  Sparkles,
  Search,
  Code2,
  Image as ImageIcon,
  FileText,
  Send,
  User,
  CheckCircle2,
  Trash2
} from "lucide-react";

interface AgentsViewProps {
  agents: AgentConfig[];
}

export const AgentsView: React.FC<AgentsViewProps> = ({ agents: initialAgents }) => {
  const [agents, setAgents] = useState<AgentConfig[]>(initialAgents);
  const [selectedAgent, setSelectedAgent] = useState<AgentConfig | null>(initialAgents[0] || null);

  // Agent Creator State
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [systemInstruction, setSystemInstruction] = useState("");
  const [model, setModel] = useState("gemini-3.6-flash");
  const [tools, setTools] = useState<string[]>(["Web Search", "Code Interpreter"]);

  // Playground Chat
  const [query, setQuery] = useState("");
  const [chatLog, setChatLog] = useState<{ role: string; text: string }[]>([]);

  const handleCreateAgent = () => {
    if (!name.trim() || !systemInstruction.trim()) return;

    const newAgent: AgentConfig = {
      id: `agent_${Date.now()}`,
      name,
      role,
      systemInstruction,
      model,
      tools,
      knowledgeFiles: [],
      createdAt: new Date().toISOString(),
    };

    setAgents([newAgent, ...agents]);
    setSelectedAgent(newAgent);
    setName("");
    setRole("");
    setSystemInstruction("");
  };

  const handleSendToAgent = () => {
    if (!query.trim() || !selectedAgent) return;

    const userText = query;
    setQuery("");
    setChatLog((prev) => [...prev, { role: "user", text: userText }]);

    setTimeout(() => {
      setChatLog((prev) => [
        ...prev,
        {
          role: "agent",
          text: `[Agent ${selectedAgent.name}] executed query: "${userText}". Applied system instruction and tools: [${(selectedAgent.tools || selectedAgent.enabledTools || []).join(", ")}]. Result processed successfully.`,
        },
      ]);
    }, 1000);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Bot className="w-6 h-6 text-fuchsia-400" />
            <span>AI Agents & Custom Workforce</span>
          </h1>
          <p className="text-xs text-slate-400">
            Create, configure, and deploy specialized autonomous AI agents with tools and instructions
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Creator Panel */}
        <div className="space-y-6 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 h-fit">
          <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <Plus className="w-4 h-4 text-fuchsia-400" />
            <span>Create Custom Agent</span>
          </h2>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
                Agent Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. 'Space Mission Telemetry Specialist'"
                className="w-full bg-slate-950 text-xs text-slate-100 rounded-xl px-3 py-2 border border-slate-800 focus:outline-none focus:border-fuchsia-500 mt-1"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
                Role / Title
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. 'Data Analyst & Technical Writer'"
                className="w-full bg-slate-950 text-xs text-slate-100 rounded-xl px-3 py-2 border border-slate-800 focus:outline-none focus:border-fuchsia-500 mt-1"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
                System Instructions
              </label>
              <textarea
                value={systemInstruction}
                onChange={(e) => setSystemInstruction(e.target.value)}
                placeholder="Specify precise persona, guidelines, output format, and domain constraints..."
                className="w-full h-28 bg-slate-950 text-slate-100 text-xs placeholder-slate-500 rounded-xl p-3 border border-slate-800 focus:outline-none focus:border-fuchsia-500 resize-none mt-1"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
                Allowed Tools
              </label>
              <div className="grid grid-cols-2 gap-1.5 mt-1">
                {["Web Search", "Code Interpreter", "Image Gen", "PDF Exporter"].map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      if (tools.includes(t)) setTools(tools.filter((x) => x !== t));
                      else setTools([...tools, t]);
                    }}
                    className={`p-2 rounded-lg text-[11px] font-medium border text-left transition-all ${
                      tools.includes(t)
                        ? "bg-fuchsia-600/20 text-fuchsia-300 border-fuchsia-500/50"
                        : "bg-slate-950 text-slate-400 border-slate-800"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleCreateAgent}
              disabled={!name.trim() || !systemInstruction.trim()}
              className="w-full py-2.5 bg-gradient-to-r from-fuchsia-600 to-pink-600 hover:opacity-95 text-white font-semibold text-xs rounded-xl shadow-lg shadow-fuchsia-600/20 disabled:opacity-50 transition-all mt-2"
            >
              Deploy Custom Agent
            </button>
          </div>
        </div>

        {/* Right Deployed Agents & Playground */}
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
              Active Custom Agents
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {agents.map((a) => (
                <div
                  key={a.id}
                  onClick={() => setSelectedAgent(a)}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                    selectedAgent?.id === a.id
                      ? "bg-fuchsia-600/20 border-fuchsia-500/50 text-slate-100"
                      : "bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-900"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Bot className="w-4 h-4 text-fuchsia-400 shrink-0" />
                    <span className="font-bold text-xs text-slate-100 truncate">{a.name}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-1">{a.role}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {(a.tools || a.enabledTools || []).map((t, idx) => (
                      <span key={idx} className="text-[9px] bg-slate-950 text-fuchsia-300 px-1.5 py-0.5 rounded border border-slate-800 font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Playground Chat */}
          {selectedAgent ? (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Bot className="w-5 h-5 text-fuchsia-400" />
                  <span className="font-bold text-sm text-slate-100">{selectedAgent.name} Playground</span>
                </div>
                <span className="text-xs font-mono text-fuchsia-400">{selectedAgent.model}</span>
              </div>

              <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800 h-64 overflow-y-auto space-y-3">
                {chatLog.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-12">
                    Test your custom agent by sending a message below.
                  </p>
                ) : (
                  chatLog.map((c, idx) => (
                    <div key={idx} className={`flex gap-2 text-xs ${c.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`p-3 rounded-xl max-w-md ${c.role === "user" ? "bg-fuchsia-600 text-white" : "bg-slate-900 text-slate-200 border border-slate-800"}`}>
                        {c.text}
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendToAgent()}
                  placeholder={`Send instructions to ${selectedAgent.name}...`}
                  className="flex-1 bg-slate-950 text-xs text-slate-100 placeholder-slate-500 rounded-xl px-3 py-2 border border-slate-800 focus:outline-none focus:border-fuchsia-500"
                />
                <button
                  onClick={handleSendToAgent}
                  className="px-4 py-2 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-semibold text-xs rounded-xl"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
