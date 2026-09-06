"use client";

import { ShieldCheck, MapPinned, TrendingUp, Leaf, FileCheck2, BadgeCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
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

export function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section id="why" className="scroll-mt-24 bg-bg-soft py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} intro={t.why.intro} />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.why.items.map((item, i) => {
            const Icon = icons[item.id] ?? ShieldCheck;
            return (
              <Reveal key={item.id} delay={(i % 3) * 0.08} className="h-full">
                <div className="group h-full rounded-2xl bg-cream p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:bg-brand-900 hover:shadow-card-hover sm:p-8">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white transition-colors duration-300 group-hover:bg-white/10">
                    <Icon
                      size={24}
                      strokeWidth={2.25}
                      className="text-brand-700 transition-colors duration-300 group-hover:text-lime-400"
                    />
                  </div>

                  <h3 className="font-heading mt-5 text-lg font-bold text-ink transition-colors duration-300 group-hover:text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted transition-colors duration-300 group-hover:text-white/80 sm:text-base">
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
