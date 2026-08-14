import React, { useState, useEffect } from "react";
import { NavSection, Project } from "../types";
import { recordSearchQuery } from "../lib/searchHistoryService";
import {
  Search,
  LayoutDashboard,
  MessageSquare,
  Image as ImageIcon,
  FileText,
  Presentation,
  PenTool,
  Code2,
  GraduationCap,
  Mic,
  Video,
  FileCheck,
  Bot,
  GitFork,
  FolderKanban,
  Settings,
  X,
  ArrowRight,
  Zap
} from "lucide-react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSection: (section: NavSection) => void;
  projects: Project[];
  onSelectProject: (id?: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectSection,
  projects,
  onSelectProject,
}) => {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions: { label: string; section: NavSection; icon: React.FC<{ className?: string }>; category: string; keywords?: string[] }[] = [
    { label: "Go to Home Dashboard", section: "home", icon: LayoutDashboard, category: "Navigation", keywords: ["home", "dashboard", "overview", "go to", "main"] },
    { label: "Start AI Chat Session", section: "chat", icon: MessageSquare, category: "Studios", keywords: ["chat", "ai", "assistant", "conversation", "prompt"] },
    { label: "Generate Image Artwork", section: "image", icon: ImageIcon, category: "Studios", keywords: ["image", "art", "picture", "photo", "canvas"] },
    { label: "Create PDF & Document Summary", section: "pdf", icon: FileText, category: "Studios", keywords: ["pdf", "document", "summary", "report", "paper"] },
    { label: "Build Presentation Deck", section: "presentation", icon: Presentation, category: "Studios", keywords: ["presentation", "slides", "deck", "powerpoint"] },
    { label: "Draft Article / Email / Post", section: "writer", icon: PenTool, category: "Studios", keywords: ["writer", "copy", "article", "email", "blog"] },
    { label: "Open Coding Architect", section: "coding", icon: Code2, category: "Studios", keywords: ["code", "developer", "script", "typescript", "react"] },
    { label: "Perform Deep Research", section: "research", icon: Search, category: "Studios", keywords: ["research", "report", "search", "citations", "web", "study"] },
    { label: "Generate Study Flashcards & Quiz", section: "study", icon: GraduationCap, category: "Studios", keywords: ["study", "flashcards", "quiz", "mcq", "cards"] },
    { label: "Voice Studio & Transcription", section: "voice", icon: Mic, category: "Studios", keywords: ["voice", "speech", "audio", "mic", "transcribe"] },
    { label: "Video Generation Studio", section: "video", icon: Video, category: "Studios", keywords: ["video", "animation", "clip", "media"] },
    { label: "Analyze Document Structure", section: "document-analyzer", icon: FileCheck, category: "Studios", keywords: ["document", "analyzer", "structure", "extraction", "report"] },
    { label: "Build Custom AI Agent", section: "agents", icon: Bot, category: "Automation", keywords: ["agent", "bot", "assistant", "automation"] },
    { label: "Visual Workflow Builder", section: "workflow", icon: GitFork, category: "Automation", keywords: ["workflow", "pipeline", "nodes", "flow"] },
    { label: "View Projects Workspace", section: "projects", icon: FolderKanban, category: "System", keywords: ["projects", "workspace", "folder", "kanban", "go to"] },
    { label: "Platform & AI Settings", section: "settings", icon: Settings, category: "System", keywords: ["settings", "config", "api", "key", "preferences"] },
  ];

  const filteredActions = actions.filter((a) => {
    const q = query.toLowerCase().trim();
    if (!q) return true;
    if (a.label.toLowerCase().includes(q)) return true;
    if (a.category.toLowerCase().includes(q)) return true;
    if (a.keywords && a.keywords.some(k => k.includes(q) || q.includes(k))) return true;
    return false;
  });

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.description.toLowerCase().includes(query.toLowerCase())
  );

  const handleActionClick = (sec: NavSection) => {
    if (query.trim()) {
      recordSearchQuery(query, sec);
      window.dispatchEvent(
        new CustomEvent("aqenix-apply-search-query", {
          detail: { query, section: sec },
        })
      );
    }
    onSelectSection(sec);
    onClose();
  };

  const handleProjectClick = (id: string) => {
    onSelectProject(id);
    onSelectSection("projects");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center pt-20 p-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-in fade-in zoom-in-95 duration-150">
        {/* Search Header */}
        <div className="p-4 border-b border-slate-800 flex items-center gap-3 bg-slate-950/40">
          <Search className="w-5 h-5 text-indigo-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, tool name, or search project..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none font-medium"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-3 overflow-y-auto space-y-4">
          {filteredActions.length > 0 && (
            <div>
              <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-1.5">
                AI Tools & Modules
              </div>
              <div className="space-y-1">
                {filteredActions.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleActionClick(item.section)}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs text-slate-300 hover:text-slate-100 hover:bg-indigo-600/20 hover:border-indigo-500/30 border border-transparent transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-slate-800 group-hover:bg-indigo-500/20 flex items-center justify-center text-slate-400 group-hover:text-indigo-400 transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="font-medium">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded font-mono">
                          {item.category}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {filteredProjects.length > 0 && (
            <div>
              <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-1.5">
                Workspace Projects
              </div>
              <div className="space-y-1">
                {filteredProjects.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleProjectClick(p.id)}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs text-slate-300 hover:text-slate-100 hover:bg-slate-800 border border-transparent transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: p.color }} />
                      <span className="font-medium">{p.name}</span>
                    </div>
                    <span className="text-[10px] text-slate-400">{p.assetCount} assets</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredActions.length === 0 && filteredProjects.length === 0 && (
            <div className="text-center py-8 text-slate-500 text-xs">
              No matching AI tools or projects found for "{query}".
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-slate-800/80 bg-slate-950/60 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <div className="flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-indigo-400" />
            <span>AQENIX Command Router v2.5</span>
          </div>
          <div className="flex items-center gap-3">
            <span>Press ESC to close</span>
          </div>
        </div>
      </div>
    </div>
  );
};
