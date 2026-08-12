import React, { useState, useEffect } from "react";
import { UserProfile } from "../../types";
import { Settings, Shield, Zap, CreditCard, Server, CheckCircle2, AlertCircle, RefreshCw, Activity, Cpu } from "lucide-react";

interface SettingsViewProps {
  user: UserProfile;
}

interface ProviderStatus {
  provider: string;
  status: "Connected" | "Error" | "Not Configured";
  models: string[];
  apiConfigured: boolean;
  lastChecked: string;
  latencyMs: number;
}

interface HealthCheckData {
  systemStatus: "HEALTHY" | "DEGRADED" | "ERROR";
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

export const SettingsView: React.FC<SettingsViewProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<"general" | "providers" | "health">("providers");
  const [providers, setProviders] = useState<ProviderStatus[]>([]);
  const [health, setHealth] = useState<HealthCheckData | null>(null);
  const [loadingProviders, setLoadingProviders] = useState(false);
  const [loadingHealth, setLoadingHealth] = useState(false);
  const [testingProvider, setTestingProvider] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<{ provider: string; message: string; latencyMs: number; status: string } | null>(null);

  const fetchProviderStatus = async () => {
    setLoadingProviders(true);
    try {
      const res = await fetch("/api/providers/status");
      if (res.ok) {
        const data = await res.json();
        setProviders(data);
      }
    } catch (err) {
      console.error("Failed to fetch provider status", err);
    } finally {
      setLoadingProviders(false);
    }
  };

  const fetchSystemHealth = async () => {
    setLoadingHealth(true);
    try {
      const res = await fetch("/api/admin/health");
      if (res.ok) {
        const data = await res.json();
        setHealth(data);
      }
    } catch (err) {
      console.error("Failed to fetch system health", err);
    } finally {
      setLoadingHealth(false);
    }
  };

  useEffect(() => {
    fetchProviderStatus();
    fetchSystemHealth();
  }, []);

  const handleTestProvider = async (providerName: string) => {
    setTestingProvider(providerName);
    setTestResult(null);
    try {
      const res = await fetch("/api/providers/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: providerName }),
      });
      const data = await res.json();
      setTestResult({
        provider: providerName,
        message: data.message,
        latencyMs: data.latencyMs || 0,
        status: data.status,
      });
      // Refresh list
      fetchProviderStatus();
    } catch (err: any) {
      setTestResult({
        provider: providerName,
        message: err.message || "Failed to reach backend test endpoint",
        latencyMs: 0,
        status: "Error",
      });
    } finally {
      setTestingProvider(null);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      <div className="border-b border-slate-800 pb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Settings className="w-6 h-6 text-red-500" />
            <span>AQENIX Platform Settings & Gateway Health</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time provider status, model ping latencies, component health checks, and subscription usage
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-xl text-xs font-mono">
          <button
            onClick={() => setActiveTab("providers")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === "providers"
                ? "bg-red-600 text-white font-bold shadow-lg shadow-red-600/20"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            AI Providers
          </button>
          <button
            onClick={() => setActiveTab("health")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === "health"
                ? "bg-red-600 text-white font-bold shadow-lg shadow-red-600/20"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            System Health
          </button>
          <button
            onClick={() => setActiveTab("general")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === "general"
                ? "bg-red-600 text-white font-bold shadow-lg shadow-red-600/20"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Account & Plan
          </button>
        </div>
      </div>

      {/* AI PROVIDERS TAB (Requirement #36) */}
      {activeTab === "providers" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Server className="w-5 h-5 text-red-500" />
              <span>AI Provider Gateway & API Configuration</span>
            </h2>
            <button
              onClick={fetchProviderStatus}
              disabled={loadingProviders}
              className="flex items-center gap-1.5 text-xs text-slate-300 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl hover:border-slate-700 font-mono"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingProviders ? "animate-spin text-red-400" : ""}`} />
              <span>Refresh Status</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {providers.map((p) => (
              <div
                key={p.provider}
                className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-slate-700 transition-all"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-sm text-slate-100">{p.provider}</span>
                    <span
                      className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border flex items-center gap-1.5 ${
                        p.status === "Connected"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                          : p.status === "Error"
                          ? "bg-red-500/10 text-red-400 border-red-500/30"
                          : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          p.status === "Connected" ? "bg-emerald-400" : p.status === "Error" ? "bg-red-400" : "bg-amber-400"
                        }`}
                      />
                      {p.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-mono text-[11px] text-slate-500">Models:</span>
                    {p.models.map((m) => (
                      <span key={m} className="bg-slate-950 border border-slate-800 px-2 py-0.5 rounded text-[10px] font-mono text-slate-300">
                        {m}
                      </span>
                    ))}
                  </div>

                  <div className="text-[10px] text-slate-500 font-mono">
                    API Key Configured: {p.apiConfigured ? "Yes (Environment Secret)" : "No (Missing Key)"} | Latency:{" "}
                    {p.latencyMs > 0 ? `${p.latencyMs} ms` : "N/A"}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleTestProvider(p.provider)}
                    disabled={testingProvider === p.provider}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs font-mono font-semibold text-slate-200 transition-all hover:border-slate-700"
                  >
                    {testingProvider === p.provider ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin text-red-500" />
                        <span>Ping Test...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-3.5 h-3.5 text-red-500" />
                        <span>Test Connection</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Test Result Callout */}
          {testResult && (
            <div
              className={`p-4 rounded-2xl border text-xs font-mono space-y-1 animate-in fade-in duration-200 ${
                testResult.status === "Connected"
                  ? "bg-emerald-950/40 border-emerald-500/30 text-emerald-300"
                  : "bg-red-950/40 border-red-500/30 text-red-300"
              }`}
            >
              <div className="font-bold flex items-center justify-between">
                <span>[Test Outcome] {testResult.provider}</span>
                {testResult.latencyMs > 0 && <span>Latency: {testResult.latencyMs} ms</span>}
              </div>
              <p>{testResult.message}</p>
            </div>
          )}
        </div>
      )}

      {/* SYSTEM HEALTH TAB (Requirement #37) */}
      {activeTab === "health" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-400" />
              <span>Internal System Architecture Health Check</span>
            </h2>
            <button
              onClick={fetchSystemHealth}
              disabled={loadingHealth}
              className="flex items-center gap-1.5 text-xs text-slate-300 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl hover:border-slate-700 font-mono"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingHealth ? "animate-spin text-emerald-400" : ""}`} />
              <span>Check Components</span>
            </button>
          </div>

          {health && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">Database Engine</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {health.components.database.status}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">{health.components.database.provider}</div>
                <div className="text-[10px] text-slate-500 font-mono">Ping: {health.components.database.latencyMs} ms</div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">Cloud Storage Volume</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {health.components.storage.status}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">{health.components.storage.provider}</div>
                <div className="text-[10px] text-slate-500 font-mono">Capacity: {health.components.storage.freeSpaceMb} MB free</div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">RAG Vector Database</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {health.components.vectorDatabase.status}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">{health.components.vectorDatabase.provider}</div>
                <div className="text-[10px] text-slate-500 font-mono">Chunks Indexed: {health.components.vectorDatabase.chunksIndexed}</div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">Async Job Queue</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {health.components.jobQueue.status}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">{health.components.jobQueue.provider}</div>
                <div className="text-[10px] text-slate-500 font-mono">Active Queue: {health.components.jobQueue.queuedJobs} pending</div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">Search Grounding Engine</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {health.components.searchEngine.status}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">{health.components.searchEngine.provider}</div>
                <div className="text-[10px] text-slate-500 font-mono">Grounding: Active</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ACCOUNT & PLAN TAB */}
      {activeTab === "general" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-red-600/20 border border-red-500/40 flex items-center justify-center font-bold text-lg text-red-400 font-mono">
                {user.name.charAt(0)}
              </div>
              <div>
                <h2 className="font-bold text-base text-slate-100">{user.name}</h2>
                <p className="text-xs text-slate-400">{user.email}</p>
                <span className="inline-block mt-1 text-[10px] bg-red-500/20 text-red-300 border border-red-500/30 px-2 py-0.5 rounded font-mono font-bold">
                  {user.role} • {user.tier} PLAN
                </span>
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">AI Credit Balance:</span>
                <span className="font-bold text-red-400">
                  {user.credits} / {user.maxCredits}
                </span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-red-600 to-amber-500 h-full"
                  style={{ width: `${(user.credits / user.maxCredits) * 100}%` }}
                />
              </div>
            </div>

            <button className="w-full py-2.5 bg-gradient-to-r from-red-600 to-red-700 hover:opacity-95 text-white font-semibold text-xs rounded-xl shadow-lg shadow-red-600/20">
              Upgrade to Unlimited Enterprise Tier
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
