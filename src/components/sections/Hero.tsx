"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { requestMasterPlanOnWhatsApp } from "@/lib/booking";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative flex min-h-[85vh] items-center overflow-hidden">
      <Image
        src={siteConfig.hero.bg}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
        aria-hidden="true"
      />
      {/* Scrim: a soft green glow confined to the top-right corner only, so
          the left side of the photo stays untouched and blends naturally.
          A short, neutral fade behind just the navbar row keeps the logo
          and nav links readable without darkening the rest of the image. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_65%_at_top_right,_rgba(20,83,45,0.5)_0%,_rgba(20,83,45,0)_70%)]" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 to-transparent" />

      <Container className="relative z-10 py-28 text-center sm:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto max-w-4xl"
        >
          <span className="mb-5 inline-block rounded-full border border-lime-400/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-lime-400 backdrop-blur-sm sm:text-sm">
            {t.hero.eyebrow}
          </span>

          {/* English is longer than the Bangla original, so it gets its own
              (smaller) size scale to still land on one line from tablet up,
              inside the wider max-w-4xl wrapper above. */}
          <h1
            className={`font-heading font-bold leading-[1.15] tracking-tight text-white ${
              t.lang === "en" ? "text-3xl sm:text-4xl lg:text-[3.2rem]" : "text-4xl sm:text-5xl lg:text-[3.4rem]"
            }`}
            style={{ textShadow: "0 2px 12px rgba(0, 0, 0, 0.4)" }}
          >
            {t.hero.h1}
          </h1>

          <p
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white sm:text-lg"
            style={{ textShadow: "0 1px 8px rgba(0, 0, 0, 0.35)" }}
          >
            {t.hero.subheadline}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {/* Equal min-width on both so "Get the Master Plan" (longer
                text, outline style) and "Book a Site Visit" (shorter,
                filled) read as the same size instead of the outline one
                looking smaller/lighter next to the solid one. */}
            <Button as="a" href="#contact" variant="primary" className="min-w-56">
              {t.hero.ctaPrimary}
            </Button>
            <Button
              as="button"
              variant="secondaryOnDark"
              onClick={requestMasterPlanOnWhatsApp}
              className="min-w-56"
            >
              {t.hero.ctaSecondary}
            </Button>
          </div>
        </motion.div>
      </Container>

      <a
        href="#why"
        aria-label={t.hero.scrollCue}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/70 transition-colors hover:text-white sm:flex"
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
