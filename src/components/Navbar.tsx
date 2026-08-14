import React from "react";
import { UserProfile, NavSection, Project } from "../types";
import { CollaboratorsBadge } from "./collaboration/CollaboratorsBadge";
import { ExportButton } from "./ExportButton";
import { OfflineStatusBanner } from "./OfflineStatusBanner";
import { WorkspaceExportData } from "../lib/exportService";
import {
  Search,
  Bell,
  Zap,
  Command,
  X,
  FolderKanban
} from "lucide-react";

interface NavbarProps {
  activeSection: NavSection;
  user: UserProfile;
  activeProject?: Project;
  allWorkspaceData?: WorkspaceExportData;
  onOpenCommandPalette: () => void;
  onSelectSection: (section: NavSection) => void;
  onClearProject?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  user,
  activeProject,
  allWorkspaceData,
  onOpenCommandPalette,
  onSelectSection,
  onClearProject,
}) => {
  const mainNavItems: { id: NavSection; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "chat", label: "AI Chat" },
    { id: "image", label: "AI Tools" },
    { id: "projects", label: "Projects" },
    { id: "agents", label: "Agents" },
  ];

  return (
    <header className="sticky top-0 h-16 bg-black/60 backdrop-blur-xl border-b border-white/10 px-6 sm:px-8 flex items-center justify-between z-50 shrink-0">
      {/* Left: AQENIX AI HUB Animated Logo */}
      <div 
        onClick={() => onSelectSection("home")}
        className="flex items-center gap-3 cursor-pointer group"
      >
        <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 via-red-500 to-black p-0.5 border border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.3)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
          <div className="w-full h-full bg-black rounded-[6px] flex items-center justify-center relative overflow-hidden">
            <span className="font-orbitron font-black text-xs text-white group-hover:text-red-400 transition-colors">
              AQ
            </span>
            {/* Red Light Sweep Line */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </div>
        </div>

        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="font-orbitron font-extrabold text-sm tracking-wider text-white group-hover:text-red-400 transition-colors">
              AQENIX
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.2 bg-red-950/80 text-red-400 border border-red-500/40 rounded tracking-widest font-semibold">
              HUB
            </span>
          </div>
          <span className="text-[9px] font-mono text-slate-400 tracking-tight hidden sm:block">
            One Platform. Every AI Tool.
          </span>
        </div>
      </div>

      {/* Center Nav Links */}
      <nav className="hidden md:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-3 py-1 backdrop-blur-md">
        {mainNavItems.map((item) => {
          const isActive = activeSection === item.id || (item.id === "image" && ["image", "pdf", "presentation", "writer", "coding", "research", "study", "voice", "video", "document-analyzer", "workflow"].includes(activeSection));
          return (
            <button
              key={item.id}
              onClick={() => onSelectSection(item.id)}
              className={`px-3.5 py-1 text-xs font-medium rounded-full transition-all relative ${
                isActive
                  ? "text-white font-bold bg-red-600/20 border border-red-500/40 text-red-400 shadow-[0_0_12px_rgba(239,68,68,0.25)]"
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              {item.label}
              {isActive && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_8px_#ef4444]" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Right Tools: Active Workspace Badge, Search, Notifications & Profile */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Active Project Workspace Pill with Collaborators Badge */}
        {activeProject && (
          <div className="hidden xl:flex items-center gap-2 bg-slate-900/90 border border-red-500/40 rounded-full pl-3 pr-1 py-1 font-mono text-xs shadow-[0_0_15px_rgba(239,68,68,0.15)]">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: activeProject.color }}
            />
            <span className="font-bold text-slate-100 max-w-[140px] truncate">
              {activeProject.name}
            </span>

            <CollaboratorsBadge
              collaborators={activeProject.collaborators || []}
              size="sm"
            />

            {onClearProject && (
              <button
                onClick={onClearProject}
                className="p-1 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors"
                title="Exit Project Workspace"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Search Command Trigger */}
        <button
          onClick={onOpenCommandPalette}
          className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 hover:border-red-500/30 rounded-full px-3 sm:px-4 py-1.5 text-xs transition-all group"
        >
          <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-red-400 transition-colors" />
          <span className="text-slate-400 text-xs hidden lg:inline">Search AI tools...</span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 bg-black/60 text-[10px] text-slate-400 px-1.5 py-0.5 rounded border border-white/10 font-mono">
            <Command className="w-2.5 h-2.5" /> K
          </kbd>
        </button>

        {/* Service Worker Offline Status Indicator */}
        <OfflineStatusBanner
          workspaceData={allWorkspaceData || {}}
        />

        {/* AI System Status & Provider Gateway Button */}
        <button
          onClick={() => window.dispatchEvent(new CustomEvent("aqenix-open-provider-modal"))}
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-[11px] font-mono text-emerald-300 transition-all hover:scale-105"
          title="Open AI Provider Gateway & System Health"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-semibold">AI Gateway: Ready</span>
        </button>

        {/* Workspace Export Button */}
        <ExportButton
          activeProject={activeProject}
          allWorkspaceData={allWorkspaceData}
        />

        {/* Notifications */}
        <button
          onClick={() => onSelectSection("history")}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 hover:border-red-500/40 transition-colors relative"
          title="Notifications & Activity Log"
        >
          <Bell className="w-4 h-4 text-slate-300" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full shadow-[0_0_6px_#ef4444]" />
        </button>

        {/* Profile Pill */}
        <div 
          onClick={() => onSelectSection("settings")}
          className="flex items-center gap-2.5 pl-2 border-l border-white/10 cursor-pointer group"
        >
          <img
            src={user.avatar}
            alt={user.name}
            className="w-8 h-8 rounded-full border border-red-500/40 group-hover:border-red-500 object-cover transition-colors"
          />
          <div className="hidden lg:block text-left">
            <div className="text-xs font-semibold text-white group-hover:text-red-400 transition-colors leading-tight">
              {user.name}
            </div>
            <div className="text-[10px] text-red-400 font-mono leading-tight flex items-center gap-1">
              <Zap className="w-2.5 h-2.5 fill-red-400" />
              {user.creditsRemaining.toLocaleString()} Cr
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

