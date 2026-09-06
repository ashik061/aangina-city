"use client";

import { useRef } from "react";
import { MapPinned, LineChart, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const icons: Record<string, LucideIcon> = {
  future: MapPinned,
  appreciates: LineChart,
  peace: ShieldCheck,
};

export function WhyPurbachalNow() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section className="bg-brand-900 py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-3">
            <Reveal>
              <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-lime-400 sm:text-sm">
                {t.whyNow.eyebrow}
              </span>
              <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                {t.whyNow.title}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                {t.whyNow.intro}
              </p>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
              {t.whyNow.points.map((point, i) => {
                const Icon = icons[point.id] ?? ShieldCheck;
                return (
                  <Reveal key={point.id} delay={i * 0.1}>
                    <div className="border-t border-white/15 pt-5">
                      <Icon size={28} strokeWidth={1.75} className="text-lime-400" />
                      <h3 className="font-heading mt-4 text-lg font-bold text-white">
                        {point.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/75">
                        {point.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div ref={ref} className="relative mx-auto w-full max-w-[320px] lg:col-span-2 lg:max-w-none">
            <Reveal delay={0.15}>
              {/* Real 9:16 vertical reel, framed at its exact aspect ratio
                  (no cropping) instead of the 4:5 photo slot this used to be. */}
              <div className="relative aspect-9/16 overflow-hidden rounded-3xl shadow-card-hover ring-1 ring-white/10">
                <motion.div style={{ y }} className="absolute inset-0 -mt-8 -mb-8">
                  <video
                    className="h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-label={t.hero.videoAlt}
                  >
                    <source src={siteConfig.hero.video} type="video/mp4" />
                  </video>
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/70 via-transparent to-transparent" />
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
