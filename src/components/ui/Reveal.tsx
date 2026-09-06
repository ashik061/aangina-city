"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const variantMap: Record<string, Variants> = {
  "fade-up": { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } },
  "slide-left": { hidden: { opacity: 0, x: -32 }, visible: { opacity: 1, x: 0 } },
  "slide-right": { hidden: { opacity: 0, x: 32 }, visible: { opacity: 1, x: 0 } },
};

export function Reveal({
  children,
  className = "",
  delay = 0,
  variantType = "fade-up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variantType?: "fade-up" | "slide-left" | "slide-right";
}) {
  return (
    <motion.div
      className={className}
      variants={variantMap[variantType]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
