"use client";

import { motion } from "framer-motion";

type Step = { number: string; title: string; description: string };

/**
 * Horizontal stepper with numbered nodes and a connecting line that draws
 * itself as it scrolls into view; steps reveal in sequence.
 */
export function Stepper({ steps }: { steps: readonly Step[] }) {
  return (
    <div className="relative">
      {/* Connecting line: horizontal on desktop, vertical on mobile */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
        style={{ transformOrigin: "left" }}
        className="absolute left-6 right-6 top-6 hidden h-px bg-gradient-to-r from-lime-500 via-brand-600 to-lime-500 sm:block"
      />
      <motion.span
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
        style={{ transformOrigin: "top" }}
        className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-lime-500 via-brand-600 to-lime-500 sm:hidden"
      />

      <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-4 sm:gap-6">
        {steps.map((step, i) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.18, ease: "easeOut" }}
            className="relative flex gap-4 sm:flex-col sm:gap-0"
          >
            <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-lime-400 to-brand-700 font-heading text-base font-bold text-white shadow-card">
              {step.number}
            </span>
            <div className="sm:mt-5">
              <h3 className="font-heading text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
