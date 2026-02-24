"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Search,
  Bell,
  Settings,
  User,
  RefreshCw,
} from "lucide-react";
import { StatusBadge } from "./StatusBadge";

export function TopBar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={cn(
        "h-16",
        "bg-zinc-950/50 backdrop-blur-xl",
        "border-b border-white/5",
        "flex items-center justify-between px-6",
        "sticky top-0 z-40"
      )}
    >
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search insights, metrics..."
            className={cn(
              "w-full pl-10 pr-4 py-2 rounded-xl",
              "bg-zinc-900/50 border border-white/10",
              "text-sm text-zinc-200 placeholder:text-zinc-500",
              "focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50",
              "transition-all"
            )}
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900/50 border border-white/5">
          <RefreshCw className="w-3.5 h-3.5 text-zinc-500" />
          <span className="text-xs text-zinc-400">Synced just now</span>
        </div>

        <StatusBadge status="online" size="sm" pulse />

        <div className="h-6 w-px bg-white/10" />

        <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
          <Bell className="w-5 h-5 text-zinc-400" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-violet-500 rounded-full" />
        </button>

        <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
          <Settings className="w-5 h-5 text-zinc-400" />
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-zinc-200">Alex Chen</p>
            <p className="text-xs text-zinc-500">Human Design: Generator</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>
    </motion.header>
  );
}
