"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export function NormalPlanCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative p-8 sm:p-10 rounded-2xl liquid-glass flex flex-col justify-between"
    >
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
            Normal Plan
          </h3>
        </div>
        <p className="text-xs text-zinc-300 mb-6">
          Essential academic kit for semester revision and lecture exam preparations.
        </p>

        <div className="flex items-baseline gap-2 mb-8">
          <span className="text-5xl font-black text-white">₹120</span>
          <span className="text-sm font-medium text-zinc-400">/ year</span>
        </div>

        <div className="space-y-4 mb-10">
          {[
            "Full Academic Semester Notes (PDF)",
            "Exam Revision Cheat Sheets & Formulas",
            "Practice Sets Solution (Core Subjects)",
            "Complete Lab Reports & Formats",
            "Top 50 Viva Questions & Answers",
          ].map((feat, i) => (
            <div key={i} className="flex items-center gap-3 text-sm text-zinc-200">
              <div className="w-5 h-5 rounded-md bg-purple-950/80 border border-purple-500/50 flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 text-purple-300" />
              </div>
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      <button className="w-full py-4 rounded-xl liquid-glass text-purple-200 hover:text-white font-semibold text-sm transition-all duration-200 cursor-pointer">
        Select Normal (₹120 / year)
      </button>
    </motion.div>
  );
}
