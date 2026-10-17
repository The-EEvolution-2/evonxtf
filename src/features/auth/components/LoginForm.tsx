"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Lock,
  Mail,
  ArrowRight,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { loginStart, loginSuccess, loginFailure } from "@/store/slices/authSlice";

export function LoginForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isLoading, error, isAuthenticated, user } = useAppSelector(
    (state) => state.auth
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      dispatch(loginFailure("Please enter both email and password."));
      return;
    }

    dispatch(loginStart());
    setTimeout(() => {
      dispatch(
        loginSuccess({
          id: "ee-usr-01",
          name: email.split("@")[0].toUpperCase(),
          email: email,
          role: "pro_member",
        })
      );
    }, 1000);
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Outer glowing border card */}
      <div className="relative p-[1.5px] rounded-2xl bg-gradient-to-b from-purple-500/60 via-purple-900/30 to-black shadow-[0_0_50px_rgba(168,85,247,0.3)]">
        <div className="relative rounded-[15px] bg-black/95 backdrop-blur-2xl p-8 sm:p-10">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-purple-950/80 border border-purple-500/40 flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              <GraduationCap className="w-6 h-6 text-purple-400" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Student &amp; Member Login
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2">
              Access your saved curriculum notes, GATE formulas, and virtual lab simulators.
            </p>
          </div>

          <AnimatePresence>
            {isAuthenticated && user && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-6 p-4 rounded-xl bg-purple-950/40 border border-purple-500/40 text-center"
              >
                <CheckCircle2 className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <h4 className="text-sm font-bold text-white">Welcome back, {user.name}!</h4>
                <p className="text-xs text-purple-300 mt-1">
                  Active tier: <span className="font-mono uppercase">{user.role}</span>
                </p>
                <button
                  onClick={() => router.push("/")}
                  className="mt-4 w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Go to Learning Dashboard
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {!isAuthenticated && (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-2">
                  Student or Institutional Email
                </label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3.5 w-4 h-4 text-purple-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@engineering.edu"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-black border border-purple-950 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-zinc-300">
                    Password
                  </label>
                  <a
                    href="#"
                    className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3.5 w-4 h-4 text-purple-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-11 py-3 rounded-xl bg-black border border-purple-950 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 text-zinc-500 hover:text-purple-300 transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-zinc-400">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-purple-900 bg-black text-purple-600 focus:ring-purple-500/40"
                  />
                  <span>Keep me logged in</span>
                </label>
                <span className="flex items-center gap-1 text-purple-400">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>256-bit SSL</span>
                </span>
              </div>

              {error && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-purple-950/80 border border-purple-500/50 text-purple-200 text-xs">
                  <AlertCircle className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm shadow-[0_0_25px_rgba(168,85,247,0.5)] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>{isLoading ? "Authenticating..." : "Sign In to EEvolution"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <div className="mt-8 pt-6 border-t border-purple-950 text-center">
            <p className="text-xs text-zinc-400">
              Don&apos;t have an account yet?{" "}
              <Link
                href="/#pricing"
                className="text-purple-400 hover:text-purple-300 font-semibold transition-colors underline underline-offset-4 decoration-purple-500/40"
              >
                Choose a plan (₹120/yr)
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
