"use client";

import { useLanguage } from "@/lib/language-context";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";

export function Stats() {
  const { t } = useLanguage();

  return (
    <section className="relative z-20 bg-brand-900 py-12 sm:py-14">
      <Container>
        <Reveal>
          <div className="grid grid-cols-2 divide-white/15 sm:grid-cols-4 sm:divide-x">
            {t.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center gap-1.5 px-4 py-4 text-center sm:py-2"
              >
                <span className="font-heading text-2xl font-bold text-white sm:text-3xl">
                  <CountUp value={stat.value} />
                </span>
                <span className="text-xs font-medium text-white/70 sm:text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
