"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export function PremiumPlanCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative p-8 sm:p-10 rounded-2xl liquid-glass !border-purple-500/50 shadow-[0_16px_48px_rgba(168,85,247,0.3)] flex flex-col justify-between"
    >
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold text-white drop-shadow-[0_2px_12px_rgba(168,85,247,0.6)]">
            Premium Plan
          </h3>
          <span className="text-xs font-mono uppercase tracking-wider text-purple-300 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]">
            Most Popular
          </span>
        </div>
        <p className="text-xs text-zinc-300 mb-6">
          Full power suite: GATE preparation, interactive labs, weekly quizzes & guided projects.
        </p>

        <div className="flex items-baseline gap-2 mb-8">
          <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-100 to-purple-300">
            ₹300
          </span>
          <span className="text-sm font-medium text-purple-300/80">/ year</span>
        </div>

        <div className="space-y-4 mb-10">
          {[
            "Everything included in Normal Plan",
            "Complete GATE EE Notes & Short Handbooks",
            "Project Ideas Library & Guided Schematics / Code",
            "Weekly Competitive Quiz with Global Ranks",
            "Interactive Virtual Lab Simulators",
            "Detailed Lab Reports with Calculations & Graphs",
            "Priority Viva Audio Q&A & Interview Prep",
          ].map((feat, i) => (
            <div key={i} className="flex items-center gap-3 text-sm text-zinc-200">
              <div className="w-5 h-5 rounded-md bg-purple-600 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(168,85,247,0.7)]">
                <Check className="w-3 h-3 text-white stroke-[3]" />
              </div>
              <span className="font-medium">{feat}</span>
            </div>
          ))}
        </div>
      </div>

      <button className="w-full py-4 rounded-xl liquid-glass-btn text-white font-bold text-sm transition-all duration-200 cursor-pointer">
        Get Premium (₹300 / year)
      </button>
    </motion.div>
  );
}
