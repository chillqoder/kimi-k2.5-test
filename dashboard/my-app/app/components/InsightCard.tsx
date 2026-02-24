"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Brain, Lightbulb, TrendingUp, AlertCircle } from "lucide-react";

interface InsightCardProps {
  message: string;
  type?: "prediction" | "insight" | "recommendation" | "alert";
  confidence?: number;
  timestamp?: string;
}

const typeConfig = {
  prediction: {
    icon: TrendingUp,
    label: "Prediction",
    gradient: "from-violet-500/20 to-fuchsia-500/20",
    border: "border-violet-500/30",
    iconBg: "bg-violet-500/20",
    iconColor: "text-violet-400",
  },
  insight: {
    icon: Brain,
    label: "AI Insight",
    gradient: "from-cyan-500/20 to-blue-500/20",
    border: "border-cyan-500/30",
    iconBg: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
  },
  recommendation: {
    icon: Lightbulb,
    label: "Recommendation",
    gradient: "from-amber-500/20 to-orange-500/20",
    border: "border-amber-500/30",
    iconBg: "bg-amber-500/20",
    iconColor: "text-amber-400",
  },
  alert: {
    icon: AlertCircle,
    label: "Alert",
    gradient: "from-rose-500/20 to-pink-500/20",
    border: "border-rose-500/30",
    iconBg: "bg-rose-500/20",
    iconColor: "text-rose-400",
  },
};

export function InsightCard({
  message,
  type = "insight",
  confidence,
  timestamp,
}: InsightCardProps) {
  const config = typeConfig[type];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "relative overflow-hidden rounded-xl",
        "bg-gradient-to-br",
        config.gradient,
        "border",
        config.border,
        "p-4",
        "backdrop-blur-xl"
      )}
    >
      <div className="flex gap-4">
        <div className={cn("p-2 rounded-lg h-fit", config.iconBg)}>
          <Icon className={cn("w-4 h-4", config.iconColor)} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={cn("text-xs font-medium", config.iconColor)}>
              {config.label}
            </span>
            {confidence && (
              <span className="text-xs text-zinc-500">
                {confidence}% confidence
              </span>
            )}
          </div>
          <p className="text-sm text-zinc-200 leading-relaxed">{message}</p>
          {timestamp && (
            <p className="text-xs text-zinc-500 mt-2">{timestamp}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
