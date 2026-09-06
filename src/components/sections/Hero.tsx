"use client";

import { ChevronDown, CheckCircle2, BadgeCheck, MapPinned } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { requestMasterPlanOnWhatsApp } from "@/lib/booking";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { GlassChip } from "@/components/ui/GlassChip";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 pt-28 pb-16 sm:pt-32"
    >
      {/* Ambient texture: soft lime glow + subtle leaf pattern, kept behind content */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-lime-500/20 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="bg-leaf-pattern absolute inset-0 opacity-[0.06]" />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-xl"
          >
            <span className="mb-5 inline-block rounded-full border border-lime-400/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-lime-400 backdrop-blur-sm sm:text-sm">
              {t.hero.eyebrow}
            </span>

            <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              {t.hero.h1}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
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

          <div className="relative flex justify-center lg:justify-end">
            <PhoneMockup>
              {siteConfig.hero.video && (
                <video
                  className="h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={siteConfig.hero.poster || undefined}
                  aria-label={t.hero.videoAlt}
                >
                  <source src={siteConfig.hero.video} type="video/mp4" />
                </video>
              )}
            </PhoneMockup>

            {t.hero.floatingChips[0] && (
              <GlassChip
                icon={BadgeCheck}
                className="absolute -left-2 top-10 sm:left-0"
                floatDelay={0}
              >
                {t.hero.floatingChips[0]}
              </GlassChip>
            )}
            {t.hero.floatingChips[1] && (
              <GlassChip
                icon={MapPinned}
                className="absolute -right-2 bottom-16 sm:right-0"
                floatDelay={1.2}
              >
                {t.hero.floatingChips[1]}
              </GlassChip>
            )}
          </div>
        </div>
      </Container>

      <a
        href="#why"
        aria-label={t.hero.scrollCue}
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/70 transition-colors hover:text-white sm:flex"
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
