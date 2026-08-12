import React from "react";

interface AqenixLoaderProps {
  size?: "sm" | "md" | "lg";
  label?: string;
  sublabel?: string;
}

export function AqenixLoader({ size = "md", label, sublabel }: AqenixLoaderProps) {
  const sizeMap = {
    sm: { core: "w-8 h-8", font: "text-xs", textMargin: "mt-2" },
    md: { core: "w-14 h-14", font: "text-sm", textMargin: "mt-4" },
    lg: { core: "w-20 h-20", font: "text-base", textMargin: "mt-6" },
  };

  const currentSize = sizeMap[size];

  return (
    <div className="flex flex-col items-center justify-center p-4">
      {/* AI Core Container */}
      <div className={`relative ${currentSize.core} flex items-center justify-center`}>
        {/* Outer Red Glowing Core Ring */}
        <div className="absolute inset-0 rounded-full border border-red-500/30 animate-ping opacity-30" />
        <div className="absolute inset-1 rounded-full border border-red-500/50 aqenix-glow-red" />

        {/* Central "A" Core Symbol */}
        <div className="w-1/2 h-1/2 bg-black rounded-full border border-red-500 flex items-center justify-center shadow-inner z-10">
          <span className="font-orbitron font-extrabold text-white text-xs sm:text-sm tracking-tighter text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]">
            A
          </span>
        </div>

        {/* Orbiting Points */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#ffffff] animate-orbit-1" />
          <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444] animate-orbit-2" />
          <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_#ffffff] animate-orbit-3" />
        </div>
      </div>

      {/* Label & Sublabel */}
      {label && (
        <div className={`${currentSize.textMargin} text-center space-y-1`}>
          <p className="font-orbitron text-xs sm:text-sm font-bold tracking-widest text-red-500 uppercase animate-pulse">
            {label}
          </p>
          {sublabel && (
            <p className="font-mono text-[11px] text-slate-400">
              {sublabel}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
