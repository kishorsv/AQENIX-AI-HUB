import React, { useState } from "react";
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Calculator,
  HelpCircle,
  CheckCircle2,
  Zap,
  RotateCcw,
  Plus
} from "lucide-react";

export const EducationView: React.FC = () => {
  const [topic, setTopic] = useState("Quantum Physics: Wave-Particle Duality");
  const [activeTab, setActiveTab] = useState<"tutor" | "quiz" | "flashcards" | "math">("tutor");
  const [isGenerating, setIsGenerating] = useState(false);
  const [explanation, setExplanation] = useState("");

  const handleGenerateStudyContent = () => {
    if (!topic.trim()) return;
    setIsGenerating(true);

    setTimeout(() => {
      setExplanation(
        `[AQENIX AI Tutor Explanation for: "${topic}"]\n\n1. Concept Definition:\nWave-Particle Duality states that quantum entities (like photons and electrons) exhibit both wave-like characteristics (interference, diffraction) and particle-like properties (localized impact, photoelectric effect).\n\n2. Key Equation:\nDe Broglie Wavelength: λ = h / p (where h is Planck's constant and p is momentum).\n\n3. Real-world Significance:\nForms the bedrock of quantum computing, electron microscopy, and semiconductor physics.`
      );
      setIsGenerating(false);
    }, 1200);
  };

  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h1 className="font-orbitron font-extrabold text-2xl text-white tracking-wide">
              AI EDUCATION & TUTOR SUITE
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Personalized AI Tutor, Homework Assistant, Concept Explainer, Flashcards, Math Solver, and Quiz Generator.
          </p>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex items-center gap-2 bg-black/60 border border-white/10 p-1 rounded-2xl text-xs font-mono">
          <button
            onClick={() => setActiveTab("tutor")}
            className={`px-3 py-1.5 rounded-xl transition-all ${
              activeTab === "tutor" ? "bg-red-600 text-white font-bold" : "text-slate-400 hover:text-white"
            }`}
          >
            📚 AI Tutor
          </button>
          <button
            onClick={() => setActiveTab("quiz")}
            className={`px-3 py-1.5 rounded-xl transition-all ${
              activeTab === "quiz" ? "bg-red-600 text-white font-bold" : "text-slate-400 hover:text-white"
            }`}
          >
            ❓ Quiz & MCQ Generator
          </button>
          <button
            onClick={() => setActiveTab("math")}
            className={`px-3 py-1.5 rounded-xl transition-all ${
              activeTab === "math" ? "bg-red-600 text-white font-bold" : "text-slate-400 hover:text-white"
            }`}
          >
            🧮 Math & Science Solver
          </button>
        </div>
      </div>

      {/* Input Box */}
      <div className="aqenix-glass-card p-6 rounded-3xl space-y-4">
        <label className="text-xs font-mono font-bold text-white uppercase flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-red-400" /> Enter Subject / Question / Equation
        </label>
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g. Solve Integral of x*sin(x) dx or Explain Newton's Third Law..."
          className="w-full bg-black/60 border border-white/10 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-red-500 font-sans"
        />

        <div className="flex justify-end">
          <button
            onClick={handleGenerateStudyContent}
            disabled={isGenerating || !topic.trim()}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-black hover:from-red-500 text-white font-orbitron font-bold text-xs flex items-center gap-2"
          >
            <Zap className="w-4 h-4 text-red-400" />
            <span>{isGenerating ? "Tutoring..." : "Generate Concept Breakdown"}</span>
          </button>
        </div>
      </div>

      {/* Output Content */}
      {explanation && (
        <div className="aqenix-glass-card p-6 rounded-3xl space-y-4 font-sans text-xs text-slate-200 leading-relaxed whitespace-pre-wrap border border-red-500/30">
          <div className="flex items-center gap-2 text-red-400 font-orbitron font-bold text-sm border-b border-white/10 pb-3">
            <BookOpen className="w-4 h-4" /> Comprehensive Tutor Lesson Notes
          </div>
          <p>{explanation}</p>
        </div>
      )}
    </div>
  );
};
