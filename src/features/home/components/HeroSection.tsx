"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative z-20 max-w-7xl mx-auto px-6 pt-0 pb-16 sm:pt-2 sm:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[580px]">
        {/* Left Column: Hero Text & CTAs */}
        <div className="lg:col-span-6 text-left z-10">

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-[1.08] mb-6"
          >
            Electrical Evolution{" "}
            <span className="text-purple-400 drop-shadow-[0_0_25px_rgba(168,85,247,0.8)]">
              2.0
            </span>
            <span className="text-purple-300"> is here.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-zinc-400 font-normal leading-relaxed mb-8 max-w-xl"
          >
            The premier academic and competitive portal for electrical engineers.
            Interactive lab simulators, high-yield GATE formula compendiums, verified
            hardware schematics, and oral viva mastery.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="#curriculum"
              className="px-8 py-3.5 rounded-xl liquid-glass-btn text-white font-semibold text-sm flex items-center gap-2 transition-all duration-300 shadow-[0_8px_25px_rgba(168,85,247,0.5)]"
            >
              <span>Explore Curriculum</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="#pricing"
              className="px-8 py-3.5 rounded-xl liquid-glass text-purple-300 hover:text-white font-semibold text-sm transition-all duration-300 flex items-center gap-2"
            >
              <span>Membership Plans (₹120/yr)</span>
            </Link>
          </motion.div>
        </div>

        {/* Right Column: Seamless 3D Model with no boundary edges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-6 relative w-full h-[580px] sm:h-[680px] md:h-[750px] flex items-center justify-center overflow-visible"
        >
          {/* Ambient glow behind model */}
          <div className="absolute inset-0 bg-purple-600/20 blur-[130px] pointer-events-none rounded-full" />

          {/* 3D Canvas showing complete circuit without edge cut-offs */}
          <div className="relative w-full h-full select-none">
            <iframe
              src="/3dmodel/motherboard.html"
              title="EEvolution 3D Motherboard Circuit"
              className="w-full h-full border-0 bg-transparent"
              allow="accelerometer; autoplay; encrypted-media; gyroscope"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
