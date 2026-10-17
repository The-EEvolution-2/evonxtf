"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { closeAuthModal, setAuthModalTab } from "@/store/slices/uiSlice";
import { loginStart, loginSuccess, loginFailure } from "@/store/slices/authSlice";
import { AuthModalForm } from "./AuthModalForm";

export function AuthModal() {
  const dispatch = useAppDispatch();
  const { authModalOpen, authModalTab } = useAppSelector((state) => state.ui);
  const { isLoading, error, isAuthenticated, user } = useAppSelector(
    (state) => state.auth
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  if (!authModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (authModalTab === "signup" && !name)) {
      dispatch(loginFailure("Please fill in all required fields."));
      return;
    }

    dispatch(loginStart());
    setTimeout(() => {
      dispatch(
        loginSuccess({
          id: "ee-usr-01",
          name: authModalTab === "signup" ? name : email.split("@")[0].toUpperCase(),
          email: email,
          role: "pro_member",
        })
      );
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-2xl rounded-3xl liquid-glass overflow-hidden"
      >
        {/* Full Modal Background Image */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <Image
            src="/iilustration1.png"
            alt="EEvolution Background"
            fill
            className="object-cover object-center opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/85 to-black/95 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-purple-950/20 mix-blend-color" />
        </div>

        {/* Close Button */}
        <button
          onClick={() => dispatch(closeAuthModal())}
          className="absolute top-5 right-5 z-20 w-9 h-9 rounded-xl liquid-glass flex items-center justify-center text-zinc-400 hover:text-white hover:border-purple-400 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Form Content */}
        <div className="relative z-10">
          <AuthModalForm
            authModalTab={authModalTab}
            isAuthenticated={isAuthenticated}
            user={user}
            name={name}
            email={email}
            password={password}
            showPassword={showPassword}
            isLoading={isLoading}
            error={error}
            onTabChange={(tab) => dispatch(setAuthModalTab(tab))}
            onNameChange={setName}
            onEmailChange={setEmail}
            onPasswordChange={setPassword}
            onTogglePassword={() => setShowPassword(!showPassword)}
            onSubmit={handleSubmit}
            onClose={() => dispatch(closeAuthModal())}
          />
        </div>
      </motion.div>
    </div>
  );
}
