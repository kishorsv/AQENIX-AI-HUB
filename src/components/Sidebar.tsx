import React, { useState } from "react";
import {
  NavSection,
  UserProfile,
  Project
} from "../types";
import {
  LayoutDashboard,
  MessageSquare,
  Image as ImageIcon,
  FileText,
  Presentation,
  PenTool,
  Code2,
  Search,
  GraduationCap,
  Mic,
  Video,
  FileCheck,
  Bot,
  GitFork,
  FolderKanban,
  History,
  Star,
  Settings,
  ShieldCheck,
  Zap,
  ChevronRight,
  Plus,
  PanelLeftClose,
  PanelLeftOpen,
  LayoutGrid,
  Swords,
  SlidersHorizontal,
  Globe,
  Terminal,
  BarChart3,
  Briefcase
} from "lucide-react";

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  user: UserProfile;
  projects: Project[];
  activeProjectId?: string;
  onSelectProject: (id?: string) => void;
  onNewProjectClick: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  user,
  projects,
  activeProjectId,
  onSelectProject,
  onNewProjectClick,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navGroups: {
    title: string;
    items: { id: NavSection; label: string; icon: React.FC<{ className?: string }> }[];
  }[] = [
    {
      title: "Core Engines",
      items: [
        { id: "home", label: "Home", icon: LayoutDashboard },
        { id: "chat", label: "AI Chat", icon: MessageSquare },
        { id: "canvas", label: "AI Canvas", icon: LayoutGrid },
        { id: "workflow", label: "Automation", icon: GitFork },
        { id: "arena", label: "Model Arena", icon: Swords },
        { id: "composer", label: "Tool Composer", icon: SlidersHorizontal },
      ]
    },
    {
      title: "Content & Media",
      items: [
        { id: "image", label: "Image Studio", icon: ImageIcon },
        { id: "video", label: "Video Studio", icon: Video },
        { id: "voice", label: "Voice Studio", icon: Mic },
        { id: "writer", label: "AI Writer", icon: PenTool },
        { id: "presentation", label: "Presentations", icon: Presentation },
        { id: "pdf", label: "PDF Studio", icon: FileText },
      ]
    },
    {
      title: "Tech & Intelligence",
      items: [
        { id: "coding", label: "Coding Studio", icon: Code2 },
        { id: "research", label: "Deep Research", icon: Search },
        { id: "education", label: "AI Education", icon: GraduationCap },
        { id: "business", label: "AI Business", icon: Briefcase },
        { id: "browser", label: "Browser Tools", icon: Globe },
        { id: "document-analyzer", label: "Doc Analyzer", icon: FileCheck },
      ]
    },
    {
      title: "Developer & Platform",
      items: [
        { id: "agents", label: "AI Agents", icon: Bot },
        { id: "developer", label: "Developer Platform", icon: Terminal },
        { id: "analytics", label: "Usage & Memory", icon: BarChart3 },
      ]
    },
    {
      title: "Workspace",
      items: [
        { id: "projects", label: "Projects", icon: FolderKanban },
        { id: "history", label: "Activity Logs", icon: History },
        { id: "favorites", label: "Favorites", icon: Star },
        { id: "settings", label: "Settings", icon: Settings },
      ]
    }
  ];

  if (user.role === "admin") {
    navGroups[4].items.push({ id: "admin", label: "Admin Dashboard", icon: ShieldCheck });
  }

  const creditPct = Math.round((user.creditsRemaining / user.creditsMax) * 100);

  return (
    <aside 
      className={`${
        isCollapsed ? "w-[72px]" : "w-[250px]"
      } bg-black/80 backdrop-blur-2xl border-r border-white/10 flex flex-col h-screen select-none shrink-0 z-30 transition-all duration-300 relative`}
    >
      {/* Platform Branding & Collapse Button */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        {!isCollapsed && (
          <div 
            onClick={() => onSelectSection("home")}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 via-red-500 to-black p-0.5 border border-red-500/60 shadow-[0_0_12px_rgba(239,68,68,0.3)] flex items-center justify-center">
              <Zap className="w-4 h-4 text-white fill-red-400" />
            </div>
            <div>
              <h1 className="font-orbitron font-extrabold text-base tracking-wider text-white flex items-center gap-1">
                AQENIX <span className="text-[9px] px-1 py-0.2 bg-red-950 text-red-400 border border-red-500/40 rounded font-mono">HUB</span>
              </h1>
            </div>
          </div>
        )}

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors mx-auto"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {isCollapsed ? <PanelLeftOpen className="w-4 h-4 text-red-400" /> : <PanelLeftClose className="w-4 h-4" />}
        </button>
      </div>

      {/* Active Workspace Selector */}
      {!isCollapsed && (
        <div className="p-3 border-b border-white/10 bg-white/[0.02]">
          <div className="text-[10px] font-mono tracking-wider text-slate-400 uppercase px-1 mb-1 flex items-center justify-between">
            <span className="flex items-center gap-1">
              <Star className="w-2.5 h-2.5 text-red-500 fill-red-500" /> Workspace
            </span>
            <button
              onClick={onNewProjectClick}
              className="text-slate-400 hover:text-red-400 transition-colors"
              title="Create Project"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          <select
            value={activeProjectId || ""}
            onChange={(e) => onSelectProject(e.target.value || undefined)}
            className="w-full bg-black/90 text-xs text-slate-200 border border-white/10 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-red-500 transition-colors"
          >
            <option value="">All Workspace Assets</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                📁 {p.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Navigation Links Scrollable Area */}
      <div className="flex-1 overflow-y-auto px-2 py-3 space-y-4 custom-scrollbar">
        {navGroups.map((group, gIdx) => (
          <div key={gIdx}>
            {!isCollapsed && (
              <div className="text-[10px] font-mono tracking-wider text-slate-500 uppercase px-2 mb-1.5 flex items-center gap-1 font-semibold">
                <span>✦ {group.title}</span>
              </div>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectSection(item.id)}
                    title={isCollapsed ? item.label : undefined}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? "bg-red-600/20 text-white border border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                        : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-red-400" : "text-slate-400"}`} />
                    {!isCollapsed && <span className="truncate flex-1 text-left">{item.label}</span>}
                    {!isCollapsed && isActive && <ChevronRight className="w-3.5 h-3.5 text-red-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Credit Balance & User Footer */}
      {!isCollapsed ? (
        <div className="p-3 border-t border-white/10 bg-black/90">
          <div className="flex items-center gap-2.5 mb-2.5">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-7 h-7 rounded-full border border-red-500/40 object-cover"
            />
            <div className="truncate">
              <p className="text-xs font-semibold text-white truncate">{user.name}</p>
              <p className="text-[10px] text-red-400 font-mono">
                {user.subscription} Plan • {user.creditsRemaining.toLocaleString()} Cr
              </p>
            </div>
          </div>
          
          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mb-2">
            <div
              className="h-full bg-red-500 shadow-[0_0_8px_#ef4444] transition-all duration-500"
              style={{ width: `${creditPct}%` }}
            />
          </div>

          <button
            onClick={() => onSelectSection("settings")}
            className="w-full py-1.5 text-[10px] font-mono uppercase tracking-wider font-bold text-white bg-red-600/20 hover:bg-red-600/40 border border-red-500/40 rounded-lg transition-colors flex items-center justify-center gap-1"
          >
            Upgrade Plan
          </button>
        </div>
      ) : (
        <div className="p-2 border-t border-white/10 text-center">
          <button
            onClick={() => onSelectSection("settings")}
            className="w-8 h-8 rounded-full bg-red-600/20 border border-red-500/40 text-red-400 flex items-center justify-center mx-auto"
            title="Upgrade Plan"
          >
            <Zap className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </aside>
  );
};

