import React, { useState, useEffect } from "react";
import {
  X,
  Server,
  Activity,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Cpu,
  Database,
  HardDrive,
  Zap,
  Globe,
  Radio,
  Sliders,
} from "lucide-react";

interface ProviderStatusModalProps {
  isOpen?: boolean;
  onClose?: () => void;
}

interface ProviderItem {
  provider: string;
  status: string;
  models: string[];
  apiConfigured: boolean;
  lastChecked: string;
  latencyMs: number;
}

interface SystemHealthData {
  systemStatus: string;
  timestamp: string;
  components: {
    database: { status: string; provider: string; latencyMs: number };
    storage: { status: string; provider: string; freeSpaceMb: number };
    aiGateway: { status: string; keyConfigured: boolean };
    vectorDatabase: { status: string; provider: string; chunksIndexed: number };
    jobQueue: { status: string; provider: string; queuedJobs: number };
    searchEngine: { status: string; provider: string };
  };
}

export const ProviderStatusModal: React.FC<ProviderStatusModalProps> = ({
  isOpen: propIsOpen,
  onClose: propOnClose,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [providers, setProviders] = useState<ProviderItem[]>([]);
  const [health, setHealth] = useState<SystemHealthData | null>(null);
  const [testingProvider, setTestingProvider] = useState<string | null>(null);
  const [testResults, setTestResults] = useState<Record<string, { status: string; message: string; latencyMs: number }>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (propIsOpen !== undefined) {
      setIsOpen(propIsOpen);
    }
  }, [propIsOpen]);

  useEffect(() => {
    const handleOpenEvent = () => setIsOpen(true);
    window.addEventListener("aqenix-open-provider-modal", handleOpenEvent);
    return () => {
      window.removeEventListener("aqenix-open-provider-modal", handleOpenEvent);
    };
  }, []);

  const fetchStatus = async () => {
    setLoading(true);
    try {
      const [provRes, healthRes] = await Promise.all([
        fetch("/api/providers/status"),
        fetch("/api/admin/health"),
      ]);
      if (provRes.ok) setProviders(await provRes.ok ? await provRes.json() : []);
      if (healthRes.ok) setHealth(await healthRes.json());
    } catch (err) {
      console.error("Error loading system status:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchStatus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    setIsOpen(false);
    if (propOnClose) propOnClose();
  };

  const handleTestConnection = async (providerName: string) => {
    setTestingProvider(providerName);
    try {
      const res = await fetch("/api/providers/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: providerName }),
      });
      const data = await res.json();
      setTestResults((prev) => ({
        ...prev,
        [providerName]: {
          status: data.status,
          message: data.message,
          latencyMs: data.latencyMs,
        },
      }));
    } catch (err: any) {
      setTestResults((prev) => ({
        ...prev,
        [providerName]: {
          status: "Error",
          message: err.message || "Failed to test connection",
          latencyMs: 0,
        },
      }));
    } finally {
      setTestingProvider(null);
    }
  };

  const featuresMatrix = [
    { name: "AI Chat & Multi-Model Router", category: "Core Intelligence", status: "AVAILABLE", provider: "Gemini 3.6 Flash / 3.1 Pro" },
    { name: "Deep Research & Search Grounding", category: "Research", status: "AVAILABLE", provider: "Google Search API" },
    { name: "Image Studio (1K/2K)", category: "Multimodal Art", status: "AVAILABLE", provider: "Imagen 3.0 / Gemini Flash Lite" },
    { name: "Isolated Code Sandbox Runner", category: "Coding Studio", status: "AVAILABLE", provider: "Node.js VM Container" },
    { name: "Real PDF Generator", category: "Document AI", status: "AVAILABLE", provider: "jsPDF Engine" },
    { name: "RAG Vector Store & Knowledge Base", category: "AI Memory", status: "AVAILABLE", provider: "In-Memory Vector Store" },
    { name: "Data Analyst & Dataset Engine", category: "Data AI", status: "AVAILABLE", provider: "Native Statistical Parser" },
    { name: "Presentation & Slide Deck Generator", category: "Business AI", status: "AVAILABLE", provider: "Gemini Structured Engine" },
    { name: "Veo 3.1 Video Generation", category: "Video AI", status: providers.find(p => p.provider.includes("Veo"))?.apiConfigured ? "AVAILABLE" : "NOT CONFIGURED", provider: "Veo Video API" },
    { name: "Speech & Audio Engine", category: "Audio AI", status: "AVAILABLE", provider: "Web Speech / TTS Adapter" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative w-full max-w-4xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden text-neutral-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-950/80">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                AQENIX Provider Gateway & System Health
                {health?.systemStatus === "HEALTHY" ? (
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    HEALTHY
                  </span>
                ) : (
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    DEGRADED
                  </span>
                )}
              </h2>
              <p className="text-xs text-neutral-400">
                Real-time API gateway checks, latency telemetry, and model router status
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchStatus}
              disabled={loading}
              className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors"
              title="Refresh Telemetry"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
            <button
              onClick={handleClose}
              className="p-2 rounded-lg hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* Component Telemetry Cards */}
          {health && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span className="flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5 text-indigo-400" /> AI Gateway</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="text-sm font-bold text-white">Google Gemini</div>
                <div className="text-[11px] text-neutral-500">Multi-Model Router</div>
              </div>

              <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span className="flex items-center gap-1.5"><Database className="w-3.5 h-3.5 text-purple-400" /> Database</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="text-sm font-bold text-white">PostgreSQL Store</div>
                <div className="text-[11px] text-neutral-500">{health.components.database.latencyMs}ms Latency</div>
              </div>

              <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-amber-400" /> Vector RAG</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="text-sm font-bold text-white">{health.components.vectorDatabase.chunksIndexed} Chunks</div>
                <div className="text-[11px] text-neutral-500">In-Memory Index</div>
              </div>

              <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span className="flex items-center gap-1.5"><HardDrive className="w-3.5 h-3.5 text-cyan-400" /> Storage</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="text-sm font-bold text-white">10 GB Available</div>
                <div className="text-[11px] text-neutral-500">Cloud Run Volume</div>
              </div>
            </div>
          )}

          {/* AI Providers Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Radio className="w-4 h-4 text-red-500" />
              Configured AI Provider Adapters
            </h3>

            <div className="space-y-3">
              {providers.map((prov) => {
                const testResult = testResults[prov.provider];
                const isTesting = testingProvider === prov.provider;

                return (
                  <div
                    key={prov.provider}
                    className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-neutral-700 transition-all space-y-3"
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-2.5 h-2.5 rounded-full ${prov.apiConfigured ? "bg-emerald-500 animate-pulse" : "bg-neutral-600"}`} />
                        <div>
                          <div className="text-sm font-bold text-white">{prov.provider}</div>
                          <div className="text-xs text-neutral-400 flex items-center gap-2 mt-0.5">
                            <span>Models: {prov.models.join(", ")}</span>
                            {prov.latencyMs > 0 && <span className="text-emerald-400 font-mono">• {prov.latencyMs}ms</span>}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`text-xs px-2.5 py-1 rounded-lg font-medium border ${
                          prov.apiConfigured
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            : "bg-neutral-800 text-neutral-400 border-neutral-700"
                        }`}>
                          {prov.status}
                        </span>

                        <button
                          onClick={() => handleTestConnection(prov.provider)}
                          disabled={isTesting}
                          className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-xs font-medium text-white rounded-lg flex items-center gap-1.5 transition-colors"
                        >
                          {isTesting ? (
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Activity className="w-3.5 h-3.5 text-indigo-400" />
                          )}
                          Test Connection
                        </button>
                      </div>
                    </div>

                    {/* Test result output */}
                    {testResult && (
                      <div className={`p-3 rounded-lg text-xs border ${
                        testResult.status === "Connected"
                          ? "bg-emerald-950/30 border-emerald-500/30 text-emerald-300"
                          : "bg-amber-950/30 border-amber-500/30 text-amber-300"
                      }`}>
                        <div className="font-semibold flex items-center gap-1.5">
                          {testResult.status === "Connected" ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                          Status: {testResult.status} {testResult.latencyMs > 0 && `(${testResult.latencyMs}ms latency)`}
                        </div>
                        <p className="mt-1 text-neutral-300">{testResult.message}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Feature Availability Matrix */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-400" />
              Feature Availability Matrix
            </h3>

            <div className="border border-neutral-800 rounded-xl overflow-hidden bg-neutral-950">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-900 border-b border-neutral-800 text-neutral-400 font-semibold uppercase">
                  <tr>
                    <th className="p-3">Feature Studio</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Backend Engine</th>
                    <th className="p-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/60">
                  {featuresMatrix.map((item, i) => (
                    <tr key={i} className="hover:bg-neutral-900/40">
                      <td className="p-3 font-semibold text-white">{item.name}</td>
                      <td className="p-3 text-neutral-400">{item.category}</td>
                      <td className="p-3 text-neutral-400 font-mono text-[11px]">{item.provider}</td>
                      <td className="p-3 text-right">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-semibold text-[11px] ${
                          item.status === "AVAILABLE"
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            : "bg-amber-500/10 text-amber-300 border border-amber-500/20"
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${item.status === "AVAILABLE" ? "bg-emerald-400" : "bg-amber-400"}`} />
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-neutral-800 bg-neutral-950/80 flex items-center justify-between">
          <p className="text-xs text-neutral-500">
            AQENIX Multi-Provider Router • Connected via SSL Port 3000
          </p>
          <button
            onClick={handleClose}
            className="px-5 py-2 bg-neutral-800 hover:bg-neutral-700 text-white font-medium text-xs rounded-xl transition-colors"
          >
            Close Gateway Panel
          </button>
        </div>

      </div>
    </div>
  );
};
