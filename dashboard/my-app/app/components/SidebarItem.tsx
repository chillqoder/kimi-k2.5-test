"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface SidebarItemProps {
  label: string;
  icon: LucideIcon;
  isActive?: boolean;
  onClick?: () => void;
}

export function SidebarItem({
  label,
  icon: Icon,
  isActive = false,
  onClick,
}: SidebarItemProps) {
  return (
    <motion.button
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-xl",
        "transition-all duration-200",
        "text-sm font-medium",
        isActive
          ? "bg-gradient-to-r from-violet-500/20 to-transparent text-violet-200 border border-violet-500/20"
          : "text-zinc-400 hover:text-zinc-200 hover:bg-white/5"
      )}
    >
      <Icon className={cn("w-5 h-5", isActive ? "text-violet-400" : "text-zinc-500")} />
      <span>{label}</span>
      {isActive && (
        <motion.div
          layoutId="activeIndicator"
          className="absolute right-2 w-1.5 h-1.5 rounded-full bg-violet-400"
        />
      )}
    </motion.button>
  );
}
