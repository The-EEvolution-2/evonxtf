"use client";

import { useState } from "react";
import { Sparkles, Maximize2 } from "lucide-react";

export function Circuit3DViewer() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative w-full max-w-5xl mx-auto mt-12 mb-6">
      {/* Liquid Glass outer container with glowing purple border */}
      <div className="relative rounded-3xl liquid-glass !border-purple-500/40 shadow-[0_0_50px_rgba(168,85,247,0.3)] overflow-hidden">
        {/* Top Control Bar with Liquid Glass */}
        <div className="relative z-10 flex items-center justify-between px-6 py-3.5 border-b border-purple-500/20 bg-black/40 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse shadow-[0_0_8px_#a855f7]" />
            <span className="text-xs font-mono uppercase tracking-wider text-purple-300">
              Interactive 3D PCB Architecture
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
            <span>Drag to rotate · Scroll to zoom</span>
          </div>
        </div>

        {/* 3D Canvas Frame */}
        <div className="relative w-full h-[420px] sm:h-[500px] md:h-[560px] bg-black">
          {!isLoaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black z-10">
              <div className="w-8 h-8 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
              <p className="text-xs font-mono text-purple-300">Initializing 3D Circuit Engine...</p>
            </div>
          )}

          <iframe
            src="/3dmodel/motherboard.html"
            title="EEvolution 3D Motherboard"
            className="w-full h-full border-0"
            onLoad={() => setIsLoaded(true)}
            allow="accelerometer; autoplay; encrypted-media; gyroscope"
          />

          {/* Vignette fade around edges so it blends into the page */}
          <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.8)]" />
        </div>
      </div>
    </div>
  );
}
