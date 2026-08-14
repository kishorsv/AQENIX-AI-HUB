import React, { useState, useEffect } from "react";
import { PresentationDeck, Slide } from "../../types";
import { recordRecentAccess } from "../../lib/recentFilesService";
import { recordSearchQuery } from "../../lib/searchHistoryService";
import {
  Presentation,
  Sparkles,
  Download,
  Palette,
  ChevronLeft,
  ChevronRight,
  Plus,
  Loader2,
  Edit2,
  Wand2,
  Check
} from "lucide-react";

interface PresentationStudioViewProps {
  presentations: PresentationDeck[];
  activeProjectId?: string;
}

export const PresentationStudioView: React.FC<PresentationStudioViewProps> = ({
  presentations: initialDecks,
  activeProjectId,
}) => {
  const [decks, setDecks] = useState<PresentationDeck[]>(initialDecks);
  const [selectedDeck, setSelectedDeck] = useState<PresentationDeck | null>(initialDecks[0] || null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [topicPrompt, setTopicPrompt] = useState("");
  const [slideCount, setSlideCount] = useState(4);
  const [selectedTheme, setSelectedTheme] = useState<"dark-cyber" | "sleek-slate" | "obsidian-emerald" | "tech-light">("dark-cyber");
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const handleOpenItem = (e: Event) => {
      const ev = e as CustomEvent<{ id: string; type?: string }>;
      if (ev.detail?.id) {
        const found = decks.find((d) => d.id === ev.detail.id);
        if (found) {
          setSelectedDeck(found);
        }
      }
    };

    const handleApplySearch = (e: Event) => {
      const ev = e as CustomEvent<{ query: string; section?: string }>;
      if (ev.detail?.query && (ev.detail.section === "presentation" || !ev.detail.section)) {
        setTopicPrompt(ev.detail.query);
      }
    };

    window.addEventListener("aqenix-open-item", handleOpenItem);
    window.addEventListener("aqenix-apply-search-query", handleApplySearch);
    return () => {
      window.removeEventListener("aqenix-open-item", handleOpenItem);
      window.removeEventListener("aqenix-apply-search-query", handleApplySearch);
    };
  }, [decks]);

  useEffect(() => {
    if (selectedDeck) {
      recordRecentAccess({
        id: selectedDeck.id,
        title: selectedDeck.title,
        type: "presentation",
        section: "presentation",
        subtitle: `Presentation Deck • ${selectedDeck.slides.length} slides`,
        projectId: selectedDeck.projectId,
      });
    }
  }, [selectedDeck]);

  const activeSlide = selectedDeck?.slides[activeSlideIndex];

  const handleGenerateDeck = async () => {
    if (!topicPrompt.trim() || isGenerating) return;

    recordSearchQuery(topicPrompt, "presentation", "Presentation");
    setIsGenerating(true);
    try {
      const res = await fetch("/api/ai/presentation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topicPrompt,
          slideCount,
          theme: selectedTheme,
          projectId: activeProjectId,
        }),
      });

      const data = await res.json();
      setDecks([data, ...decks]);
      setSelectedDeck(data);
      setActiveSlideIndex(0);
    } catch (err) {
      console.error("Presentation generation error:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const getThemeClasses = (th?: string) => {
    switch (th) {
      case "sleek-slate":
        return "bg-slate-900 border-slate-700 text-slate-100";
      case "obsidian-emerald":
        return "bg-emerald-950/80 border-emerald-500/40 text-emerald-100";
      case "tech-light":
        return "bg-slate-100 border-slate-300 text-slate-900";
      default:
        return "bg-slate-950 border-indigo-500/40 text-slate-100";
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Studio Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Presentation className="w-6 h-6 text-pink-400" />
            <span>AI Presentation & Slide Studio</span>
          </h1>
          <p className="text-xs text-slate-400">
            Prompt-to-presentation deck generator with slide editing & themes
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Topic Builder Controls */}
        <div className="space-y-6 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 h-fit">
          <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-pink-400" />
            <span>Generate Slide Deck</span>
          </h2>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Presentation Topic
            </label>
            <textarea
              value={topicPrompt}
              onChange={(e) => setTopicPrompt(e.target.value)}
              placeholder="e.g. 'Global Space Exploration in 2026: Commercial launches, satellite technology, and deep space probes'"
              className="w-full h-28 bg-slate-950 text-slate-100 text-xs placeholder-slate-500 rounded-xl p-3 border border-slate-800 focus:outline-none focus:border-pink-500 resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Number of Slides ({slideCount})
            </label>
            <input
              type="range"
              min={3}
              max={10}
              value={slideCount}
              onChange={(e) => setSlideCount(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </div>

          {/* Theme Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono flex items-center gap-1">
              <Palette className="w-3.5 h-3.5 text-pink-400" /> Visual Theme
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "dark-cyber", label: "Dark Cyber" },
                { id: "sleek-slate", label: "Sleek Slate" },
                { id: "obsidian-emerald", label: "Obsidian Emerald" },
                { id: "tech-light", label: "Tech Light" },
              ].map((th) => (
                <button
                  key={th.id}
                  onClick={() => setSelectedTheme(th.id as any)}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                    selectedTheme === th.id
                      ? "bg-pink-600/20 text-pink-300 border-pink-500/50"
                      : "bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200"
                  }`}
                >
                  {th.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerateDeck}
            disabled={!topicPrompt.trim() || isGenerating}
            className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-500 hover:opacity-95 text-white font-semibold text-xs rounded-xl shadow-lg shadow-pink-500/20 flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Designing Deck...</span>
              </>
            ) : (
              <>
                <Presentation className="w-4 h-4" />
                <span>Generate Presentation Deck</span>
              </>
            )}
          </button>
        </div>

        {/* Right Live Slide Deck Workspace */}
        <div className="lg:col-span-2 space-y-6">
          {selectedDeck ? (
            <div className="space-y-6">
              {/* Slide Navigation Header */}
              <div className="flex items-center justify-between bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
                <div>
                  <h2 className="text-base font-bold text-slate-100">{selectedDeck.title}</h2>
                  <p className="text-xs text-slate-400 font-mono">
                    Slide {activeSlideIndex + 1} of {selectedDeck.slides.length}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveSlideIndex((prev) => Math.max(0, prev - 1))}
                    disabled={activeSlideIndex === 0}
                    className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded-xl text-slate-200 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveSlideIndex((prev) => Math.min(selectedDeck.slides.length - 1, prev + 1))}
                    disabled={activeSlideIndex === selectedDeck.slides.length - 1}
                    className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded-xl text-slate-200 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Slide Canvas Display Stage */}
              <div className={`w-full aspect-video rounded-3xl p-8 border shadow-2xl flex flex-col justify-between transition-all ${getThemeClasses(selectedDeck.theme)}`}>
                <div className="space-y-4">
                  <span className="text-xs font-mono tracking-widest text-pink-400 uppercase">
                    AQENIX PRESENTATION STUDIO
                  </span>
                  <h3 className="text-2xl font-extrabold tracking-tight">
                    {activeSlide?.title || "Slide Title"}
                  </h3>

                  <ul className="space-y-2 mt-4">
                    {activeSlide?.content.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm leading-relaxed opacity-90">
                        <span className="w-2 h-2 rounded-full bg-pink-500 mt-1.5 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeSlide?.notes && (
                  <div className="pt-4 border-t border-slate-800/40 text-[11px] opacity-70 italic font-mono">
                    Speaker Notes: {activeSlide.notes}
                  </div>
                )}
              </div>

              {/* Slide Thumbnails Tray */}
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {selectedDeck.slides.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setActiveSlideIndex(idx)}
                    className={`w-32 aspect-video rounded-xl p-2 text-left border shrink-0 transition-all ${
                      activeSlideIndex === idx
                        ? "border-pink-500 ring-2 ring-pink-500/30 bg-slate-900"
                        : "border-slate-800 bg-slate-950 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <div className="text-[10px] font-mono text-pink-400">0{idx + 1}</div>
                    <div className="text-[11px] font-bold text-slate-200 truncate">{s.title}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-12 text-center text-slate-500 text-xs">
              No presentation deck selected. Describe a topic to generate slides.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
