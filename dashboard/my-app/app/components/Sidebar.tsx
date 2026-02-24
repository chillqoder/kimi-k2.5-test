"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  LayoutDashboard,
  BarChart3,
  Activity,
  Brain,
  TrendingUp,
  Settings,
  Sparkles,
} from "lucide-react";
import { SidebarItem } from "./SidebarItem";

const menuItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "patterns", label: "Patterns", icon: Activity },
  { id: "insights", label: "Insights", icon: Brain },
  { id: "prediction", label: "Prediction", icon: TrendingUp },
  { id: "settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const [activeItem, setActiveItem] = useState("overview");

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "fixed left-0 top-0 h-screen w-64",
        "bg-zinc-950/80 backdrop-blur-2xl",
        "border-r border-white/5",
        "z-50",
        "flex flex-col"
      )}
    >
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
              Nexus
            </h1>
            <p className="text-xs text-zinc-500">Human State Dashboard</p>
          </div>
        </div>
      </div>

      <div className="flex-1 px-3 py-4 space-y-1">
        <p className="px-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">
          Main Menu
        </p>
        {menuItems.map((item) => (
          <SidebarItem
            key={item.id}
            label={item.label}
            icon={item.icon}
            isActive={activeItem === item.id}
            onClick={() => setActiveItem(item.id)}
          />
        ))}
      </div>

      <div className="p-4 border-t border-white/5">
        <div className="p-4 rounded-xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-emerald-400">AI Active</span>
          </div>
          <p className="text-xs text-zinc-400">
            Monitoring 127 biometric signals
          </p>
        </div>
      </div>
    </motion.aside>
  );
}
