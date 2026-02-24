"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: number;
  maxValue?: number;
  unit?: string;
  icon: LucideIcon;
  color?: "violet" | "cyan" | "blue" | "emerald" | "rose" | "amber";
  trend?: string;
  isPositive?: boolean;
}

const colorVariants = {
  violet: {
    bg: "bg-violet-500/10",
    text: "text-violet-400",
    gradient: "from-violet-500 to-fuchsia-500",
    shadow: "shadow-violet-500/20",
  },
  cyan: {
    bg: "bg-cyan-500/10",
    text: "text-cyan-400",
    gradient: "from-cyan-500 to-blue-500",
    shadow: "shadow-cyan-500/20",
  },
  blue: {
    bg: "bg-blue-500/10",
    text: "text-blue-400",
    gradient: "from-blue-500 to-indigo-500",
    shadow: "shadow-blue-500/20",
  },
  emerald: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    gradient: "from-emerald-500 to-teal-500",
    shadow: "shadow-emerald-500/20",
  },
  rose: {
    bg: "bg-rose-500/10",
    text: "text-rose-400",
    gradient: "from-rose-500 to-pink-500",
    shadow: "shadow-rose-500/20",
  },
  amber: {
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    gradient: "from-amber-500 to-orange-500",
    shadow: "shadow-amber-500/20",
  },
};

export function MetricCard({
  label,
  value,
  maxValue = 100,
  unit = "%",
  icon: Icon,
  color = "violet",
  trend,
  isPositive = true,
}: MetricCardProps) {
  const colors = colorVariants[color];
  const percentage = (value / maxValue) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "relative overflow-hidden rounded-2xl",
        "bg-zinc-950/50 backdrop-blur-xl",
        "border border-white/10",
        "p-5",
        "hover:border-white/20 transition-all duration-300",
        "group"
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn("p-2.5 rounded-xl", colors.bg, colors.text)}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <span
            className={cn(
              "text-xs font-medium px-2 py-1 rounded-full",
              isPositive
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-rose-500/10 text-rose-400"
            )}
          >
            {trend}
          </span>
        )}
      </div>

      <div className="space-y-2">
        <p className="text-sm text-zinc-400">{label}</p>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-white">
            {value}
            <span className="text-lg font-medium text-zinc-400">{unit}</span>
          </span>
        </div>
      </div>

      <div className="mt-4 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, delay: 0.2 }}
          className={cn(
            "h-full rounded-full bg-gradient-to-r",
            colors.gradient,
            colors.shadow,
            "shadow-lg"
          )}
        />
      </div>

      <div className="absolute -right-4 -top-4 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl group-hover:opacity-100 opacity-0 transition-opacity" />
    </motion.div>
  );
}
