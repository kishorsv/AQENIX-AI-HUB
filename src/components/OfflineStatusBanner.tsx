import React, { useState, useEffect } from "react";
import {
  WifiOff,
  Wifi,
  Database,
  RefreshCw,
  X,
  CheckCircle2,
  HardDrive,
  Info,
  ShieldCheck
} from "lucide-react";
import {
  registerServiceWorker,
  cacheWorkspaceDataLocally,
  getOfflineMetadata
} from "../lib/offlineService";
import { WorkspaceExportData } from "../lib/exportService";

interface OfflineStatusBannerProps {
  workspaceData: WorkspaceExportData;
}

export const OfflineStatusBanner: React.FC<OfflineStatusBannerProps> = ({
  workspaceData,
}) => {
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== "undefined" ? navigator.onLine : true
  );
  const [showDetailsModal, setShowDetailsModal] = useState<boolean>(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [metadata, setMetadata] = useState(getOfflineMetadata());

  useEffect(() => {
    // Register Service Worker on mount
    registerServiceWorker();

    // Cache initial workspace data when online
    if (typeof navigator !== "undefined" && navigator.onLine) {
      cacheWorkspaceDataLocally(workspaceData);
      setMetadata(getOfflineMetadata());
    }

    const handleOnline = () => {
      setIsOnline(true);
      cacheWorkspaceDataLocally(workspaceData);
      setMetadata(getOfflineMetadata());
      setSyncNotice("Connection restored! Workspace re-synced.");
      setTimeout(() => setSyncNotice(null), 4000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setMetadata(getOfflineMetadata());
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Update offline cache when workspace data props change while online
  useEffect(() => {
    if (isOnline) {
      cacheWorkspaceDataLocally(workspaceData);
      setMetadata(getOfflineMetadata());
    }
  }, [workspaceData, isOnline]);

  const handleManualCacheRefresh = () => {
    cacheWorkspaceDataLocally(workspaceData);
    setMetadata(getOfflineMetadata());
    setSyncNotice("Offline cache refreshed successfully!");
    setTimeout(() => setSyncNotice(null), 3000);
  };

  const formatDate = (isoStr: string | null) => {
    if (!isoStr) return "Never cached";
    try {
      const d = new Date(isoStr);
      return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }) + ", " + d.toLocaleDateString();
    } catch {
      return isoStr;
    }
  };

  return (
    <>
      {/* Sync Toast Notice */}
      {syncNotice && (
        <div className="fixed top-16 right-6 z-50 bg-emerald-950/95 border border-emerald-500/60 text-emerald-300 font-mono text-xs px-4 py-2 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex items-center gap-2 backdrop-blur-xl animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{syncNotice}</span>
        </div>
      )}

      {/* Persistent Offline Banner Bar when Network Drops */}
      {!isOnline && (
        <div className="bg-amber-950/90 border-b border-amber-500/50 text-amber-200 px-4 py-2 text-xs font-mono flex items-center justify-between shadow-lg backdrop-blur-md sticky top-0 z-40 animate-in slide-in-from-top-2">
          <div className="flex items-center gap-2.5">
            <div className="p-1 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-400 animate-pulse">
              <WifiOff className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-amber-300 font-orbitron">OFFLINE MODE ACTIVE:</span>{" "}
              <span>Internet connection lost. You are viewing cached workspace data.</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-amber-900/60 border border-amber-500/30 px-2 py-0.5 rounded text-amber-300 hidden sm:inline">
              Cached: {metadata.projectCount} Projects ({metadata.totalAssets} Assets)
            </span>
            <button
              onClick={() => setShowDetailsModal(true)}
              className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 rounded-xl text-xs text-amber-200 hover:text-white transition-all font-bold flex items-center gap-1.5"
            >
              <HardDrive className="w-3.5 h-3.5 text-amber-400" />
              <span>Cache Info</span>
            </button>
          </div>
        </div>
      )}

      {/* Online Status / Cache Trigger in Navbar or App Header (as a compact indicator) */}
      <div className="inline-flex items-center">
        {!isOnline ? (
          <button
            onClick={() => setShowDetailsModal(true)}
            className="flex items-center gap-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2.5 py-1 rounded-full text-xs font-mono hover:bg-amber-500/30 transition-all shadow-[0_0_12px_rgba(245,158,11,0.2)]"
            title="Offline Mode - Viewing Cached Workspace"
          >
            <WifiOff className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span className="font-bold text-[11px]">Offline (Cached)</span>
          </button>
        ) : (
          <button
            onClick={() => setShowDetailsModal(true)}
            className="flex items-center gap-1.5 bg-slate-900/60 hover:bg-slate-800 text-slate-400 hover:text-emerald-300 border border-white/10 hover:border-emerald-500/40 px-2.5 py-1 rounded-full text-xs font-mono transition-all group"
            title="Service Worker & Offline Cache Status"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping group-hover:scale-125 transition-transform" />
            <span className="text-[11px]">Online</span>
            <Database className="w-3 h-3 text-slate-500 group-hover:text-emerald-400 ml-0.5" />
          </button>
        )}
      </div>

      {/* Offline & Service Worker Cache Details Modal */}
      {showDetailsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-slate-950 border border-red-500/40 rounded-3xl p-6 max-w-md w-full shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(239,68,68,0.25)] relative space-y-4 font-sans">
            <button
              onClick={() => setShowDetailsModal(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3">
              <div
                className={`p-3 rounded-2xl border ${
                  isOnline
                    ? "bg-emerald-950/80 border-emerald-500/40 text-emerald-400"
                    : "bg-amber-950/80 border-amber-500/40 text-amber-400"
                }`}
              >
                {isOnline ? <Wifi className="w-6 h-6" /> : <WifiOff className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="font-orbitron font-bold text-base text-white flex items-center gap-2">
                  <span>Offline Cache Engine</span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                      isOnline
                        ? "bg-emerald-950 border-emerald-500/40 text-emerald-400"
                        : "bg-amber-950 border-amber-500/40 text-amber-400"
                    }`}
                  >
                    {isOnline ? "Online" : "Offline"}
                  </span>
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Service Worker static shell & workspace persistence
                </p>
              </div>
            </div>

            {/* Network & Service Worker State Box */}
            <div className="bg-slate-900/90 border border-white/10 rounded-2xl p-4 space-y-2.5 font-mono text-xs text-slate-300">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Service Worker Status
                </span>
                <span className="text-emerald-400 font-bold">Active & Registered</span>
              </div>

              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <HardDrive className="w-3.5 h-3.5 text-purple-400" /> Last Cache Sync
                </span>
                <span className="text-slate-200">{formatDate(metadata.lastSyncedAt)}</span>
              </div>

              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-red-400" /> Cached Projects
                </span>
                <span className="text-red-400 font-bold">{metadata.projectCount} Projects</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-amber-400" /> Total Cached Assets
                </span>
                <span className="text-amber-300 font-bold">{metadata.totalAssets} Assets</span>
              </div>
            </div>

            {/* Offline Explanation */}
            <p className="text-xs text-slate-400 leading-relaxed font-sans bg-black/40 p-3 rounded-xl border border-white/5">
              AQENIX AI HUB uses background Service Worker caching and local data sync to ensure you can view your research reports, PDF summaries, slide decks, chats, and project workspaces even when offline.
            </p>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <button
                onClick={handleManualCacheRefresh}
                disabled={!isOnline}
                className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 border border-white/10 rounded-xl text-xs font-mono font-bold text-slate-200 hover:text-white transition-all flex items-center gap-2"
              >
                <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                <span>Force Refresh Cache</span>
              </button>

              <button
                onClick={() => setShowDetailsModal(false)}
                className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-mono font-bold shadow-[0_0_15px_rgba(239,68,68,0.4)] transition-all"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
