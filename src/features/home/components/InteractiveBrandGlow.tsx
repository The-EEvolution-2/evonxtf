"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function InteractiveBrandGlow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const springConfig = { damping: 30, stiffness: 220 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    containerRef.current.style.setProperty("--mouse-x", `${x}px`);
    containerRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    containerRef.current.style.setProperty("--mouse-x", `${x}px`);
    containerRef.current.style.setProperty("--mouse-y", `${y}px`);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[260px] sm:h-[340px] md:h-[420px] overflow-hidden flex items-center justify-center select-none bg-gradient-to-b from-[#09090b] to-black cursor-crosshair"
    >
      {/* Interactive mouse spotlight glow in purple */}
      <motion.div
        className="pointer-events-none absolute w-[420px] h-[420px] rounded-full blur-[90px] transition-opacity duration-300"
        style={{
          left: smoothX,
          top: smoothY,
          translateX: "-50%",
          translateY: "-50%",
          background:
            "radial-gradient(circle, rgba(168, 85, 247, 0.45) 0%, rgba(147, 51, 234, 0.2) 40%, transparent 70%)",
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Layer 1: Base Dark Matte Typography */}
      <div
        className="text-[14vw] font-black tracking-tight leading-none text-zinc-900/60 uppercase select-none pointer-events-none"
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        EEVOLUTION
      </div>

      {/* Layer 2: Glowing outline revealed strictly within the circular mouse radius */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          maskImage:
            "radial-gradient(260px circle at var(--mouse-x, -1000px) var(--mouse-y, -1000px), black 0%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(260px circle at var(--mouse-x, -1000px) var(--mouse-y, -1000px), black 0%, transparent 100%)",
        }}
      >
        <span
          className="text-[14vw] font-black tracking-tight leading-none uppercase text-transparent select-none"
          style={{
            fontFamily: "var(--font-poppins), sans-serif",
            WebkitTextStroke: "2px #c084fc",
            filter:
              "drop-shadow(0 0 25px rgba(168, 85, 247, 0.9)) drop-shadow(0 0 50px rgba(147, 51, 234, 0.6))",
          }}
        >
          EEVOLUTION
        </span>
      </div>

      {/* Subtle bottom line separator above footer */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-900/40 to-transparent" />
    </section>
  );
}
