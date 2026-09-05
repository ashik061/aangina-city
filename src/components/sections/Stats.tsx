"use client";

import { useLanguage } from "@/lib/language-context";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function Stats() {
  const { t } = useLanguage();

  return (
    <section className="relative -mt-16 z-20 sm:-mt-20">
      <Container>
        <Reveal>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-brand-900/10 shadow-card sm:grid-cols-4">
            {t.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center gap-1.5 bg-white px-4 py-8 text-center sm:py-10"
              >
                <span className="font-heading text-2xl font-bold text-brand-900 sm:text-3xl">
                  {stat.value}
                </span>
                <span className="text-xs font-medium text-muted sm:text-sm">{stat.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
