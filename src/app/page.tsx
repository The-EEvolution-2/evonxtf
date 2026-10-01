"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  UserCheck,
  GraduationCap,
  Sparkles,
  Calendar,
  FileEdit,
  Users,
  Terminal,
  Activity,
  Zap,
} from "lucide-react";

const ROLES = [
  {
    role: "SUPER_ADMIN",
    title: "Super Admin",
    desc: "Platform root configurations, system audits & permissions",
    icon: ShieldCheck,
    color: "from-rose-500/20 to-red-500/10 text-rose-400 border-rose-500/30",
  },
  {
    role: "ADMIN",
    title: "Admin",
    desc: "User management, approvals, moderation escalations",
    icon: UserCheck,
    color: "from-amber-500/20 to-orange-500/10 text-amber-400 border-amber-500/30",
  },
  {
    role: "MODERATOR",
    title: "Moderator",
    desc: "Content safety, community moderation, flag handling",
    icon: Activity,
    color: "from-yellow-500/20 to-amber-500/10 text-yellow-400 border-yellow-500/30",
  },
  {
    role: "MENTOR",
    title: "Mentor",
    desc: "1-on-1 guidance, reviews, mentorship workflows",
    icon: Sparkles,
    color: "from-emerald-500/20 to-teal-500/10 text-emerald-400 border-emerald-500/30",
  },
  {
    role: "ALUMNI",
    title: "Alumni",
    desc: "Directory, networking, mentorship volunteering",
    icon: Users,
    color: "from-cyan-500/20 to-blue-500/10 text-cyan-400 border-cyan-500/30",
  },
  {
    role: "STUDENT",
    title: "Student",
    desc: "Learning pathways, project submissions, events",
    icon: GraduationCap,
    color: "from-blue-500/20 to-indigo-500/10 text-blue-400 border-blue-500/30",
  },
  {
    role: "EVENT_ORGANIZER",
    title: "Event Organizer",
    desc: "Hackathons, registrations, schedules, and ticketing",
    icon: Calendar,
    color: "from-purple-500/20 to-violet-500/10 text-purple-400 border-purple-500/30",
  },
  {
    role: "CONTENT_EDITOR",
    title: "Content Editor",
    desc: "Authoring, curriculum draft reviews, publications",
    icon: FileEdit,
    color: "from-pink-500/20 to-rose-500/10 text-pink-400 border-pink-500/30",
  },
];

export default function Home() {
  const [selectedRole, setSelectedRole] = useState("STUDENT");

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-indigo-500 selection:text-white">
      {/* Background glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/20 to-pink-600/20 blur-3xl opacity-50" />
      </div>

      <main className="relative max-w-6xl mx-auto px-6 py-16 sm:py-24">
        {/* Header Section */}
        <div className="text-center space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium tracking-wide uppercase"
          >
            <Zap className="w-3.5 h-3.5 text-indigo-400" /> EEvolution Architecture
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent"
          >
            Next-Gen Fullstack Platform
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto text-base sm:text-lg text-slate-400"
          >
            Powered by Next.js 15, Fastify, PostgreSQL with pgvector, Drizzle ORM, and enterprise-grade Role-Based Access Control.
          </motion.p>
        </div>

        {/* Roles Explorer Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <Terminal className="w-5 h-5 text-indigo-400" /> Defined System Roles (RBAC)
            </h2>
            <span className="text-xs text-slate-400">8 Authorized Personas</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ROLES.map((item) => {
              const Icon = item.icon;
              const isSelected = selectedRole === item.role;

              return (
                <button
                  key={item.role}
                  onClick={() => setSelectedRole(item.role)}
                  className={`relative p-5 rounded-xl border text-left transition-all duration-200 backdrop-blur-sm ${
                    isSelected
                      ? `bg-slate-900/90 border-indigo-500 shadow-lg shadow-indigo-500/10`
                      : `bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60`
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center border mb-3 bg-gradient-to-br ${item.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-slate-100 text-sm mb-1">{item.title}</h3>
                  <code className="text-[11px] text-indigo-400/90 block mb-2 font-mono">
                    {item.role}
                  </code>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Active Role Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="mt-12 p-6 rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-md"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                Active Context View
              </span>
              <h3 className="text-lg font-bold text-white mt-0.5">
                Role: <span className="text-indigo-400">{selectedRole}</span>
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              API Guard Status: Active
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 text-sm">
            <div className="p-4 rounded-xl border border-slate-800/80 bg-slate-950/40">
              <span className="text-xs text-slate-500 uppercase font-semibold">Backend Route Guard</span>
              <p className="font-mono text-xs text-slate-300 mt-2">
                /api/v1/auth/guard?role={selectedRole}
              </p>
            </div>
            <div className="p-4 rounded-xl border border-slate-800/80 bg-slate-950/40">
              <span className="text-xs text-slate-500 uppercase font-semibold">WebSocket Channel</span>
              <p className="font-mono text-xs text-slate-300 mt-2">
                /ws/notifications?role={selectedRole.toLowerCase()}
              </p>
            </div>
            <div className="p-4 rounded-xl border border-slate-800/80 bg-slate-950/40">
              <span className="text-xs text-slate-500 uppercase font-semibold">Frontend Middleware</span>
              <p className="font-mono text-xs text-slate-300 mt-2">
                src/middleware.ts &rarr; Allowed
              </p>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
