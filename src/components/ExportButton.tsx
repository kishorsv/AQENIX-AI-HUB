import React, { useState, useRef, useEffect } from "react";
import { Project } from "../types";
import {
  WorkspaceExportData,
  generateProjectJson,
  generateProjectMarkdown,
  triggerFileDownload,
} from "../lib/exportService";
import {
  Download,
  FileCode,
  FileText,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  FolderDown,
  Info
} from "lucide-react";

interface ExportButtonProps {
  activeProject?: Project;
  allWorkspaceData?: WorkspaceExportData;
  className?: string;
}

export const ExportButton: React.FC<ExportButtonProps> = ({
  activeProject,
  allWorkspaceData = {},
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const data: WorkspaceExportData = allWorkspaceData;

  // Default fallback project if none explicitly selected
  const targetProject: Project = activeProject || (data.projects && data.projects[0]) || {
    id: "proj_default",
    name: "AQENIX AI Master Workspace",
    description: "Global AI Hub Workspace containing chats, reports, docs, and assets.",
    color: "#ef4444",
    createdAt: new Date().toLocaleDateString(),
    assetCount: 12,
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const sanitizeFilename = (name: string) => {
    return name.toLowerCase().replace(/[^a-z0-9]/g, "_").replace(/_+/g, "_");
  };

  const handleExportJson = () => {
    const jsonStr = generateProjectJson(targetProject, allWorkspaceData);
    const filename = `${sanitizeFilename(targetProject.name)}_workspace.json`;
    triggerFileDownload(jsonStr, filename, "application/json");

    setDownloadNotice(`Exported ${filename}`);
    setTimeout(() => setDownloadNotice(null), 3500);
    setIsOpen(false);
  };

  const handleExportMarkdown = () => {
    const mdStr = generateProjectMarkdown(targetProject, allWorkspaceData);
    const filename = `${sanitizeFilename(targetProject.name)}_workspace.md`;
    triggerFileDownload(mdStr, filename, "text/markdown");

    setDownloadNotice(`Exported ${filename}`);
    setTimeout(() => setDownloadNotice(null), 3500);
    setIsOpen(false);
  };

  return (
    <div className={`relative inline-block ${className}`} ref={dropdownRef}>
      {/* Navbar Export Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white border border-white/10 hover:border-red-500/40 rounded-full px-3 py-1.5 text-xs font-mono font-medium transition-all shadow-sm hover:shadow-[0_0_15px_rgba(239,68,68,0.2)] focus:outline-none group"
        title="Export Project Workspace"
      >
        <FolderDown className="w-3.5 h-3.5 text-red-400 group-hover:scale-110 transition-transform" />
        <span className="hidden sm:inline font-semibold">Export</span>
        <ChevronDown
          className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-red-400" : ""
          }`}
        />
      </button>

      {/* Success Notification Banner */}
      {downloadNotice && (
        <div className="absolute right-0 top-11 z-50 bg-emerald-950/95 border border-emerald-500/50 text-emerald-300 font-mono text-[11px] px-3 py-1.5 rounded-xl shadow-xl flex items-center gap-2 whitespace-nowrap animate-in fade-in slide-in-from-top-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>{downloadNotice}</span>
        </div>
      )}

      {/* Export Dropdown Popover */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-slate-950/95 border border-red-500/40 rounded-3xl p-4 shadow-[0_10px_40px_rgba(0,0,0,0.8),0_0_25px_rgba(239,68,68,0.2)] backdrop-blur-2xl z-50 animate-in fade-in zoom-in-95 duration-150 space-y-3">
          {/* Header */}
          <div className="border-b border-white/10 pb-2.5 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-orbitron font-bold text-white uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-red-400" />
                <span>Export Workspace</span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5 truncate max-w-[240px]">
                Target: <span className="text-red-400 font-bold">{targetProject.name}</span>
              </p>
            </div>
            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-red-950/80 text-red-400 border border-red-500/30">
              v1.0
            </span>
          </div>

          {/* Format Selection Cards */}
          <div className="space-y-2">
            {/* JSON Export Option */}
            <button
              onClick={handleExportJson}
              className="w-full text-left p-3 rounded-2xl bg-slate-900/90 hover:bg-slate-800/90 border border-slate-800 hover:border-red-500/50 transition-all group flex items-start gap-3"
            >
              <div className="p-2 rounded-xl bg-cyan-950 border border-cyan-500/30 text-cyan-400 shrink-0 group-hover:scale-105 transition-transform">
                <FileCode className="w-4 h-4" />
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-slate-100 group-hover:text-cyan-300">
                    JSON Format (.json)
                  </span>
                  <Download className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Full structured payload containing raw conversations, metadata, reports, and slides.
                </p>
              </div>
            </button>

            {/* Markdown Export Option */}
            <button
              onClick={handleExportMarkdown}
              className="w-full text-left p-3 rounded-2xl bg-slate-900/90 hover:bg-slate-800/90 border border-slate-800 hover:border-red-500/50 transition-all group flex items-start gap-3"
            >
              <div className="p-2 rounded-xl bg-purple-950 border border-purple-500/30 text-purple-400 shrink-0 group-hover:scale-105 transition-transform">
                <FileText className="w-4 h-4" />
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-slate-100 group-hover:text-purple-300">
                    Markdown Format (.md)
                  </span>
                  <Download className="w-3.5 h-3.5 text-slate-500 group-hover:text-purple-400 transition-colors" />
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Human-readable document with executive summaries, chat logs, research findings & flashcards.
                </p>
              </div>
            </button>
          </div>

          {/* Footer note */}
          <div className="pt-1 text-[9px] text-slate-500 font-mono flex items-center gap-1">
            <Info className="w-3 h-3 text-slate-500 shrink-0" />
            <span>Files download directly to your local computer.</span>
          </div>
        </div>
      )}
    </div>
  );
};
