"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export function AboutHero() {
  return (
    <section className="relative z-20 max-w-5xl mx-auto px-6 pt-12 pb-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-purple-950/60 border border-purple-500/40 text-purple-300 text-xs font-mono uppercase tracking-widest mb-4"
      >
        <Zap className="w-3.5 h-3.5 text-purple-400" />
        <span>Pioneering EE Higher Education</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6"
      >
        Built for the Next Generation of{" "}
        <span className="text-purple-400">
          Electrical Engineers
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="text-zinc-400 text-base sm:text-xl leading-relaxed max-w-3xl mx-auto"
      >
        EEVOLUTION bridges the gap between traditional textbook theory and real-world electrical engineering. From complex electromagnetic fields to modern power grids and electric propulsion.
      </motion.p>
    </section>
  );
}
