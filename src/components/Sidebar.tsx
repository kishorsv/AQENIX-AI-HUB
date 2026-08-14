import React, { useState, useEffect } from "react";
import {
  NavSection,
  UserProfile,
  Project,
  RecentFileItem,
  SearchHistoryItem
} from "../types";
import {
  getRecentFiles,
  recordRecentAccess,
  removeRecentFile,
  formatRelativeTime
} from "../lib/recentFilesService";
import {
  getSearchHistory,
  removeSearchHistoryItem,
  clearSearchHistory
} from "../lib/searchHistoryService";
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
  Briefcase,
  Clock,
  X,
  Sparkles
} from "lucide-react";

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  user: UserProfile;
  projects: Project[];
  activeProjectId?: string;
  onSelectProject: (id?: string) => void;
  onNewProjectClick: () => void;
  onSelectRecentFile?: (file: RecentFileItem) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  user,
  projects,
  activeProjectId,
  onSelectProject,
  onNewProjectClick,
  onSelectRecentFile,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [recentFiles, setRecentFiles] = useState<RecentFileItem[]>([]);
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([]);
  const [showAllHistory, setShowAllHistory] = useState(false);

  useEffect(() => {
    // Load initial recent files and search history
    setRecentFiles(getRecentFiles());
    setSearchHistory(getSearchHistory());

    // Listen for recent files updates
    const handleUpdate = () => {
      setRecentFiles(getRecentFiles());
    };

    // Listen for search history updates
    const handleSearchUpdate = () => {
      setSearchHistory(getSearchHistory());
    };

    window.addEventListener("aqenix-recent-files-updated", handleUpdate);
    window.addEventListener("aqenix-search-history-updated", handleSearchUpdate);
    return () => {
      window.removeEventListener("aqenix-recent-files-updated", handleUpdate);
      window.removeEventListener("aqenix-search-history-updated", handleSearchUpdate);
    };
  }, []);

  const handleSearchQueryClick = (item: SearchHistoryItem) => {
    onSelectSection(item.section);
    // Dispatch event to populate search field in targeted studio
    window.dispatchEvent(
      new CustomEvent("aqenix-apply-search-query", {
        detail: { query: item.query, section: item.section },
      })
    );
  };

  const handleRemoveSearchItem = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    removeSearchHistoryItem(id);
  };

  const handleClearAllSearchHistory = (e: React.MouseEvent) => {
    e.stopPropagation();
    clearSearchHistory();
  };

  const handleRecentClick = (file: RecentFileItem) => {
    recordRecentAccess(file);
    onSelectSection(file.section);
    if (onSelectRecentFile) {
      onSelectRecentFile(file);
    }
    // Dispatch event so active studio opens this specific item
    window.dispatchEvent(
      new CustomEvent("aqenix-open-item", { detail: { id: file.id, type: file.type } })
    );
  };

  const handleRemoveRecent = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    removeRecentFile(id);
  };

  const getItemIconConfig = (type: RecentFileItem["type"]) => {
    switch (type) {
      case "chat":
        return { icon: MessageSquare, color: "text-cyan-400 bg-cyan-950/60 border-cyan-500/30" };
      case "image":
        return { icon: ImageIcon, color: "text-purple-400 bg-purple-950/60 border-purple-500/30" };
      case "pdf":
        return { icon: FileText, color: "text-red-400 bg-red-950/60 border-red-500/30" };
      case "presentation":
        return { icon: Presentation, color: "text-amber-400 bg-amber-950/60 border-amber-500/30" };
      case "research":
        return { icon: Search, color: "text-emerald-400 bg-emerald-950/60 border-emerald-500/30" };
      case "study":
        return { icon: GraduationCap, color: "text-blue-400 bg-blue-950/60 border-blue-500/30" };
      case "writer":
        return { icon: PenTool, color: "text-pink-400 bg-pink-950/60 border-pink-500/30" };
      case "code":
        return { icon: Code2, color: "text-lime-400 bg-lime-950/60 border-lime-500/30" };
      default:
        return { icon: FileText, color: "text-slate-400 bg-slate-900 border-slate-700" };
    }
  };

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
        {/* Recent Files Section */}
        {recentFiles.length > 0 && (
          <div className="pb-2 border-b border-white/10 mb-3">
            {!isCollapsed ? (
              <div className="px-2 mb-2 flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase font-semibold flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-red-400 animate-pulse" />
                  <span>Recent Files</span>
                </span>
                <span className="text-[9px] font-mono text-slate-500 bg-white/5 px-1.5 py-0.5 rounded border border-white/10">
                  Last {recentFiles.length}
                </span>
              </div>
            ) : (
              <div className="flex justify-center mb-1.5" title="Recent Files">
                <Clock className="w-3.5 h-3.5 text-red-400" />
              </div>
            )}

            <div className="space-y-1">
              {recentFiles.slice(0, 5).map((file) => {
                const { icon: ItemIcon, color } = getItemIconConfig(file.type);
                const isSelected = activeSection === file.section;

                if (isCollapsed) {
                  return (
                    <button
                      key={file.id}
                      onClick={() => handleRecentClick(file)}
                      title={`${file.title} (${file.subtitle || file.type})`}
                      className="w-full flex justify-center py-1.5 text-slate-400 hover:text-white transition-colors"
                    >
                      <ItemIcon className="w-4 h-4 text-red-400" />
                    </button>
                  );
                }

                return (
                  <div
                    key={file.id}
                    onClick={() => handleRecentClick(file)}
                    className={`group relative flex items-center gap-2 px-2 py-1.5 rounded-xl border text-left cursor-pointer transition-all ${
                      isSelected
                        ? "bg-red-950/40 border-red-500/40 text-slate-100 shadow-[0_0_12px_rgba(239,68,68,0.15)]"
                        : "bg-white/[0.02] border-white/5 hover:bg-white/[0.06] hover:border-white/15 text-slate-300"
                    }`}
                  >
                    <div className={`p-1 rounded-lg border ${color} shrink-0`}>
                      <ItemIcon className="w-3.5 h-3.5" />
                    </div>

                    <div className="flex-1 min-w-0 pr-4">
                      <p className="text-xs font-semibold text-slate-200 truncate group-hover:text-white transition-colors">
                        {file.title}
                      </p>
                      <p className="text-[10px] text-slate-500 font-mono truncate flex items-center gap-1 mt-0.5">
                        <span>{formatRelativeTime(file.accessedAt)}</span>
                        {file.subtitle && <span className="opacity-60">• {file.subtitle.split('•')[0]}</span>}
                      </p>
                    </div>

                    <button
                      onClick={(e) => handleRemoveRecent(e, file.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-red-400 hover:bg-white/10 rounded transition-all absolute right-1.5 top-2"
                      title="Remove from recents"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Search History Tracker Section */}
        {searchHistory.length > 0 && (
          <div className="pb-2 border-b border-white/10 mb-3">
            {!isCollapsed ? (
              <div className="px-2 mb-2 flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase font-semibold flex items-center gap-1.5">
                  <Search className="w-3 h-3 text-cyan-400" />
                  <span>Search History</span>
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] font-mono text-cyan-400/80 bg-cyan-950/40 px-1.5 py-0.5 rounded border border-cyan-500/20">
                    {searchHistory.length} items
                  </span>
                  <button
                    onClick={handleClearAllSearchHistory}
                    className="text-[9px] font-mono text-slate-500 hover:text-red-400 transition-colors"
                    title="Clear search history"
                  >
                    Clear
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex justify-center mb-1.5" title="Search History">
                <Search className="w-3.5 h-3.5 text-cyan-400" />
              </div>
            )}

            <div className="space-y-1">
              {searchHistory.slice(0, 10).map((item) => {
                if (isCollapsed) {
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSearchQueryClick(item)}
                      title={`Search: "${item.query}" (${item.studioName || item.section})`}
                      className="w-full flex justify-center py-1.5 text-slate-400 hover:text-cyan-400 transition-colors"
                    >
                      <Search className="w-3.5 h-3.5 text-cyan-400/80" />
                    </button>
                  );
                }

                return (
                  <div
                    key={item.id}
                    onClick={() => handleSearchQueryClick(item)}
                    className="group relative flex items-center gap-2 px-2 py-1.5 rounded-xl border border-white/5 bg-slate-950/40 hover:bg-cyan-950/30 hover:border-cyan-500/30 text-left cursor-pointer transition-all"
                  >
                    <Search className="w-3.5 h-3.5 text-cyan-400/70 shrink-0 group-hover:text-cyan-300" />

                    <div className="flex-1 min-w-0 pr-4">
                      <p className="text-[11px] font-medium text-slate-200 truncate group-hover:text-cyan-200 transition-colors">
                        "{item.query}"
                      </p>
                      <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 mt-0.5">
                        <span className="text-cyan-400/80 font-semibold">{item.studioName || item.section}</span>
                        <span>{formatRelativeTime(item.timestamp)}</span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => handleRemoveSearchItem(e, item.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-red-400 hover:bg-white/10 rounded transition-all absolute right-1 top-1.5"
                      title="Remove query"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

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

