"use client";

import { ShieldCheck, MapPinned, TrendingUp, Leaf, FileCheck2, BadgeCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const icons: Record<string, LucideIcon> = {
  safe: ShieldCheck,
  connectivity: MapPinned,
  investment: TrendingUp,
  green: Leaf,
  ownership: FileCheck2,
  trusted: BadgeCheck,
};

// Deep-green feature tiles for the two standout points, cream for the rest.
const featureTiles = new Set(["investment", "trusted"]);

export function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section id="why" className="scroll-mt-24 bg-bg-soft py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} intro={t.why.intro} />

        <div className="why-bento mt-14">
          {t.why.items.map((item, i) => {
            const Icon = icons[item.id] ?? ShieldCheck;
            const feature = featureTiles.has(item.id);
            return (
              <Reveal key={item.id} delay={(i % 3) * 0.08} className="h-full">
                <div
                  data-area={item.id}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-8 ${
                    feature ? "bg-brand-900" : "bg-cream"
                  }`}
                >
                  {/* Soft gradient glow on hover */}
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 ${
                      feature ? "bg-lime-400/30" : "bg-brand-600/20"
                    }`}
                    aria-hidden="true"
                  />

                  <motion.div
                    whileHover={{ rotate: [0, -8, 8, 0] }}
                    transition={{ duration: 0.5 }}
                    className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
                      feature ? "bg-white/10" : "bg-white"
                    }`}
                  >
                    <Icon
                      size={24}
                      strokeWidth={2.25}
                      className={feature ? "text-lime-400" : "text-brand-700"}
                    />
                  </motion.div>

                  <h3
                    className={`font-heading relative mt-5 text-lg font-bold sm:text-xl ${
                      feature ? "text-white" : "text-ink"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`relative mt-2.5 text-sm leading-relaxed sm:text-base ${
                      feature ? "text-white/80" : "text-muted"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
