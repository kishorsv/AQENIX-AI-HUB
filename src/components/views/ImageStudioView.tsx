import React, { useState, useEffect } from "react";
import { ImageGenerationItem } from "../../types";
import { recordRecentAccess } from "../../lib/recentFilesService";
import { recordSearchQuery } from "../../lib/searchHistoryService";
import {
  Image as ImageIcon,
  Sparkles,
  Download,
  Wand2,
  Maximize2,
  Ratio,
  Loader2,
  Layers,
  History
} from "lucide-react";

interface ImageStudioViewProps {
  images: ImageGenerationItem[];
  activeProjectId?: string;
}

export const ImageStudioView: React.FC<ImageStudioViewProps> = ({ images: initialImages, activeProjectId }) => {
  const [images, setImages] = useState<ImageGenerationItem[]>(initialImages);
  const [prompt, setPrompt] = useState("");
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [imageSize, setImageSize] = useState("1K");
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedImage, setSelectedImage] = useState<ImageGenerationItem | null>(initialImages[0] || null);

  useEffect(() => {
    const handleOpenItem = (e: Event) => {
      const ev = e as CustomEvent<{ id: string; type?: string }>;
      if (ev.detail?.id) {
        const found = images.find((i) => i.id === ev.detail.id);
        if (found) {
          setSelectedImage(found);
        }
      }
    };

    const handleApplySearch = (e: Event) => {
      const ev = e as CustomEvent<{ query: string; section?: string }>;
      if (ev.detail?.query && (ev.detail.section === "image" || !ev.detail.section)) {
        setPrompt(ev.detail.query);
      }
    };

    window.addEventListener("aqenix-open-item", handleOpenItem);
    window.addEventListener("aqenix-apply-search-query", handleApplySearch);
    return () => {
      window.removeEventListener("aqenix-open-item", handleOpenItem);
      window.removeEventListener("aqenix-apply-search-query", handleApplySearch);
    };
  }, [images]);

  useEffect(() => {
    if (selectedImage) {
      recordRecentAccess({
        id: selectedImage.id,
        title: selectedImage.prompt,
        type: "image",
        section: "image",
        subtitle: `${selectedImage.aspectRatio} Image Artwork`,
        projectId: selectedImage.projectId,
      });
    }
  }, [selectedImage]);

  const aspectRatios = [
    { label: "Square (1:1)", value: "1:1" },
    { label: "Landscape (16:9)", value: "16:9" },
    { label: "Portrait (9:16)", value: "9:16" },
    { label: "Standard (4:3)", value: "4:3" },
    { label: "Vertical (3:4)", value: "3:4" },
  ];

  const handleEnhancePrompt = () => {
    if (!prompt.trim()) return;
    setPrompt((prev) => `Ultra HD high resolution masterpiece, cinematic lighting, 8k render, octane render: ${prev}`);
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;

    recordSearchQuery(prompt, "image", "Image Studio");
    setIsGenerating(true);
    try {
      const res = await fetch("/api/ai/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          aspectRatio,
          imageSize,
          projectId: activeProjectId,
        }),
      });

      const data = await res.json();
      setImages([data, ...images]);
      setSelectedImage(data);
    } catch (err) {
      console.error("Image generation error:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = (imgUrl: string, title: string) => {
    const a = document.createElement("a");
    a.href = imgUrl;
    a.download = `${title.slice(0, 20).replace(/\s+/g, "_")}.png`;
    a.click();
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Studio Banner Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <ImageIcon className="w-6 h-6 text-indigo-400" />
            <span>Image Generation & Editing Studio</span>
          </h1>
          <p className="text-xs text-slate-400">
            Powered by Gemini Image Models (gemini-3.1-flash-lite-image & gemini-3.1-flash-image)
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Control Panel */}
        <div className="space-y-6 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 h-fit">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Image Prompt
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your desired artwork, photo, or diagram in detail..."
              className="w-full h-32 bg-slate-950 text-slate-100 text-xs placeholder-slate-500 rounded-xl p-3 border border-slate-800 focus:outline-none focus:border-indigo-500 resize-none"
            />
            <button
              onClick={handleEnhancePrompt}
              className="text-[11px] font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-mono"
            >
              <Wand2 className="w-3 h-3" /> Enhance Prompt with AI
            </button>
          </div>

          {/* Aspect Ratio Picker */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono flex items-center gap-1">
              <Ratio className="w-3.5 h-3.5 text-indigo-400" /> Aspect Ratio
            </label>
            <div className="grid grid-cols-2 gap-2">
              {aspectRatios.map((ar) => (
                <button
                  key={ar.value}
                  onClick={() => setAspectRatio(ar.value)}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                    aspectRatio === ar.value
                      ? "bg-indigo-600/20 text-indigo-300 border-indigo-500/50"
                      : "bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200"
                  }`}
                >
                  {ar.label}
                </button>
              ))}
            </div>
          </div>

          {/* Image Resolution Size */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Resolution
            </label>
            <div className="flex gap-2">
              {["512px", "1K", "2K", "4K"].map((sz) => (
                <button
                  key={sz}
                  onClick={() => setImageSize(sz)}
                  className={`flex-1 py-1.5 text-xs font-mono font-semibold rounded-lg border transition-all ${
                    imageSize === sz
                      ? "bg-indigo-600/20 text-indigo-300 border-indigo-500"
                      : "bg-slate-950 text-slate-400 border-slate-800"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-95 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Rendering Artwork...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Image Asset</span>
              </>
            )}
          </button>
        </div>

        {/* Right Stage & History Gallery */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Stage Preview */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 min-h-[420px] flex flex-col items-center justify-center relative overflow-hidden group">
            {selectedImage ? (
              <div className="w-full flex flex-col items-center space-y-4">
                <img
                  src={selectedImage.imageUrl}
                  alt={selectedImage.prompt}
                  className="max-h-[380px] rounded-2xl object-contain border border-slate-800 shadow-2xl"
                />
                <div className="w-full flex items-center justify-between text-xs text-slate-300 bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                  <div className="truncate max-w-md">
                    <span className="font-semibold text-indigo-400 font-mono">Prompt: </span>
                    <span>{selectedImage.prompt}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded font-mono">
                      {selectedImage.aspectRatio}
                    </span>
                    <button
                      onClick={() => handleDownload(selectedImage.imageUrl, selectedImage.prompt)}
                      className="p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold flex items-center gap-1 transition-all"
                    >
                      <Download className="w-3 h-3" /> Export
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-2 text-slate-500">
                <ImageIcon className="w-12 h-12 mx-auto stroke-1 text-slate-600" />
                <p className="text-xs">No image selected. Describe your prompt on the left to render.</p>
              </div>
            )}
          </div>

          {/* History Gallery Grid */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono flex items-center gap-1">
              <History className="w-3.5 h-3.5" /> Generation History
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {images.map((img) => (
                <div
                  key={img.id}
                  onClick={() => setSelectedImage(img)}
                  className={`aspect-square rounded-xl overflow-hidden border cursor-pointer relative group transition-all ${
                    selectedImage?.id === img.id
                      ? "border-indigo-500 ring-2 ring-indigo-500/40"
                      : "border-slate-800 opacity-80 hover:opacity-100"
                  }`}
                >
                  <img src={img.imageUrl} alt={img.prompt} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity p-2 flex flex-col justify-between">
                    <span className="text-[9px] text-white font-mono bg-slate-900/80 px-1.5 py-0.5 rounded w-fit">
                      {img.aspectRatio}
                    </span>
                    <p className="text-[10px] text-slate-200 line-clamp-2">{img.prompt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
