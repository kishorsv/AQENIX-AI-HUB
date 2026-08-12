import React, { useState, useEffect, useRef } from "react";
import { NavSection } from "../types";
import {
  Zap,
  Plus,
  MessageSquarePlus,
  FolderPlus,
  Upload,
  X,
  Sparkles,
  FileText,
  CheckCircle2,
  Command,
  ArrowUp,
  FileUp,
  FolderUp
} from "lucide-react";

interface QuickActionsFloatingProps {
  onSelectSection: (section: NavSection) => void;
  onNewProjectClick?: () => void;
  mainScrollRef?: React.RefObject<HTMLDivElement | null>;
  className?: string;
}

export const QuickActionsFloating: React.FC<QuickActionsFloatingProps> = ({
  onSelectSection,
  onNewProjectClick,
  mainScrollRef,
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisibleOnScroll, setIsVisibleOnScroll] = useState(true);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Monitor scroll on the main workspace container
  useEffect(() => {
    const scrollContainer = mainScrollRef?.current || document.querySelector("main");
    if (!scrollContainer) return;

    let lastScrollY = scrollContainer.scrollTop;

    const handleScroll = () => {
      const currentScrollY = scrollContainer.scrollTop;
      // Show when scrolling down or scrolled down
      if (currentScrollY > 60) {
        setIsVisibleOnScroll(true);
      } else {
        // Keep visible or subtle
        setIsVisibleOnScroll(true);
      }
      lastScrollY = currentScrollY;
    };

    scrollContainer.addEventListener("scroll", handleScroll, { passive: true });
    return () => scrollContainer.removeEventListener("scroll", handleScroll);
  }, [mainScrollRef]);

  // Global Keyboard Shortcut: Cmd+Q or Ctrl+Q or Alt+Q to toggle Quick Actions
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey || e.altKey) && e.key.toLowerCase() === "q") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleActionNewChat = () => {
    onSelectSection("chat");
    setIsOpen(false);
  };

  const handleActionNewProject = () => {
    onSelectSection("projects");
    if (onNewProjectClick) {
      onNewProjectClick();
    }
    setIsOpen(false);
  };

  const handleTriggerUpload = () => {
    setIsUploadModalOpen(true);
    setIsOpen(false);
  };

  const handleFileUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    setUploadNotice(`Uploaded: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`);
    setIsUploadModalOpen(false);

    // Auto-route based on file type
    if (file.type.includes("pdf")) {
      onSelectSection("pdf");
    } else if (file.type.includes("image")) {
      onSelectSection("image");
    } else {
      onSelectSection("document-analyzer");
    }

    setTimeout(() => {
      setUploadNotice(null);
    }, 4500);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  return (
    <>
      {/* Upload Toast Notice */}
      {uploadNotice && (
        <div className="fixed bottom-24 right-6 z-50 bg-emerald-950/95 border border-emerald-500/60 text-emerald-300 font-mono text-xs px-4 py-2.5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_20px_rgba(16,185,129,0.3)] flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-3 backdrop-blur-xl">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{uploadNotice}</span>
        </div>
      )}

      {/* Floating Action Menu Container */}
      <div
        className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
          isVisibleOnScroll ? "opacity-100 translate-y-0" : "opacity-90 translate-y-1"
        } ${className}`}
      >
        {/* Expanded Action Items Dial */}
        {isOpen && (
          <div className="mb-3 space-y-2 font-sans animate-in fade-in slide-in-from-bottom-4 duration-200">
            <div className="bg-slate-950/95 border border-red-500/40 rounded-3xl p-3 shadow-[0_10px_40px_rgba(0,0,0,0.85),0_0_30px_rgba(239,68,68,0.25)] backdrop-blur-2xl w-64 space-y-1.5">
              <div className="px-2 py-1 border-b border-white/10 flex items-center justify-between">
                <span className="text-[10px] font-orbitron font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-red-400" />
                  Quick Actions
                </span>
                <kbd className="text-[9px] font-mono bg-black/60 border border-white/15 px-1.5 py-0.5 rounded text-slate-400">
                  Ctrl+Q
                </kbd>
              </div>

              {/* 1. New Chat */}
              <button
                onClick={handleActionNewChat}
                className="w-full text-left p-2.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/50 text-slate-200 hover:text-cyan-300 flex items-center gap-3 transition-all group"
              >
                <div className="p-2 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-400 group-hover:scale-110 transition-transform">
                  <MessageSquarePlus className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold font-mono">New Chat</div>
                  <div className="text-[10px] text-slate-400">Start AI session</div>
                </div>
              </button>

              {/* 2. New Project */}
              <button
                onClick={handleActionNewProject}
                className="w-full text-left p-2.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-red-500/50 text-slate-200 hover:text-red-300 flex items-center gap-3 transition-all group"
              >
                <div className="p-2 rounded-xl bg-red-950/80 border border-red-500/40 text-red-400 group-hover:scale-110 transition-transform">
                  <FolderPlus className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold font-mono">New Project</div>
                  <div className="text-[10px] text-slate-400">Create workspace</div>
                </div>
              </button>

              {/* 3. Upload File */}
              <button
                onClick={handleTriggerUpload}
                className="w-full text-left p-2.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-purple-500/50 text-slate-200 hover:text-purple-300 flex items-center gap-3 transition-all group"
              >
                <div className="p-2 rounded-xl bg-purple-950/80 border border-purple-500/40 text-purple-400 group-hover:scale-110 transition-transform">
                  <Upload className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold font-mono">Upload File</div>
                  <div className="text-[10px] text-slate-400">PDFs, images, docs</div>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Primary Floating Trigger FAB */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`relative group flex items-center gap-2 p-3.5 rounded-2xl font-mono text-xs font-bold transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.6)] ${
            isOpen
              ? "bg-red-600 text-white shadow-[0_0_25px_rgba(239,68,68,0.5)] rotate-90"
              : "bg-slate-950/90 text-slate-100 hover:text-white border border-red-500/50 hover:border-red-500 hover:bg-red-950/60 shadow-[0_0_20px_rgba(239,68,68,0.25)]"
          }`}
          title="Quick Actions Menu (Ctrl+Q)"
        >
          {isOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <>
              <Zap className="w-5 h-5 text-red-400 group-hover:text-red-300 group-hover:scale-110 transition-transform animate-pulse" />
              <span className="hidden sm:inline font-orbitron text-xs">Quick Actions</span>
              <span className="hidden lg:inline-block text-[9px] bg-black/60 border border-white/20 px-1.5 py-0.5 rounded text-slate-400 ml-0.5">
                Ctrl+Q
              </span>
            </>
          )}
        </button>
      </div>

      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={(e) => handleFileUpload(e.target.files)}
        className="hidden"
        accept=".pdf,.png,.jpg,.jpeg,.txt,.md,.json,.js,.ts,.py"
      />

      {/* Quick Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-slate-950 border border-red-500/40 rounded-3xl p-6 max-w-md w-full shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(239,68,68,0.25)] relative space-y-4 font-sans">
            <button
              onClick={() => setIsUploadModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-600/20 border border-red-500/40 rounded-2xl text-red-400">
                <FileUp className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-orbitron font-bold text-base text-white">
                  Quick File Upload
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Drop documents, code, images, or PDFs into AI Studio
                </p>
              </div>
            </div>

            {/* Drag & Drop Zone */}
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-3 ${
                dragActive
                  ? "border-red-500 bg-red-950/30 scale-[1.02]"
                  : "border-slate-800 hover:border-red-500/50 bg-slate-900/50 hover:bg-slate-900/80"
              }`}
            >
              <div className="p-4 rounded-full bg-slate-900 border border-white/10 text-slate-300">
                <Upload className="w-8 h-8 text-red-400 animate-bounce" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-200 font-mono">
                  Click or drag file here to upload
                </p>
                <p className="text-xs text-slate-400 mt-1 font-mono">
                  Supports PDF, Images, Text, Markdown, Source Code
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-white/10 rounded-xl text-xs font-mono font-bold text-slate-300 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-mono font-bold shadow-[0_0_15px_rgba(239,68,68,0.4)] transition-all flex items-center gap-2"
              >
                <FolderUp className="w-4 h-4" />
                Browse Files
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
