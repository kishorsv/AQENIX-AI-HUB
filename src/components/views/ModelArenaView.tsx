import React, { useState } from "react";
import {
  Swords,
  Sparkles,
  Zap,
  CheckCircle2,
  Copy,
  ThumbsUp,
  Cpu,
  RefreshCw,
  Clock,
  Coins
} from "lucide-react";

interface ModelOutput {
  modelId: string;
  name: string;
  provider: string;
  badge: string;
  response: string;
  timeMs: number;
  tokensUsed: number;
  cost: string;
}

export const ModelArenaView: React.FC = () => {
  const [prompt, setPrompt] = useState("Explain the architecture of Transformer Neural Networks and why multi-head attention overcomes RNN bottleneck limits.");
  const [isComparing, setIsComparing] = useState(false);
  const [outputs, setOutputs] = useState<ModelOutput[]>([
    {
      modelId: "gemini-2.5-flash",
      name: "Gemini 2.5 Flash",
      provider: "Google DeepMind",
      badge: "Ultra Fast & Multimodal",
      response:
        "Transformer architectures replace sequential recurrence with parallel self-attention mechanisms. Multi-Head Attention allows the model to jointly attend to information from different representation subspaces at different positions, overcoming RNN gradient degradation and sequential throughput bottlenecks.",
      timeMs: 420,
      tokensUsed: 148,
      cost: "$0.0001"
    },
    {
      modelId: "claude-3-5",
      name: "Claude 3.5 Sonnet",
      provider: "Anthropic",
      badge: "Deep Reasoning & Code",
      response:
        "RNNs process tokens sequentially (O(N) time complexity per step), creating a computational bottleneck during long-context training. Transformers compute self-attention matrix Q, K, V in O(1) parallel steps, allowing gradients to flow directly across arbitrary token distances via QK^T / sqrt(d_k).",
      timeMs: 680,
      tokensUsed: 162,
      cost: "$0.0004"
    },
    {
      modelId: "gpt-4o",
      name: "GPT-4o Omniplex",
      provider: "OpenAI",
      badge: "Multimodal Generalist",
      response:
        "Key advantage of Multi-Head Attention:\n1. Parallelizable Matrix Operations during backpropagation.\n2. Captures positional dependencies without vanishing gradients.\n3. Scalable context lengths with linear key-value cache optimizations.",
      timeMs: 510,
      tokensUsed: 135,
      cost: "$0.0005"
    }
  ]);

  const [winnerId, setWinnerId] = useState<string | null>(null);

  const handleRunArena = () => {
    if (!prompt.trim()) return;
    setIsComparing(true);
    setWinnerId(null);

    setTimeout(() => {
      setOutputs([
        {
          modelId: "gemini-2.5-flash",
          name: "Gemini 2.5 Flash",
          provider: "Google DeepMind",
          badge: "Ultra Fast & Multimodal",
          response: `[Gemini Output for: "${prompt}"]\n\nTransformers process entire token sequences simultaneously using scaled dot-product attention: Attention(Q,K,V) = softmax(QK^T / sqrt(d_k))V. Multi-head splitting enables distinct latent representation subspaces.`,
          timeMs: 380,
          tokensUsed: 180,
          cost: "$0.0001"
        },
        {
          modelId: "claude-3-5",
          name: "Claude 3.5 Sonnet",
          provider: "Anthropic",
          badge: "Deep Reasoning & Code",
          response: `[Claude Output for: "${prompt}"]\n\nUnlike RNNs that suffer from exploding/vanishing gradients across time-steps, Transformers utilize residual connections and layer normalization with multi-headed attention for direct global token interaction.`,
          timeMs: 620,
          tokensUsed: 210,
          cost: "$0.0004"
        },
        {
          modelId: "gpt-4o",
          name: "GPT-4o Omniplex",
          provider: "OpenAI",
          badge: "Multimodal Generalist",
          response: `[GPT-4o Output for: "${prompt}"]\n\nComprehensive Breakdown:\n- Parallelism: No sequential hidden state dependancies.\n- Expressiveness: Multiple heads capture syntax, semantics, and reference relationships independently.`,
          timeMs: 490,
          tokensUsed: 195,
          cost: "$0.0005"
        }
      ]);
      setIsComparing(false);
    }, 1500);
  };

  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30">
              <Swords className="w-5 h-5" />
            </div>
            <h1 className="font-orbitron font-extrabold text-2xl text-white tracking-wide">
              AI MODEL ARENA
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Benchmark Gemini 2.5, Claude 3.5, GPT-4o side-by-side with latency, token usage, and response quality scoring.
          </p>
        </div>
      </div>

      {/* Prompt Input Control Area */}
      <div className="aqenix-glass-card p-6 rounded-3xl space-y-4">
        <label className="text-xs font-mono font-bold text-white uppercase flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-red-400" /> Enter Arena Benchmark Prompt
        </label>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={3}
          className="w-full bg-black/60 border border-white/10 rounded-2xl p-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/30 font-sans"
        />

        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-slate-400 font-mono">
            3 Models Ready for Parallel Execution
          </span>

          <button
            onClick={handleRunArena}
            disabled={isComparing || !prompt.trim()}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-black hover:from-red-500 hover:to-red-700 text-white font-orbitron font-bold text-xs tracking-wider transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)] flex items-center gap-2"
          >
            {isComparing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-red-400" />
                <span>Running Arena...</span>
              </>
            ) : (
              <>
                <Swords className="w-4 h-4 text-red-400" />
                <span>[ Battle Models ]</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Arena Side-by-Side Model Outputs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {outputs.map((out) => {
          const isWinner = winnerId === out.modelId;
          return (
            <div
              key={out.modelId}
              className={`aqenix-glass-card rounded-2xl p-5 flex flex-col justify-between space-y-4 transition-all duration-300 relative ${
                isWinner ? "border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.4)]" : ""
              }`}
            >
              <div>
                {/* Model Badge */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                  <div>
                    <h3 className="font-orbitron font-bold text-sm text-white flex items-center gap-1.5">
                      <Cpu className="w-4 h-4 text-red-400" />
                      {out.name}
                    </h3>
                    <p className="text-[10px] font-mono text-slate-400">{out.provider}</p>
                  </div>
                  <span className="text-[10px] font-mono bg-red-950/80 text-red-400 border border-red-500/40 px-2 py-0.5 rounded-full">
                    {out.badge}
                  </span>
                </div>

                {/* Response Text */}
                <p className="text-xs text-slate-300 leading-relaxed font-sans whitespace-pre-wrap">
                  {out.response}
                </p>
              </div>

              {/* Performance Metrics & Voting */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono bg-black/60 p-2.5 rounded-xl border border-white/5">
                  <div>
                    <span className="text-slate-500 block">Latency</span>
                    <span className="text-white font-bold flex items-center justify-center gap-0.5">
                      <Clock className="w-2.5 h-2.5 text-red-400" /> {out.timeMs}ms
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Tokens</span>
                    <span className="text-white font-bold">{out.tokensUsed}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Cost</span>
                    <span className="text-white font-bold flex items-center justify-center gap-0.5">
                      <Coins className="w-2.5 h-2.5 text-amber-400" /> {out.cost}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <button
                    onClick={() => navigator.clipboard.writeText(out.response)}
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                  >
                    <Copy className="w-3.5 h-3.5" /> Copy Output
                  </button>

                  <button
                    onClick={() => setWinnerId(out.modelId)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold flex items-center gap-1 transition-all ${
                      isWinner
                        ? "bg-red-600 text-white"
                        : "bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10"
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{isWinner ? "Winner Choice!" : "Vote Best"}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
