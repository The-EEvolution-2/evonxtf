"use client";

import Link from "next/link";
import { Globe, Share2, Globe2, Mail } from "lucide-react";
import { useAppDispatch } from "@/store/hooks";
import { openAuthModal } from "@/store/slices/uiSlice";

export function Footer() {
  const dispatch = useAppDispatch();

  return (
    <footer id="about-footer" className="relative z-20 border-t border-purple-950/60 bg-black pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Col 1: Brand */}
          <div className="lg:col-span-2 space-y-4">
            <span
              className="text-2xl font-black tracking-wider text-white"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              EEVOLUTION
            </span>
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              The authoritative academic repository, simulator suite, and preparation hub designed
              specifically for Electrical Engineering undergraduates and GATE aspirants.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-black border border-purple-900/60 flex items-center justify-center text-zinc-400 hover:text-purple-400 hover:border-purple-500/50 transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-black border border-purple-900/60 flex items-center justify-center text-zinc-400 hover:text-purple-400 hover:border-purple-500/50 transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-black border border-purple-900/60 flex items-center justify-center text-zinc-400 hover:text-purple-400 hover:border-purple-500/50 transition-colors"
              >
                <Globe2 className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-black border border-purple-900/60 flex items-center justify-center text-zinc-400 hover:text-purple-400 hover:border-purple-500/50 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Academic Resources */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-purple-400 font-semibold">
              Academic Hub
            </h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><Link href="/#curriculum" className="hover:text-purple-300 transition-colors">Academic Notes</Link></li>
              <li><Link href="/#curriculum" className="hover:text-purple-300 transition-colors">GATE EE Notes</Link></li>
              <li><Link href="/#curriculum" className="hover:text-purple-300 transition-colors">Exam Revision Notes</Link></li>
              <li><Link href="/#curriculum" className="hover:text-purple-300 transition-colors">Practice Solutions</Link></li>
            </ul>
          </div>

          {/* Col 3: Practical & Projects */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-purple-400 font-semibold">
              Lab &amp; Research
            </h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><Link href="/#gallery" className="hover:text-purple-300 transition-colors">Virtual Lab Simulators</Link></li>
              <li><Link href="/#curriculum" className="hover:text-purple-300 transition-colors">Complete Lab Reports</Link></li>
              <li><Link href="/#curriculum" className="hover:text-purple-300 transition-colors">Project Ideas &amp; BOM</Link></li>
              <li><Link href="/#reviews" className="hover:text-purple-300 transition-colors">Member Reviews</Link></li>
              <li><Link href="/about" className="hover:text-purple-300 transition-colors">Our Vision &amp; Team</Link></li>
            </ul>
          </div>

          {/* Col 4: Membership & Security */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-purple-400 font-semibold">
              Plans &amp; Support
            </h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><Link href="/#pricing" className="hover:text-purple-300 transition-colors">Normal Plan (₹120/yr)</Link></li>
              <li><Link href="/#pricing" className="hover:text-purple-300 transition-colors">Premium Plan (₹300/yr)</Link></li>
              <li>
                <button
                  onClick={() => dispatch(openAuthModal("login"))}
                  className="hover:text-purple-300 transition-colors text-left cursor-pointer"
                >
                  Student Login / Sign Up
                </button>
              </li>
              <li><Link href="/#contact" className="hover:text-purple-300 transition-colors">Contact Support</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-purple-950/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 EEVOLUTION 2.0. All Rights Reserved. Built for Electrical Engineers.</p>
          <div className="flex items-center gap-6">
            <span className="text-purple-400 font-mono">v2.0-PROD</span>
            <span className="text-purple-400/80">Purple &amp; Black Edition</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
