"use client";

import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "online" | "offline" | "busy" | "away" | "optimal" | "warning" | "critical";
  label?: string;
  size?: "sm" | "md" | "lg";
  pulse?: boolean;
}

const statusConfig = {
  online: {
    bg: "bg-emerald-500",
    text: "text-emerald-400",
    bgLight: "bg-emerald-500/10",
    label: "Online",
  },
  offline: {
    bg: "bg-zinc-500",
    text: "text-zinc-400",
    bgLight: "bg-zinc-500/10",
    label: "Offline",
  },
  busy: {
    bg: "bg-amber-500",
    text: "text-amber-400",
    bgLight: "bg-amber-500/10",
    label: "Busy",
  },
  away: {
    bg: "bg-blue-500",
    text: "text-blue-400",
    bgLight: "bg-blue-500/10",
    label: "Away",
  },
  optimal: {
    bg: "bg-emerald-500",
    text: "text-emerald-400",
    bgLight: "bg-emerald-500/10",
    label: "Optimal",
  },
  warning: {
    bg: "bg-amber-500",
    text: "text-amber-400",
    bgLight: "bg-amber-500/10",
    label: "Warning",
  },
  critical: {
    bg: "bg-rose-500",
    text: "text-rose-400",
    bgLight: "bg-rose-500/10",
    label: "Critical",
  },
};

const sizeConfig = {
  sm: "w-1.5 h-1.5",
  md: "w-2 h-2",
  lg: "w-2.5 h-2.5",
};

export function StatusBadge({
  status,
  label,
  size = "md",
  pulse = true,
}: StatusBadgeProps) {
  const config = statusConfig[status];
  const displayLabel = label || config.label;

  return (
    <div className="flex items-center gap-2">
      <span className="relative flex h-2 w-2">
        {pulse && (
          <span
            className={cn(
              "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
              config.bg
            )}
          />
        )}
        <span
          className={cn(
            "relative inline-flex rounded-full",
            config.bg,
            sizeConfig[size]
          )}
        />
      </span>
      <span className={cn("text-xs font-medium", config.text)}>
        {displayLabel}
      </span>
    </div>
  );
}

export function StatusPill({
  status,
  label,
}: Omit<StatusBadgeProps, "size" | "pulse">) {
  const config = statusConfig[status];
  const displayLabel = label || config.label;

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium",
        config.bgLight,
        config.text
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full mr-1.5", config.bg)} />
      {displayLabel}
    </span>
  );
}
