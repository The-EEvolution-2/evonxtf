"use client";

import { EE_CURRICULUM_SECTIONS } from "../data/curriculumData";
import { CurriculumItem } from "./CurriculumItem";

export function CurriculumSection() {
  return (
    <section id="curriculum" className="relative z-20 max-w-7xl mx-auto px-6 mb-32 space-y-28 sm:space-y-40">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2">
          Curriculum &amp; Study Materials
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-2">
          Electrical Engineering Repository
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base mt-3">
          In-depth academic modules, research guides, and practical lab handbooks presented in complete alternating tracks.
        </p>
      </div>

      {EE_CURRICULUM_SECTIONS.map((section, idx) => (
        <CurriculumItem
          key={section.id}
          section={section}
          isEven={idx % 2 === 0}
        />
      ))}
    </section>
  );
}
