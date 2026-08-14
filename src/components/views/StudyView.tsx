import React, { useState, useEffect } from "react";
import { StudyDeck, Flashcard, QuizQuestion } from "../../types";
import { recordRecentAccess } from "../../lib/recentFilesService";
import { recordSearchQuery } from "../../lib/searchHistoryService";
import {
  GraduationCap,
  Sparkles,
  RotateCcw,
  CheckCircle2,
  XCircle,
  HelpCircle,
  BookOpen,
  Loader2,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface StudyViewProps {
  studyDecks: StudyDeck[];
  activeProjectId?: string;
}

export const StudyView: React.FC<StudyViewProps> = ({ studyDecks: initialDecks, activeProjectId }) => {
  const [decks, setDecks] = useState<StudyDeck[]>(initialDecks);
  const [selectedDeck, setSelectedDeck] = useState<StudyDeck | null>(initialDecks[0] || null);
  const [topic, setTopic] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<"notes" | "flashcards" | "quiz">("flashcards");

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
      if (ev.detail?.query && (ev.detail.section === "study" || !ev.detail.section)) {
        setTopic(ev.detail.query);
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
        type: "study",
        section: "study",
        subtitle: `Study Deck • ${selectedDeck.flashcards.length} cards`,
        projectId: selectedDeck.projectId,
      });
    }
  }, [selectedDeck]);

  // Flashcards state
  const [flashcardIdx, setFlashcardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const activeFlashcard = selectedDeck?.flashcards[flashcardIdx];

  const handleGenerateStudyDeck = async () => {
    if (!topic.trim() || isGenerating) return;

    recordSearchQuery(topic, "study", "Study Hub");
    setIsGenerating(true);
    try {
      const res = await fetch("/api/ai/study", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          projectId: activeProjectId,
        }),
      });

      const data = await res.json();
      setDecks([data, ...decks]);
      setSelectedDeck(data);
      setFlashcardIdx(0);
      setIsFlipped(false);
      setQuizAnswers({});
    } catch (err) {
      console.error("Study assistant error:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectQuizOption = (questionIdx: number, optionIdx: number) => {
    setQuizAnswers({ ...quizAnswers, [questionIdx]: optionIdx });
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-teal-400" />
            <span>Study Assistant & Quiz Engine</span>
          </h1>
          <p className="text-xs text-slate-400">
            Concept notes, interactive 3D flashcards deck, and self-scoring practice quizzes
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Builder & Deck Selector */}
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span>Generate Study Deck</span>
            </h2>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. 'Quantum Computing principles: qubits, superposition, entanglement & Shor's algorithm'"
              className="w-full h-28 bg-slate-950 text-slate-100 text-xs placeholder-slate-500 rounded-xl p-3 border border-slate-800 focus:outline-none focus:border-teal-500 resize-none"
            />
            <button
              onClick={handleGenerateStudyDeck}
              disabled={!topic.trim() || isGenerating}
              className="w-full py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:opacity-95 text-white font-semibold text-xs rounded-xl shadow-lg shadow-teal-500/20 flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Building Flashcards & Quiz...</span>
                </>
              ) : (
                <>
                  <GraduationCap className="w-4 h-4" />
                  <span>Generate Study Deck</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
              Study Decks
            </h3>
            <div className="space-y-1">
              {decks.map((d) => (
                <div
                  key={d.id}
                  onClick={() => {
                    setSelectedDeck(d);
                    setFlashcardIdx(0);
                    setIsFlipped(false);
                  }}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                    selectedDeck?.id === d.id
                      ? "bg-teal-600/20 border-teal-500/50 text-slate-100"
                      : "bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-900"
                  }`}
                >
                  <div className="font-semibold text-xs text-slate-200 truncate">{d.title}</div>
                  <div className="text-[10px] text-slate-400">{d.flashcards.length} Flashcards • {d.quiz.length} Quiz Questions</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Study Stage */}
        <div className="lg:col-span-2 space-y-6">
          {selectedDeck ? (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-6">
              {/* Tabs */}
              <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
                {[
                  { id: "flashcards" as const, label: "Flashcards Deck", icon: RotateCcw },
                  { id: "notes" as const, label: "Study Notes", icon: BookOpen },
                  { id: "quiz" as const, label: "Practice Quiz", icon: HelpCircle },
                ].map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setActiveTab(t.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                        activeTab === t.id
                          ? "bg-teal-500/20 text-teal-300 border border-teal-500/40"
                          : "bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Flashcards Mode */}
              {activeTab === "flashcards" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>
                      Card {flashcardIdx + 1} of {selectedDeck.flashcards.length}
                    </span>
                    <span>Click card to flip</span>
                  </div>

                  {/* Interactive Flip Card Stage */}
                  <div
                    onClick={() => setIsFlipped(!isFlipped)}
                    className="w-full h-64 bg-slate-950 border border-teal-500/30 rounded-3xl p-8 flex flex-col items-center justify-center text-center cursor-pointer select-none transition-all duration-300 shadow-2xl relative overflow-hidden group hover:border-teal-500/60"
                  >
                    <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest absolute top-4 left-6">
                      {isFlipped ? "ANSWER" : "QUESTION"}
                    </span>
                    <p className="text-base sm:text-lg font-bold text-slate-100 leading-relaxed max-w-lg">
                      {isFlipped ? activeFlashcard?.answer : activeFlashcard?.question}
                    </p>
                    <span className="text-[10px] text-slate-500 font-mono absolute bottom-4">
                      Tap card to reveal {isFlipped ? "question" : "answer"}
                    </span>
                  </div>

                  {/* Navigation */}
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => {
                        setFlashcardIdx((prev) => Math.max(0, prev - 1));
                        setIsFlipped(false);
                      }}
                      disabled={flashcardIdx === 0}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" /> Previous
                    </button>
                    <button
                      onClick={() => {
                        setFlashcardIdx((prev) => Math.min(selectedDeck.flashcards.length - 1, prev + 1));
                        setIsFlipped(false);
                      }}
                      disabled={flashcardIdx === selectedDeck.flashcards.length - 1}
                      className="px-4 py-2 bg-teal-600 hover:bg-teal-500 disabled:opacity-40 text-white rounded-xl text-xs font-semibold flex items-center gap-1"
                    >
                      Next <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Notes Mode */}
              {activeTab === "notes" && (
                <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800 text-xs text-slate-200 font-sans leading-relaxed whitespace-pre-wrap min-h-[250px] max-h-[600px] overflow-y-auto custom-scrollbar">
                  {selectedDeck.notes}
                </div>
              )}

              {/* Quiz Mode */}
              {activeTab === "quiz" && (
                <div className="space-y-6">
                  {selectedDeck.quiz.map((q, qIdx) => {
                    const selectedOpt = quizAnswers[qIdx];
                    return (
                      <div key={q.id || qIdx} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                        <h4 className="text-sm font-bold text-slate-100">
                          {qIdx + 1}. {q.question}
                        </h4>

                        <div className="space-y-2">
                          {q.options.map((opt, oIdx) => {
                            const isSelected = selectedOpt === oIdx;
                            const isCorrect = q.correctAnswer === oIdx;
                            return (
                              <button
                                key={oIdx}
                                onClick={() => handleSelectQuizOption(qIdx, oIdx)}
                                className={`w-full p-3 rounded-xl text-xs text-left border transition-all flex items-center justify-between ${
                                  selectedOpt !== undefined
                                    ? isCorrect
                                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/50"
                                      : isSelected
                                      ? "bg-rose-500/20 text-rose-300 border-rose-500/50"
                                      : "bg-slate-900 text-slate-400 border-slate-800"
                                    : isSelected
                                    ? "bg-teal-500/20 text-teal-300 border-teal-500/50"
                                    : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800"
                                }`}
                              >
                                <span>{opt}</span>
                                {selectedOpt !== undefined && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                                {selectedOpt !== undefined && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-400" />}
                              </button>
                            );
                          })}
                        </div>

                        {selectedOpt !== undefined && (
                          <div className="text-[11px] text-teal-400 italic pt-1">
                            Explanation: {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-12 text-center text-slate-500 text-xs">
              Select or generate a study deck to view flashcards and quiz.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
