"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Realistic phone/device bezel that frames a video or image, with a gentle
 * float animation. Used to showcase the hero reel without letting it take
 * over the whole hero background.
 */
export function PhoneMockup({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: -3 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
      className="relative mx-auto w-[240px] sm:w-[270px] lg:w-[300px]"
    >
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative rounded-[2.5rem] border-[8px] border-black/90 bg-black/90 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.55)] ring-1 ring-white/10"
      >
        {/* Notch */}
        <div className="absolute left-1/2 top-0 z-10 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-black/90" />
        <div className="aspect-[9/19.5] overflow-hidden rounded-[2rem] bg-brand-900">
          {children}
        </div>
        {/* Side buttons */}
        <div className="absolute -left-[9px] top-24 h-8 w-[3px] rounded-full bg-black/70" />
        <div className="absolute -left-[9px] top-36 h-12 w-[3px] rounded-full bg-black/70" />
        <div className="absolute -right-[9px] top-28 h-16 w-[3px] rounded-full bg-black/70" />
      </motion.div>
    </motion.div>
  );
}
