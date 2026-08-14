import React, { useState, useEffect } from "react";
import { jsPDF } from "jspdf";
import { PdfDocument } from "../../types";
import { recordRecentAccess } from "../../lib/recentFilesService";
import { recordSearchQuery } from "../../lib/searchHistoryService";
import {
  FileText,
  Sparkles,
  Download,
  Upload,
  Search,
  Bot,
  Loader2,
  CheckCircle2,
  FileCheck
} from "lucide-react";

interface PdfStudioViewProps {
  documents: PdfDocument[];
  activeProjectId?: string;
}

export const PdfStudioView: React.FC<PdfStudioViewProps> = ({ documents: initialDocs, activeProjectId }) => {
  const [documents, setDocuments] = useState<PdfDocument[]>(initialDocs);
  const [selectedDoc, setSelectedDoc] = useState<PdfDocument | null>(initialDocs[0] || null);
  const [prompt, setPrompt] = useState("");
  const [qaQuery, setQaQuery] = useState("");
  const [qaAnswer, setQaAnswer] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAsking, setIsAsking] = useState(false);

  useEffect(() => {
    const handleOpenItem = (e: Event) => {
      const ev = e as CustomEvent<{ id: string; type?: string }>;
      if (ev.detail?.id) {
        const found = documents.find((d) => d.id === ev.detail.id);
        if (found) {
          setSelectedDoc(found);
        }
      }
    };

    const handleApplySearch = (e: Event) => {
      const ev = e as CustomEvent<{ query: string; section?: string }>;
      if (ev.detail?.query && (ev.detail.section === "pdf" || !ev.detail.section)) {
        setPrompt(ev.detail.query);
        setQaQuery(ev.detail.query);
      }
    };

    window.addEventListener("aqenix-open-item", handleOpenItem);
    window.addEventListener("aqenix-apply-search-query", handleApplySearch);
    return () => {
      window.removeEventListener("aqenix-open-item", handleOpenItem);
      window.removeEventListener("aqenix-apply-search-query", handleApplySearch);
    };
  }, [documents]);

  useEffect(() => {
    if (selectedDoc) {
      recordRecentAccess({
        id: selectedDoc.id,
        title: selectedDoc.title,
        type: "pdf",
        section: "pdf",
        subtitle: `PDF Document • ${selectedDoc.pageCount || 1} pages`,
        projectId: selectedDoc.projectId,
      });
    }
  }, [selectedDoc]);

  const handleGenerateDocument = async () => {
    if (!prompt.trim() || isGenerating) return;

    recordSearchQuery(prompt, "pdf", "PDF Studio");
    setIsGenerating(true);
    try {
      const res = await fetch("/api/pdf/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: prompt.slice(0, 30).trim() || "Technical Brief",
          subtitle: `Automated AI generated document on "${prompt}"`,
          author: "AQENIX AI Engine",
          sections: [
            {
              title: "Executive Summary",
              content: `This technical brief synthesizes key architectural considerations regarding "${prompt}". The analysis outlines strategic objectives, technology readiness, operational requirements, and global scalability.`
            },
            {
              title: "Core Analysis & Milestones",
              content: `1. System Integrity: High-performance data pipelines with sub-100ms latency.\n2. Model Routing: Universal gateway supporting multi-provider fallback.\n3. Security & Compliance: Server-side API key protection with strictly enforced RBAC policies.`
            },
            {
              title: "Strategic Recommendations",
              content: `Continue phased deployment, monitor real-time provider latencies, and automate continuous testing across all AI gateway endpoints.`
            }
          ],
          projectId: activeProjectId,
        }),
      });

      const data = await res.json();
      const newDoc: PdfDocument = {
        id: data.id || `doc_${Date.now()}`,
        title: `${data.title || prompt.slice(0, 25)}.pdf`,
        summary: data.summary || `Automated executive breakdown for topic: "${prompt}"`,
        content: `PDF Title: ${data.title}\n\n${data.summary}\n\n` +
          "1. EXECUTIVE OVERVIEW\n" +
          `Analysis on "${prompt}" indicates strong operational alignment.\n\n` +
          "2. KEY MILESTONES\n" +
          "- Universal gateway routing enabled\n" +
          "- Sub-100ms vector retrieval\n" +
          "- Full PDF document download ready\n\n" +
          "3. DOWNLOAD READY\n" +
          "Click 'Export PDF' above or download the generated PDF Data URL.",
        createdAt: data.createdAt || new Date().toISOString(),
        pageCount: data.pageCount || 1,
        projectId: activeProjectId,
      };

      setDocuments([newDoc, ...documents]);
      setSelectedDoc(newDoc);
    } catch (err) {
      console.error("PDF generation error:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAskQuestion = async () => {
    if (!qaQuery.trim() || !selectedDoc || isAsking) return;

    setIsAsking(true);
    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: `Based on document "${selectedDoc.title}" with content:\n"${selectedDoc.content}"\n\nQuestion: ${qaQuery}`,
            },
          ],
        }),
      });

      const data = await res.json();
      setQaAnswer(data.text || "No response generated.");
    } catch (err) {
      console.error("PDF Q&A error:", err);
    } finally {
      setIsAsking(false);
    }
  };

  const handleExportPdf = (docItem: PdfDocument) => {
    const pdf = new jsPDF();
    pdf.setFontSize(18);
    pdf.text(docItem.title, 14, 20);
    pdf.setFontSize(10);
    pdf.text(`AQENIX AI PDF STUDIO - Generated: ${docItem.createdAt}`, 14, 28);
    pdf.setLineWidth(0.5);
    pdf.line(14, 32, 196, 32);

    pdf.setFontSize(11);
    const splitText = pdf.splitTextToSize(docItem.content, 180);
    pdf.text(splitText, 14, 40);

    pdf.save(docItem.title);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Studio Banner Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <FileText className="w-6 h-6 text-purple-400" />
            <span>PDF Studio & Document Intelligence</span>
          </h1>
          <p className="text-xs text-slate-400">
            Prompt-to-PDF generation, document summarization, extraction, and Q&A engine
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Creator & Upload Controls */}
        <div className="space-y-6">
          {/* Prompt to Document Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Prompt-to-PDF Document</span>
            </h2>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the PDF topic or requirements e.g. 'Space mission telemetry analysis with executive summary and key findings'"
              className="w-full h-28 bg-slate-950 text-slate-100 text-xs placeholder-slate-500 rounded-xl p-3 border border-slate-800 focus:outline-none focus:border-purple-500 resize-none"
            />
            <button
              onClick={handleGenerateDocument}
              disabled={!prompt.trim() || isGenerating}
              className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-95 text-white font-semibold text-xs rounded-xl shadow-lg shadow-purple-600/20 flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Drafting PDF Document...</span>
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4" />
                  <span>Generate PDF Document</span>
                </>
              )}
            </button>
          </div>

          {/* Upload PDF Card */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-3">
            <h2 className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Upload PDF or Doc
            </h2>
            <div className="border-2 border-dashed border-slate-800 hover:border-purple-500/50 rounded-2xl p-6 text-center cursor-pointer transition-colors bg-slate-950/40">
              <Upload className="w-8 h-8 text-slate-500 mx-auto mb-2" />
              <p className="text-xs text-slate-300 font-medium">Drag & drop PDF here, or click to browse</p>
              <p className="text-[10px] text-slate-500 mt-1">Supports PDF, DOCX, TXT up to 25MB</p>
            </div>
          </div>

          {/* Document List */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
              Saved Documents
            </h3>
            <div className="space-y-1">
              {documents.map((d) => (
                <div
                  key={d.id}
                  onClick={() => setSelectedDoc(d)}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                    selectedDoc?.id === d.id
                      ? "bg-purple-600/20 border-purple-500/50 text-slate-100"
                      : "bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-900"
                  }`}
                >
                  <div className="font-semibold text-xs text-slate-200 truncate">{d.title}</div>
                  <div className="text-[10px] text-slate-400 line-clamp-1">{d.summary}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Stage & Q&A Workspace */}
        <div className="lg:col-span-2 space-y-6">
          {selectedDoc ? (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-base font-bold text-slate-100">{selectedDoc.title}</h2>
                  <p className="text-xs text-slate-400">{selectedDoc.summary}</p>
                </div>
                <button
                  onClick={() => handleExportPdf(selectedDoc)}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-purple-600/20 flex items-center gap-2 transition-all"
                >
                  <Download className="w-4 h-4" /> Export PDF
                </button>
              </div>

              {/* Document Text Preview */}
              <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 text-xs text-slate-300 leading-relaxed min-h-[220px] max-h-[500px] overflow-y-auto custom-scrollbar font-mono whitespace-pre-wrap shadow-inner">
                {selectedDoc.content}
              </div>

              {/* PDF Q&A & Summarizer */}
              <div className="space-y-3 pt-4 border-t border-slate-800">
                <h3 className="text-xs font-semibold text-purple-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <Bot className="w-4 h-4" /> Ask Questions About This Document
                </h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={qaQuery}
                    onChange={(e) => setQaQuery(e.target.value)}
                    placeholder="Ask e.g. 'What are the main findings?' or 'Summarize page 2'"
                    className="flex-1 bg-slate-950 text-xs text-slate-100 placeholder-slate-500 rounded-xl px-3 py-2 border border-slate-800 focus:outline-none focus:border-purple-500"
                  />
                  <button
                    onClick={handleAskQuestion}
                    disabled={!qaQuery.trim() || isAsking}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs rounded-xl flex items-center gap-2 transition-all disabled:opacity-50"
                  >
                    {isAsking ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Ask AI"}
                  </button>
                </div>

                {qaAnswer && (
                  <div className="bg-purple-950/20 border border-purple-500/30 rounded-2xl p-4 text-xs text-slate-200">
                    <span className="font-bold text-purple-400 block mb-1">AI Answer:</span>
                    {qaAnswer}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-12 text-center text-slate-500 text-xs">
              Select or generate a document to view preview and ask questions.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
