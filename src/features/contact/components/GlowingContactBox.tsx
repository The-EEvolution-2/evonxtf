"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  startSubmit,
  submitSuccess,
  submitFailure,
  resetContactStatus,
} from "@/store/slices/contactSlice";

export function GlowingContactBox() {
  const dispatch = useAppDispatch();
  const { isSubmitting, isSuccess, error } = useAppSelector(
    (state) => state.contact
  );
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      dispatch(submitFailure("Please enter a valid email address."));
      return;
    }

    dispatch(startSubmit());
    setTimeout(() => {
      dispatch(submitSuccess(email));
      setEmail("");
    }, 1200);
  };

  return (
    <section id="contact" className="relative z-20 max-w-4xl mx-auto px-6 mb-28">
      {/* Outer container with liquid glass */}
      <div className="relative group p-8 sm:p-12 rounded-3xl liquid-glass !border-purple-500/40 text-center overflow-hidden">
        {/* Ambient glow inside the glass */}
        <div className="absolute -top-24 right-0 w-80 h-80 bg-purple-600/15 blur-[90px] pointer-events-none" />
        <div className="absolute -bottom-24 left-0 w-80 h-80 bg-purple-900/25 blur-[90px] pointer-events-none" />

        <div className="relative z-10 max-w-xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
            Get In Touch
          </h2>
          <p className="text-purple-300/80 text-sm sm:text-base mb-8">
            Stay updated with new EE notes, circuits, and GATE formula drops.
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            {/* Liquid glass input container */}
            <div className="flex flex-col sm:flex-row items-center gap-2 p-1.5 rounded-2xl liquid-glass-input">
              <div className="flex items-center gap-2.5 px-3.5 w-full">
                <Mail className="w-5 h-5 text-purple-400 shrink-0" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) dispatch(resetContactStatus());
                  }}
                  placeholder="Enter your student email..."
                  className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none py-2"
                  disabled={isSubmitting}
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl liquid-glass-btn text-white font-semibold text-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
              >
                <span>{isSubmitting ? "Connecting..." : "Get In Touch"}</span>
                <Send className="w-4 h-4" />
              </button>
            </div>

            {/* Status alerts */}
            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center justify-center gap-2 text-xs font-medium text-purple-200 liquid-glass px-4 py-2.5 rounded-xl"
                >
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>You&apos;re connected! We will keep you updated.</span>
                </motion.div>
              )}

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center justify-center gap-2 text-xs font-medium text-purple-200 liquid-glass !border-purple-600 px-4 py-2.5 rounded-xl"
                >
                  <AlertCircle className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
}
