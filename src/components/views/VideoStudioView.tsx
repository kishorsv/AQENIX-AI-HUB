import React, { useState } from "react";
import {
  Video,
  Sparkles,
  Play,
  Download,
  Film,
  Loader2,
  FileVideo,
  Layers
} from "lucide-react";

export const VideoStudioView: React.FC = () => {
  const [prompt, setPrompt] = useState("");
  const [aspectRatio, setAspectRatio] = useState("16:9");
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoStatus, setVideoStatus] = useState<string | null>(null);

  const handleGenerateVideo = async () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    setVideoStatus("Initializing Veo 3.1 video operation...");

    setTimeout(() => {
      setVideoStatus("Synthesizing keyframes & temporal motion vectors...");
    }, 2000);

    setTimeout(() => {
      setVideoStatus("Rendering 1080p video stream...");
    }, 4000);

    setTimeout(() => {
      setIsGenerating(false);
      setVideoStatus("COMPLETED");
    }, 6000);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Video className="w-6 h-6 text-violet-400" />
            <span>Video Studio & Veo Generator</span>
          </h1>
          <p className="text-xs text-slate-400">
            Veo 3.1 video generation architecture (veo-3.1-lite-generate-preview & veo-3.1-generate-preview)
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Controls */}
        <div className="space-y-6 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 h-fit">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Video Scene Prompt
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. 'Cinematic 4K shot of a futuristic space station orbiting earth with glowing cyan thrusters, smooth motion'"
              className="w-full h-32 bg-slate-950 text-slate-100 text-xs placeholder-slate-500 rounded-xl p-3 border border-slate-800 focus:outline-none focus:border-violet-500 resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Aspect Ratio
            </label>
            <div className="flex gap-2">
              {[
                { label: "16:9 Landscape", val: "16:9" },
                { label: "9:16 Portrait", val: "9:16" },
              ].map((ar) => (
                <button
                  key={ar.val}
                  onClick={() => setAspectRatio(ar.val)}
                  className={`flex-1 py-2 text-xs font-medium rounded-xl border transition-all ${
                    aspectRatio === ar.val
                      ? "bg-violet-600/20 text-violet-300 border-violet-500/50"
                      : "bg-slate-950 text-slate-400 border-slate-800"
                  }`}
                >
                  {ar.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerateVideo}
            disabled={!prompt.trim() || isGenerating}
            className="w-full py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:opacity-95 text-white font-semibold text-xs rounded-xl shadow-lg shadow-violet-600/20 flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating Video...</span>
              </>
            ) : (
              <>
                <Film className="w-4 h-4" />
                <span>Generate Video</span>
              </>
            )}
          </button>
        </div>

        {/* Video Preview Stage */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 min-h-[420px] flex flex-col items-center justify-center text-center relative overflow-hidden">
            {isGenerating ? (
              <div className="space-y-4">
                <Loader2 className="w-10 h-10 text-violet-400 animate-spin mx-auto" />
                <p className="text-xs font-mono text-violet-300">{videoStatus}</p>
                <p className="text-[10px] text-slate-500">Video generation typically takes 15-30s in production</p>
              </div>
            ) : videoStatus === "COMPLETED" ? (
              <div className="w-full space-y-4">
                <div className="w-full aspect-video rounded-2xl bg-slate-950 border border-violet-500/30 flex items-center justify-center relative overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80"
                    alt="Rendered Video Frame"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center">
                    <button className="w-16 h-16 rounded-full bg-violet-600/90 text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 fill-white ml-1" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span className="font-mono text-violet-400">Veo 3.1 1080p ({aspectRatio})</span>
                  <button className="px-3 py-1.5 bg-violet-600 text-white rounded-lg font-semibold flex items-center gap-1">
                    <Download className="w-3.5 h-3.5" /> Export MP4
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2 text-slate-500">
                <FileVideo className="w-12 h-12 stroke-1 mx-auto text-slate-600" />
                <p className="text-xs">Describe your scene to generate video with Veo 3.1</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
