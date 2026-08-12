import React from "react";
import { Star, Sparkles, ArrowRight } from "lucide-react";

export const FavoritesView: React.FC = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      <div className="border-b border-slate-800 pb-5">
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
          <span>Starred & Saved Assets</span>
        </h1>
        <p className="text-xs text-slate-400">
          Bookmarked prompts, presentations, research reports, and image generations
        </p>
      </div>

      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-12 text-center space-y-3">
        <Star className="w-12 h-12 text-amber-400/50 mx-auto" />
        <h2 className="text-sm font-bold text-slate-200">No Starred Items Yet</h2>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Star any chat message, generated slide deck, image, or research report to bookmark it here for instant access.
        </p>
      </div>
    </div>
  );
};
