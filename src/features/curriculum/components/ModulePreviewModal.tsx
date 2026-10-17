"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setActiveModalModule } from "@/store/slices/uiSlice";

export function ModulePreviewModal() {
  const dispatch = useAppDispatch();
  const activeModal = useAppSelector((state) => state.ui.activeModalModule);

  if (!activeModal) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-xl rounded-3xl border border-purple-500/40 bg-zinc-950 p-8 shadow-[0_0_50px_rgba(168,85,247,0.4)]"
        >
          <h3 className="text-2xl font-bold text-white mb-2">Module Details</h3>
          <p className="text-sm text-purple-300 font-mono mb-4">
            Selected Track: {activeModal}
          </p>
          <p className="text-zinc-400 text-sm leading-relaxed mb-6">
            Full syllabus breakdown, index of topics, download link previews, and simulation
            files are unlocked under your EEvolution membership. Login or subscribe to obtain full
            offline access.
          </p>
          <div className="flex justify-end gap-3">
            <button
              onClick={() => dispatch(setActiveModalModule(null))}
              className="px-5 py-2.5 rounded-xl bg-zinc-900 text-zinc-300 hover:bg-zinc-800 text-sm font-medium transition-colors cursor-pointer"
            >
              Close
            </button>
            <a
              href="#pricing"
              onClick={() => dispatch(setActiveModalModule(null))}
              className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-colors"
            >
              Subscribe to Access
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
