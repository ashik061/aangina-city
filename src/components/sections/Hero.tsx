"use client";

import { ChevronDown, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { requestMasterPlanOnWhatsApp } from "@/lib/booking";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-brand-900"
    >
      {/* Background: the promo reel, muted, cropped and heavily scrimmed so
          it reads as a moving textured backdrop rather than competing with
          our own headline (the source video carries its own on-screen text). */}
      <div className="absolute inset-0">
        {siteConfig.hero.video && (
          <video
            className="h-full w-full object-cover opacity-45"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          >
            <source src={siteConfig.hero.video} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-900/85 via-brand-900/75 to-brand-900/95" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      <Container className="relative z-10 py-32">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="mb-5 inline-block rounded-full border border-lime-400/40 bg-white/5 px-4 py-1.5 text-xs sm:text-sm font-semibold uppercase tracking-widest text-lime-400 backdrop-blur-sm">
            {t.hero.eyebrow}
          </span>

          <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl">
            {t.hero.h1}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {t.hero.subheadline}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button as="a" href="#contact" variant="primary">
              {t.hero.ctaPrimary}
            </Button>
            <Button
              as="button"
              variant="secondary"
              onClick={requestMasterPlanOnWhatsApp}
              className="border-white/70 text-white hover:bg-white hover:text-brand-900"
            >
              {t.hero.ctaSecondary}
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {t.hero.trustChips.map((chip) => (
              <li
                key={chip}
                className="flex items-center gap-2 text-sm font-medium text-white/90"
              >
                <CheckCircle2 size={16} className="shrink-0 text-lime-400" />
                {chip}
              </li>
            ))}
          </ul>
        </motion.div>
      </Container>

      <a
        href="#why"
        aria-label={t.hero.scrollCue}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-white/70 transition-colors hover:text-white"
      >
        <span className="text-[11px] font-medium uppercase tracking-widest">
          {t.hero.scrollCue}
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.span>
      </a>
    </section>
  );
}
