"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface BodyGraphProps {
  className?: string;
}

export function BodyGraph({ className }: BodyGraphProps) {
  const centers = [
    { name: "Head", x: 50, y: 8, active: false },
    { name: "Ajna", x: 50, y: 20, active: false },
    { name: "Throat", x: 50, y: 32, active: false },
    { name: "G Center", x: 50, y: 45, active: false },
    { name: "Sacral", x: 50, y: 58, active: true },
    { name: "Root", x: 50, y: 78, active: true },
    { name: "Spleen", x: 28, y: 58, active: true },
    { name: "Solar Plexus", x: 72, y: 58, active: true },
    { name: "Heart", x: 30, y: 42, active: false },
    { name: "Spleen 2", x: 72, y: 42, active: false },
  ];

  const channels = [
    { from: 0, to: 1 },
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 3, to: 4 },
    { from: 4, to: 5 },
    { from: 4, to: 6 },
    { from: 4, to: 7 },
    { from: 3, to: 8 },
    { from: 3, to: 9 },
  ];

  return (
    <div className={cn("relative w-full h-full min-h-[300px]", className)}>
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        style={{ filter: "drop-shadow(0 0 20px rgba(139, 92, 246, 0.3))" }}
      >
        <defs>
          <linearGradient id="activeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          <linearGradient id="inactiveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3f3f46" />
            <stop offset="100%" stopColor="#27272a" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {channels.map((channel, index) => {
          const from = centers[channel.from];
          const to = centers[channel.to];
          const isActive = from.active && to.active;

          return (
            <motion.line
              key={index}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, delay: index * 0.1 }}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={isActive ? "url(#activeGradient)" : "#3f3f46"}
              strokeWidth={isActive ? 0.8 : 0.4}
              strokeLinecap="round"
            />
          );
        })}

        {centers.map((center, index) => (
          <motion.g
            key={index}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
          >
            <circle
              cx={center.x}
              cy={center.y}
              r={center.active ? 5 : 4}
              fill={center.active ? "url(#activeGradient)" : "url(#inactiveGradient)"}
              filter={center.active ? "url(#glow)" : undefined}
              stroke={center.active ? "rgba(139, 92, 246, 0.5)" : "transparent"}
              strokeWidth="1"
            />
            {center.active && (
              <circle
                cx={center.x}
                cy={center.y}
                r={7}
                fill="none"
                stroke="rgba(139, 92, 246, 0.3)"
                strokeWidth="0.5"
              >
                <animate
                  attributeName="r"
                  values="7;9;7"
                  dur="2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.5;0;0.5"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
            )}
          </motion.g>
        ))}
      </svg>

      <div className="absolute bottom-4 left-4 right-4">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500" />
              <span className="text-zinc-400">Defined</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-zinc-700" />
              <span className="text-zinc-400">Undefined</span>
            </div>
          </div>
          <span className="text-zinc-500">4/9 Centers Active</span>
        </div>
      </div>
    </div>
  );
}
