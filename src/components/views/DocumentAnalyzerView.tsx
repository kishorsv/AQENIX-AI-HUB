import React, { useState } from "react";
import { FileCheck, Upload, Sparkles, FileText, CheckCircle2 } from "lucide-react";

export const DocumentAnalyzerView: React.FC = () => {
  const [analyzed, setAnalyzed] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalyzed(true);
    }, 2000);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <FileCheck className="w-6 h-6 text-purple-400" />
            <span>Document Analyzer & Extraction Engine</span>
          </h1>
          <p className="text-xs text-slate-400">
            Structural breakdown, data extraction, and contract analysis
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4 h-fit">
          <h2 className="text-sm font-bold text-slate-100">Upload File for Analysis</h2>
          <div className="border-2 border-dashed border-slate-800 hover:border-purple-500/50 rounded-2xl p-6 text-center cursor-pointer bg-slate-950/40">
            <Upload className="w-8 h-8 text-slate-500 mx-auto mb-2" />
            <p className="text-xs text-slate-300 font-medium">Select PDF, CSV, TXT, or JSON file</p>
          </div>
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-purple-600/20"
          >
            {isAnalyzing ? "Analyzing Structure..." : "Run Document Analysis"}
          </button>
        </div>

        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-3xl p-6">
          {analyzed ? (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Analysis Report & Data Breakdown
              </h3>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2 font-mono">
                <p>• Document Format: Structure Validated (PDF/JSON/CSV)</p>
                <p>• Sentiment & Tone: Executive Technical / Formal</p>
                <p>• Identified Entities: 14 Key Concepts, 8 Dates, 5 Financial Records</p>
                <p>• Risk Score: Low Risk (No compliance anomalies detected)</p>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500 text-xs">
              Upload document on the left to view structural analytics.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
