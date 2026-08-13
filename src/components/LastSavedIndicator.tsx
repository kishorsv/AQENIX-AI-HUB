import React, { useState, useEffect } from "react";
import { CheckCircle2, HardDrive, ShieldCheck, RefreshCw } from "lucide-react";
import { getOfflineMetadata, cacheWorkspaceDataLocally } from "../lib/offlineService";

export const LastSavedIndicator: React.FC = () => {
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [formattedTime, setFormattedTime] = useState<string>("Just now");

  const updateTimestamp = (isoString?: string | null) => {
    const timeStr = isoString || getOfflineMetadata().lastSyncedAt;
    if (!timeStr) {
      setLastSaved(null);
      setFormattedTime("Not cached yet");
      return;
    }
    setLastSaved(timeStr);

    try {
      const savedDate = new Date(timeStr);
      const now = new Date();
      const diffSec = Math.floor((now.getTime() - savedDate.getTime()) / 1000);

      if (diffSec < 10) {
        setFormattedTime("Just now");
      } else if (diffSec < 60) {
        setFormattedTime(`${diffSec}s ago`);
      } else if (diffSec < 3600) {
        const mins = Math.floor(diffSec / 60);
        setFormattedTime(`${mins}m ago`);
      } else {
        setFormattedTime(
          savedDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        );
      }
    } catch {
      setFormattedTime("Recently");
    }
  };

  useEffect(() => {
    // Initial load
    updateTimestamp();

    // Listen for custom workspace cached event
    const handleWorkspaceCached = (e: Event) => {
      setIsSaving(true);
      const customEv = e as CustomEvent<{ timestamp: string }>;
      const ts = customEv.detail?.timestamp;
      updateTimestamp(ts);

      setTimeout(() => {
        setIsSaving(false);
      }, 1000);
    };

    window.addEventListener("aqenix-workspace-cached", handleWorkspaceCached);

    // Interval to refresh relative time strings like "30s ago"
    const timer = setInterval(() => {
      updateTimestamp(lastSaved);
    }, 10000);

    return () => {
      window.removeEventListener("aqenix-workspace-cached", handleWorkspaceCached);
      clearInterval(timer);
    };
  }, [lastSaved]);

  return (
    <div
      className="fixed bottom-6 left-6 z-30 pointer-events-auto transition-all duration-300 font-mono text-[11px]"
      title="Status of workspace caching to Service Worker"
    >
      <div className="bg-slate-950/90 border border-slate-800 hover:border-emerald-500/50 text-slate-300 hover:text-white px-3 py-1.5 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.6)] backdrop-blur-md flex items-center gap-2 group transition-all">
        {isSaving ? (
          <RefreshCw className="w-3.5 h-3.5 text-cyan-400 animate-spin shrink-0" />
        ) : (
          <div className="relative flex items-center justify-center">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 group-hover:scale-110 transition-transform" />
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
          </div>
        )}

        <div className="flex items-center gap-1.5">
          <span className="text-slate-400 font-sans font-medium">Last saved:</span>
          <span className="text-emerald-300 font-bold">{formattedTime}</span>
        </div>

        <div className="hidden sm:flex items-center gap-1 border-l border-white/10 pl-2 text-[10px] text-slate-400">
          <HardDrive className="w-3 h-3 text-cyan-400 shrink-0" />
          <span>SW Cache</span>
        </div>
      </div>
    </div>
  );
};
