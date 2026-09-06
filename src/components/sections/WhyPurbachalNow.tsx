"use client";

import { useRef } from "react";
import Image from "next/image";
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

  const image = siteConfig.gallery[2] ?? siteConfig.gallery[0];

  return (
    <section className="relative overflow-hidden bg-brand-900 py-24 sm:py-32">
      <div className="bg-leaf-pattern pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden="true" />

      <Container className="relative">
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

          <div ref={ref} className="relative lg:col-span-2">
            <Reveal delay={0.15}>
              <div className="relative aspect-4/5 overflow-hidden rounded-3xl shadow-card-hover ring-1 ring-white/10">
                <motion.div style={{ y }} className="absolute inset-0 -mt-8 -mb-8">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 32vw, 90vw"
                    className="object-cover"
                  />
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
