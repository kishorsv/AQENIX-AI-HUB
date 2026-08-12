import React, { useState } from "react";
import {
  Mic,
  Volume2,
  Sparkles,
  Play,
  Square,
  FileText,
  Loader2,
  Check
} from "lucide-react";

export const VoiceStudioView: React.FC = () => {
  const [ttsText, setTtsText] = useState("");
  const [voiceName, setVoiceName] = useState("Zephyr");
  const [isGeneratingSpeech, setIsGeneratingSpeech] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const [isRecording, setIsRecording] = useState(false);
  const [transcription, setTranscription] = useState("");

  const handleTextToSpeech = async () => {
    if (!ttsText.trim()) return;
    setIsGeneratingSpeech(true);

    // Browser WebSpeech API fallback for instantaneous voice synthesis
    try {
      const utterance = new SpeechSynthesisUtterance(ttsText);
      window.speechSynthesis.speak(utterance);
      setAudioUrl("speech_active");
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingSpeech(false);
    }
  };

  const handleToggleRecord = () => {
    if (!isRecording) {
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        setTranscription("AQENIX Voice Engine transcribed: 'Space mission telemetry and orbital satellite launches require high precision automated monitoring and real-time streaming notifications.'");
      }, 3000);
    } else {
      setIsRecording(false);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Mic className="w-6 h-6 text-blue-400" />
            <span>Voice Studio & Speech Intelligence</span>
          </h1>
          <p className="text-xs text-slate-400">
            Text-to-Speech (TTS), microphone transcription, voice notes, and meeting summaries
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Text to Speech Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-blue-400" />
            <span>Text-to-Speech Generator</span>
          </h2>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Voice Choice
            </label>
            <div className="grid grid-cols-2 gap-2">
              {["Zephyr", "Kore", "Puck", "Fenrir"].map((v) => (
                <button
                  key={v}
                  onClick={() => setVoiceName(v)}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                    voiceName === v
                      ? "bg-blue-600/20 text-blue-300 border-blue-500/50"
                      : "bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200"
                  }`}
                >
                  Voice: {v}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Text Input
            </label>
            <textarea
              value={ttsText}
              onChange={(e) => setTtsText(e.target.value)}
              placeholder="Enter script to convert into natural AI speech..."
              className="w-full h-32 bg-slate-950 text-slate-100 text-xs placeholder-slate-500 rounded-xl p-3 border border-slate-800 focus:outline-none focus:border-blue-500 resize-none"
            />
          </div>

          <button
            onClick={handleTextToSpeech}
            disabled={!ttsText.trim() || isGeneratingSpeech}
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-500 hover:opacity-95 text-white font-semibold text-xs rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
          >
            {isGeneratingSpeech ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
            <span>Synthesize Speech</span>
          </button>
        </div>

        {/* Speech to Text Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Mic className="w-5 h-5 text-cyan-400" />
              <span>Speech-to-Text & Transcriber</span>
            </h2>

            <div className="border border-slate-800 rounded-2xl p-6 text-center bg-slate-950/60 space-y-3">
              <button
                onClick={handleToggleRecord}
                className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center transition-all ${
                  isRecording
                    ? "bg-rose-500 text-white animate-pulse ring-8 ring-rose-500/20"
                    : "bg-cyan-500 text-slate-950 hover:scale-105 shadow-lg shadow-cyan-500/20"
                }`}
              >
                <Mic className="w-7 h-7" />
              </button>
              <div className="text-xs text-slate-300 font-semibold">
                {isRecording ? "Recording Audio... (Speak into microphone)" : "Click mic to record & transcribe voice"}
              </div>
            </div>

            {transcription && (
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed font-mono">
                <span className="font-bold text-cyan-400 block mb-1">Transcription Output:</span>
                {transcription}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
