"use client";

import { motion } from "framer-motion";
import { Cpu, Lightbulb, Users, Compass } from "lucide-react";

const VALUES = [
  {
    icon: Lightbulb,
    title: "Derivations over Memorization",
    desc: "Every circuit formula is backed by intuitive step-by-step mathematical proofs so you retain principles for life.",
  },
  {
    icon: Cpu,
    title: "Hardware & Simulation First",
    desc: "Theory without simulation is incomplete. We provide open MATLAB, Simulink, and Proteus files with every module.",
  },
  {
    icon: Users,
    title: "Affordable Peer Learning",
    desc: "Engineering coaching shouldn't cost thousands. Our ₹120/year membership makes elite notes accessible to all.",
  },
  {
    icon: Compass,
    title: "Precision GATE Curricula",
    desc: "Updated annually against recent IISc/IIT question paper trends and syllabus revisions.",
  },
];

export function AboutValues() {
  return (
    <section className="relative z-20 max-w-7xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {VALUES.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="p-8 rounded-2xl liquid-glass"
          >
            <div className="w-12 h-12 rounded-xl liquid-glass flex items-center justify-center mb-6 border border-purple-500/40 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
              <item.icon className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
            <p className="text-sm text-zinc-300 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
