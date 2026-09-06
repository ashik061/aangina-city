"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/** Small floating "glass" pill used over imagery (hero, virtual tour). */
export function GlassChip({
  icon: Icon,
  children,
  className = "",
  floatDelay = 0,
}: {
  icon?: LucideIcon;
  children: ReactNode;
  className?: string;
  floatDelay?: number;
}) {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: floatDelay }}
      className={`inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md sm:text-sm ${className}`}
    >
      {Icon && <Icon size={15} className="shrink-0 text-lime-400" />}
      {children}
    </motion.div>
  );
}
