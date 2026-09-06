"use client";

import { useRef, useState } from "react";
import { ChevronDown, CheckCircle2, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { requestMasterPlanOnWhatsApp } from "@/lib/booking";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);

  // A callback ref (not a JSX `muted` prop) sets the initial muted state once
  // when the element mounts, which is required for autoplay to be allowed.
  // Using a JSX prop instead would have React re-force it back to true on
  // every re-render, undoing the imperative toggle below.
  function attachVideoRef(el: HTMLVideoElement | null) {
    videoRef.current = el;
    if (el) el.muted = true;
  }

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  return (
    <section id="home" className="relative bg-bg pt-28 pb-20 sm:pt-32 sm:pb-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-xl"
          >
            <span className="mb-5 inline-block rounded-full border border-brand-900/15 bg-cream px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-700 sm:text-sm">
              {t.hero.eyebrow}
            </span>

            <h1 className="font-heading text-4xl font-bold leading-[1.15] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
              {t.hero.h1}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {t.hero.subheadline}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href="#contact" variant="primary">
                {t.hero.ctaPrimary}
              </Button>
              <Button as="button" variant="secondary" onClick={requestMasterPlanOnWhatsApp}>
                {t.hero.ctaSecondary}
              </Button>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {t.hero.trustChips.map((chip) => (
                <li key={chip} className="flex items-center gap-2 text-sm font-medium text-muted">
                  <CheckCircle2 size={16} className="shrink-0 text-brand-600" />
                  {chip}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:ml-auto lg:mr-0"
          >
            {/* Reel is a real 9:16 vertical video (720x1280), so the frame
                matches that exact aspect ratio, capped to a phone-reel width
                instead of stretching to fill the column. */}
            <div className="relative aspect-9/16 overflow-hidden rounded-3xl shadow-card-hover ring-1 ring-brand-900/10">
              {siteConfig.hero.video && (
                <video
                  ref={attachVideoRef}
                  className="h-full w-full object-cover"
                  autoPlay
                  loop
                  playsInline
                  aria-label={t.hero.videoAlt}
                >
                  <source src={siteConfig.hero.video} type="video/mp4" />
                </video>
              )}

              <button
                type="button"
                onClick={toggleSound}
                aria-label={muted ? t.hero.unmuteLabel : t.hero.muteLabel}
                className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
              >
                {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
              </button>
            </div>
          </motion.div>
        </div>
      </Container>

      <a
        href="#why"
        aria-label={t.hero.scrollCue}
        className="mx-auto mt-14 hidden max-w-max flex-col items-center gap-1 text-muted transition-colors hover:text-brand-700 sm:flex"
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
