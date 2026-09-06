"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Modal } from "@/components/ui/Modal";

/** Full-bleed cinematic band: a poster with a pulsing play button that opens
 * the tour video in a lightbox, kept separate from ProjectDetails so it can
 * span the full viewport width without any overflow tricks on a parent. */
export function VirtualTour() {
  const { t } = useLanguage();
  const { virtualTour } = t.project;
  const [open, setOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-brand-900 py-20 sm:py-24">
      <div
        className="bg-leaf-pattern pointer-events-none absolute inset-0 opacity-[0.06]"
        aria-hidden="true"
      />
      <Container className="relative">
        <Reveal className="text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-lime-400 sm:text-sm">
            {t.project.eyebrow}
          </span>
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            {virtualTour.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-white/75 sm:text-lg">
            {virtualTour.body}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={virtualTour.playLabel}
            className="group relative mx-auto mt-10 flex aspect-video max-w-4xl items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-800 to-brand-900 shadow-card-hover ring-1 ring-white/10"
          >
            <motion.span
              animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.15, 0.5] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute h-20 w-20 rounded-full bg-white sm:h-24 sm:w-24"
              aria-hidden="true"
            />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
              <Play size={28} className="ml-1 text-brand-900" fill="currentColor" />
            </span>
          </button>
        </Reveal>
      </Container>

      <Modal open={open} onClose={() => setOpen(false)} closeLabel={virtualTour.closeLabel}>
        <div className="aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl">
          {open && (
            <video className="h-full w-full object-cover" controls autoPlay playsInline>
              <source src={siteConfig.tour.video} type="video/mp4" />
            </video>
          )}
        </div>
      </Modal>
    </section>
  );
}
