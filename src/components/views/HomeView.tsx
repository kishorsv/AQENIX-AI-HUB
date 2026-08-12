import React, { useState, useEffect } from "react";
import { UserProfile, Project, NavSection } from "../../types";
import { UniversalPromptBox } from "../UniversalPromptBox";
import {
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
  Bot,
  GitFork,
  ArrowRight,
  FolderKanban,
  Sparkles,
  Star,
  Zap
} from "lucide-react";

interface HomeViewProps {
  user: UserProfile;
  projects: Project[];
  onSelectSection: (section: NavSection) => void;
  onSelectProject: (id?: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  user,
  projects,
  onSelectSection,
  onSelectProject,
}) => {
  // Morphing words loop
  const morphWords = ["CREATE", "WRITE", "CODE", "DESIGN", "RESEARCH", "GENERATE"];
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [isAnimatingWord, setIsAnimatingWord] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimatingWord(true);
      setTimeout(() => {
        setCurrentWordIdx((prev) => (prev + 1) % morphWords.length);
        setIsAnimatingWord(false);
      }, 400);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const tools = [
    { id: "chat" as NavSection, emoji: "🤖", name: "AI Chat", desc: "Multi-turn streaming chat with search grounding & file uploads", icon: MessageSquare },
    { id: "image" as NavSection, emoji: "🎨", name: "Image Studio", desc: "Generate & edit high-resolution images across custom aspect ratios", icon: ImageIcon },
    { id: "pdf" as NavSection, emoji: "📄", name: "PDF Studio", desc: "Prompt-to-document generator, PDF summarization & Q&A", icon: FileText },
    { id: "presentation" as NavSection, emoji: "📊", name: "Presentation", desc: "Build topic slide decks with AI themes & PPTX/PDF export", icon: Presentation },
    { id: "writer" as NavSection, emoji: "✍️", name: "AI Writer", desc: "Draft blogs, articles, emails, resumes & social content", icon: PenTool },
    { id: "coding" as NavSection, emoji: "💻", name: "Coding", desc: "Generate, debug, refactor code & SQL queries with explanation", icon: Code2 },
    { id: "research" as NavSection, emoji: "🔍", name: "Research", desc: "Deep web search, source collection, citation & research reports", icon: Search },
    { id: "study" as NavSection, emoji: "📚", name: "Study", desc: "Concept notes, interactive flashcards & quiz generators", icon: GraduationCap },
    { id: "voice" as NavSection, emoji: "🎙️", name: "Voice", desc: "Speech-to-text transcription, TTS voices & meeting summaries", icon: Mic },
    { id: "video" as NavSection, emoji: "🎬", name: "Video", desc: "Text-to-video scripts, storyboards & Veo 3.1 video generation", icon: Video },
    { id: "agents" as NavSection, emoji: "🧠", name: "AI Agents", desc: "Create & deploy custom AI agents with knowledge files", icon: Bot },
    { id: "workflow" as NavSection, emoji: "⚡", name: "Automation", desc: "Visual drag-and-drop node graph execution pipeline", icon: GitFork },
  ];

  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto space-y-12 animate-in fade-in duration-500 relative z-10">
      
      {/* FULL-SCREEN CINEMATIC HERO SECTION */}
      <section className="text-center py-6 sm:py-10 space-y-6 relative">
        {/* AQENIX Main Title with Letter Animation */}
        <div className="inline-block relative">
          <div className="flex items-center justify-center gap-1 sm:gap-2 font-orbitron font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white drop-shadow-[0_0_35px_rgba(255,255,255,0.2)]">
            {"AQENIX".split("").map((char, index) => (
              <span
                key={index}
                className="inline-block letter-blur-in hover:text-red-500 transition-colors duration-300"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                {char}
              </span>
            ))}
          </div>

          {/* Subtitle "AI HUB" */}
          <div className="mt-2 flex items-center justify-center gap-3">
            <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-red-500" />
            <h2 className="font-orbitron font-bold text-2xl sm:text-3xl tracking-[0.3em] text-red-500 drop-shadow-[0_0_12px_rgba(239,68,68,0.8)]">
              AI HUB
            </h2>
            <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-red-500" />
          </div>
        </div>

        {/* Dynamic Morphing Tagline */}
        <div className="space-y-2 max-w-2xl mx-auto">
          <p className="text-slate-400 font-mono text-xs sm:text-sm tracking-wider uppercase">
            One Platform. Every AI Tool.
          </p>

          <div className="h-10 flex items-center justify-center gap-2 text-xl sm:text-2xl font-orbitron font-extrabold text-white">
            <span className="text-slate-400 font-normal">EMPOWERING YOU TO</span>
            <span
              className={`text-red-500 transition-all duration-300 transform inline-block ${
                isAnimatingWord ? "opacity-0 blur-sm scale-90 -translate-y-2" : "opacity-100 blur-0 scale-100 translate-y-0"
              }`}
            >
              {morphWords[currentWordIdx]}
            </span>
          </div>
        </div>
      </section>

      {/* UNIVERSAL AI PROMPT BOX CENTERPIECE */}
      <section id="prompt-centerpiece" className="max-w-4xl mx-auto">
        <UniversalPromptBox onSelectSection={onSelectSection} />
      </section>

      {/* AI TOOL CARDS GRID */}
      <section className="space-y-6 pt-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-red-600/20 text-red-400 border border-red-500/30">
              <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="font-orbitron font-bold text-lg text-white tracking-wide">
              AI STUDIOS & CAPABILITIES
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
            <Star className="w-3 h-3 text-red-500 fill-red-500" /> 12 Connected AI Engines
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                onClick={() => onSelectSection(tool.id)}
                className="aqenix-glass-card p-5 rounded-2xl text-left flex flex-col justify-between h-44 group relative overflow-hidden"
              >
                {/* Subtle Star Accents */}
                <div className="absolute top-3 right-3 flex items-center gap-1 opacity-20 group-hover:opacity-80 transition-opacity">
                  <Star className="w-2 h-2 text-white fill-white group-hover:text-red-400 group-hover:fill-red-400" />
                  <Star className="w-1.5 h-1.5 text-red-500 fill-red-500" />
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-black border border-white/10 group-hover:border-red-500/60 p-2 text-white shadow-inner flex items-center justify-center transition-all group-hover:scale-110">
                      <span className="text-lg">{tool.emoji}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-red-400 group-hover:translate-x-1 transition-all" />
                  </div>

                  <div>
                    <h3 className="font-orbitron font-bold text-white text-sm group-hover:text-red-400 transition-colors flex items-center gap-1.5">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mt-1">
                      {tool.desc}
                    </p>
                  </div>
                </div>

                <div className="text-[10px] font-mono text-red-400/80 group-hover:text-red-400 flex items-center gap-1 mt-2">
                  <span>Launch Studio</span> →
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* WORKSPACE PROJECTS DASHBOARD SECTION */}
      <section className="space-y-6 pt-6 border-t border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-red-600/20 text-red-400 border border-red-500/30">
              <FolderKanban className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-orbitron font-bold text-lg text-white tracking-wide">
                WORKSPACE PROJECTS
              </h2>
              <p className="text-xs text-slate-400">All generated multi-modal assets & persistent documents</p>
            </div>
          </div>

          <button
            onClick={() => onSelectSection("projects")}
            className="text-xs font-mono text-red-400 hover:text-red-300 flex items-center gap-1 font-semibold"
          >
            Manage All Projects <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.map((p) => (
            <div
              key={p.id}
              onClick={() => {
                onSelectProject(p.id);
                onSelectSection("projects");
              }}
              className="aqenix-glass-card p-5 rounded-2xl cursor-pointer space-y-3 group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.8)]" style={{ backgroundColor: p.color || "#ef4444" }} />
                  <h3 className="font-orbitron font-bold text-white text-sm group-hover:text-red-400 transition-colors">
                    {p.name}
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded-full">
                  {p.assetCount} assets
                </span>
              </div>
              <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{p.description}</p>
              <div className="pt-2 flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-white/5">
                <span>Updated recently</span>
                <span className="text-red-400 group-hover:translate-x-0.5 transition-transform">Open Workspace →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

