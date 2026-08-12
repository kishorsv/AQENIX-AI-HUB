import React from "react";
import { UserProfile } from "../../types";
import { ShieldCheck, Users, Activity, CreditCard, ToggleLeft, Server, TrendingUp, AlertCircle } from "lucide-react";

interface AdminDashboardViewProps {
  currentUser: UserProfile;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({ currentUser }) => {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-rose-400" />
            <span>AQENIX Executive Admin Console</span>
          </h1>
          <p className="text-xs text-slate-400">
            Platform governance, user subscriptions, AI model telemetry, and security flags
          </p>
        </div>
        <span className="text-xs font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 px-3 py-1 rounded-full">
          ADMIN ACCESS GRANTED
        </span>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Platform Users", val: "12,480", change: "+18% this month", icon: Users },
          { label: "Active Subscriptions", val: "8,920 Pro / Ent", change: "$142.8k ARR", icon: CreditCard },
          { label: "AI Requests Today", val: "148,200", change: "Latency: 310ms avg", icon: Activity },
          { label: "Gateway Uptime", val: "99.99%", change: "0 Provider Crashes", icon: Server },
        ].map((s, idx) => {
          const Icon = s.icon;
          return (
            <div key={idx} className="p-5 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-2">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-medium">{s.label}</span>
                <Icon className="w-4 h-4 text-rose-400" />
              </div>
              <div className="text-xl font-extrabold text-slate-100 font-mono">{s.val}</div>
              <div className="text-[10px] text-emerald-400 font-mono">{s.change}</div>
            </div>
          );
        })}
      </div>

      {/* Admin Feature Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h2 className="text-sm font-bold text-slate-100">Provider Feature Flags</h2>
          <div className="space-y-2">
            {[
              { name: "Veo 3.1 Video Studio", status: true },
              { name: "Gemini 3.6 Flash Grounded Search", status: true },
              { name: "Universal Intent Classifier", status: true },
              { name: "Multi-User Real-time Sync", status: true },
            ].map((f, idx) => (
              <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-200 font-medium">{f.name}</span>
                <button className="px-3 py-1 bg-emerald-500/20 text-emerald-300 font-mono font-bold text-[10px] rounded-lg border border-emerald-500/30">
                  ENABLED
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h2 className="text-sm font-bold text-slate-100">Audit Logs & Security Alerts</h2>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono text-[11px] text-slate-400 space-y-2">
            <p className="text-emerald-400">[10:14:02] API Gateway health check passed for all 13 AI Studios.</p>
            <p className="text-slate-300">[09:42:11] User user_demo executed Universal Prompt: "Space mission research".</p>
            <p className="text-slate-300">[08:20:00] Daily credit refilled for 12,480 active accounts.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
