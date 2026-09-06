"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

/**
 * Vertical connected timeline: a line linking dots, revealing top to bottom
 * as it scrolls into view. Used for Location & Connectivity bullets.
 */
export function Timeline({ items }: { items: string[] }) {
  return (
    <ul className="relative">
      <motion.span
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
        style={{ transformOrigin: "top" }}
        className="absolute left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-brand-600 via-lime-500/60 to-transparent"
      />
      {items.map((item, i) => (
        <motion.li
          key={item}
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
          className="relative flex items-start gap-4 pb-7 pl-0 last:pb-0"
        >
          <span className="relative z-10 mt-0.5 flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full bg-white ring-2 ring-brand-600">
            <MapPin size={11} className="text-brand-600" strokeWidth={2.5} />
          </span>
          <span className="pt-0.5 text-base leading-relaxed text-muted">{item}</span>
        </motion.li>
      ))}
    </ul>
  );
}
