import { User as UserIcon, Mail, Lock, ArrowRight, Eye, EyeOff, CheckCircle2, AlertCircle } from "lucide-react";
import { User } from "@/store/slices/authSlice";

interface AuthModalFormProps {
  authModalTab: "login" | "signup";
  isAuthenticated: boolean;
  user: User | null;
  name: string;
  email: string;
  password: string;
  showPassword: boolean;
  isLoading: boolean;
  error: string | null;
  onTabChange: (tab: "login" | "signup") => void;
  onNameChange: (v: string) => void;
  onEmailChange: (v: string) => void;
  onPasswordChange: (v: string) => void;
  onTogglePassword: () => void;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}

export function AuthModalForm({
  authModalTab,
  isAuthenticated,
  user,
  name,
  email,
  password,
  showPassword,
  isLoading,
  error,
  onTabChange,
  onNameChange,
  onEmailChange,
  onPasswordChange,
  onTogglePassword,
  onSubmit,
  onClose,
}: AuthModalFormProps) {
  return (
    <div className="w-full p-8 sm:p-12 flex flex-col justify-center">
      {/* Brand Header */}
      <div className="mb-6">
        <span
          className="text-2xl font-black tracking-wider text-white drop-shadow-[0_2px_10px_rgba(168,85,247,0.5)]"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          EEVOLUTION
        </span>
        <p className="text-xs text-purple-300/80 mt-1">
          Gateway to modern electrical engineering &amp; GATE resources.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="flex border-b border-purple-500/20 mb-6">
        <button
          onClick={() => onTabChange("login")}
          className={`pb-3 text-sm font-semibold transition-all cursor-pointer mr-8 border-b-2 ${
            authModalTab === "login"
              ? "border-purple-400 text-white drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]"
              : "border-transparent text-zinc-400 hover:text-zinc-200"
          }`}
        >
          Log In
        </button>
        <button
          onClick={() => onTabChange("signup")}
          className={`pb-3 text-sm font-semibold transition-all cursor-pointer border-b-2 ${
            authModalTab === "signup"
              ? "border-purple-400 text-white drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]"
              : "border-transparent text-zinc-400 hover:text-zinc-200"
          }`}
        >
          Sign Up
        </button>
      </div>

      {isAuthenticated && user ? (
        <div className="text-center py-8">
          <CheckCircle2 className="w-12 h-12 text-purple-400 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-white">Welcome, {user.name}!</h3>
          <p className="text-xs text-purple-300/80 mt-1 mb-6">You are authenticated as a member.</p>
          <button
            onClick={onClose}
            className="w-full py-3.5 rounded-xl liquid-glass-btn text-white text-sm font-semibold cursor-pointer transition-colors"
          >
            Continue to EEvolution
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          {authModalTab === "signup" && (
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                Full Name
              </label>
              <div className="relative flex items-center">
                <UserIcon className="absolute left-3.5 w-4 h-4 text-purple-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => onNameChange(e.target.value)}
                  placeholder="e.g. Nikola Tesla"
                  className="w-full pl-10 pr-4 py-3 rounded-xl liquid-glass-input text-sm text-white placeholder-zinc-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
              Email Address
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3.5 w-4 h-4 text-purple-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => onEmailChange(e.target.value)}
                placeholder="student@engineering.edu"
                className="w-full pl-10 pr-4 py-3 rounded-xl liquid-glass-input text-sm text-white placeholder-zinc-500 focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
              Password
            </label>
            <div className="relative flex items-center">
              <Lock className="absolute left-3.5 w-4 h-4 text-purple-400" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => onPasswordChange(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-10 py-3 rounded-xl liquid-glass-input text-sm text-white placeholder-zinc-500 focus:outline-none"
                required
              />
              <button
                type="button"
                onClick={onTogglePassword}
                className="absolute right-3.5 text-zinc-400 hover:text-purple-300 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-2.5 rounded-lg liquid-glass !border-purple-600 text-purple-200 text-xs">
              <AlertCircle className="w-4 h-4 text-purple-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3.5 rounded-xl liquid-glass-btn text-white font-semibold text-sm transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <span>{isLoading ? "Processing..." : authModalTab === "login" ? "Sign In" : "Create Account"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
}
