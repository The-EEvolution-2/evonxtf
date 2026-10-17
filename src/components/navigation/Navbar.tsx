"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAppDispatch } from "@/store/hooks";
import { openAuthModal } from "@/store/slices/uiSlice";

export function Navbar() {
  const dispatch = useAppDispatch();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-black/95 backdrop-blur-md border-b border-purple-950/60 shadow-[0_8px_32px_rgba(0,0,0,0.9)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl sm:text-3xl font-extrabold tracking-wider text-white hover:text-purple-300 transition-colors drop-shadow-[0_2px_10px_rgba(168,85,247,0.4)]"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          EEVOLUTION
        </Link>

        {/* Minimal Nav Links: Explore, Pricing, About */}
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-zinc-300">
          <Link
            href="/#curriculum"
            className="hover:text-purple-400 transition-colors"
          >
            Explore
          </Link>
          <Link
            href="/#pricing"
            className="hover:text-purple-400 transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/about"
            className="hover:text-purple-400 transition-colors"
          >
            About
          </Link>
        </nav>

        {/* Login Button with Liquid Glass */}
        <div className="flex items-center">
          <button
            onClick={() => dispatch(openAuthModal("login"))}
            className="px-6 py-2 rounded-xl liquid-glass text-white text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer hover:border-purple-400"
          >
            Login
          </button>
        </div>
      </div>
    </header>
  );
}
