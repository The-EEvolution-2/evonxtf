"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { CurriculumSection } from "../data/curriculumData";
import { useAppDispatch } from "@/store/hooks";
import { setActiveModalModule } from "@/store/slices/uiSlice";

interface CurriculumItemProps {
  section: CurriculumSection;
  isEven: boolean;
}

export function CurriculumItem({ section, isEven }: CurriculumItemProps) {
  const dispatch = useAppDispatch();

  return (
    <motion.div
      key={section.id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
      className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-16 ${
        isEven ? "" : "lg:flex-row-reverse"
      }`}
    >
      {/* IMAGE / PHOTO DISPLAY (NO BORDER, LINEAR BLUR EFFECT) */}
      <div className="w-full lg:w-1/2">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl group transition-all duration-500">
          <div className="relative h-72 sm:h-84 md:h-96 w-full overflow-hidden rounded-3xl">
            <Image
              src={section.image}
              alt={section.title}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#09090b] via-[#09090b]/40 to-transparent backdrop-blur-[2px] pointer-events-none" />
          </div>
        </div>
      </div>

      {/* TEXT CONTENT & READ MORE */}
      <div className="w-full lg:w-1/2 space-y-6">
        <div className="text-xs font-mono uppercase tracking-wider text-purple-400 font-semibold">
          {section.categoryText}
        </div>

        <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {section.title}
        </h3>
        <h4 className="text-lg font-medium text-purple-300">{section.subtitle}</h4>

        <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
          {section.desc}
        </p>

        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-3 text-sm text-zinc-300">
            <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
            <span>Verified by premier institute professors and GATE top-rankers</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-zinc-300">
            <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
            <span>Instant offline PDF export, editable schematics, and raw code access</span>
          </div>
        </div>

        <div className="pt-4">
          <button
            onClick={() => dispatch(setActiveModalModule(section.id))}
            className="group inline-flex items-center gap-2 text-base font-semibold text-white hover:text-purple-300 transition-colors cursor-pointer bg-transparent border-0 p-0"
          >
            <span className="underline underline-offset-8 decoration-purple-500/50 group-hover:decoration-purple-400">
              Read More
            </span>
            <ChevronRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
