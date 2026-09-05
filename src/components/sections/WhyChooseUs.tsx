"use client";

import { ShieldCheck, MapPinned, TrendingUp, Leaf, FileCheck2, BadgeCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";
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
    <section id="why" className="bg-bg-soft py-24 sm:py-28">
      <Container>
        <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.why.items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-2xl bg-cream p-7 shadow-card transition-shadow duration-300 hover:shadow-card-hover">
                <IconTile icon={icons[item.id] ?? ShieldCheck} />
                <h3 className="font-heading mt-5 text-lg font-bold text-ink sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
