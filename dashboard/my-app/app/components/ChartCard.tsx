"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ChartCardProps {
  children: React.ReactNode;
  className?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function ChartCard({
  children,
  className,
  title,
  subtitle,
  action,
}: ChartCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "relative overflow-hidden rounded-2xl",
        "bg-zinc-950/50 backdrop-blur-xl",
        "border border-white/10",
        "shadow-xl shadow-black/20",
        className
      )}
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
        <div>
          <h3 className="text-base font-semibold text-zinc-100">{title}</h3>
          {subtitle && (
            <p className="text-xs text-zinc-400 mt-0.5">{subtitle}</p>
          )}
        </div>
        {action && <div>{action}</div>}
      </div>
      <div className="p-6">{children}</div>

      <div className="absolute inset-0 rounded-2xl pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent" />
      </div>
    </motion.div>
  );
}
