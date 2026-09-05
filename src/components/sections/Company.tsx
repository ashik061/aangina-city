"use client";

import { BadgeCheck } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function Company() {
  const { t } = useLanguage();

  return (
    <section id="company" className="bg-brand-900 py-24 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-5 lg:gap-16">
          <Reveal className="lg:col-span-3">
            <span className="mb-3 inline-block text-xs sm:text-sm font-semibold uppercase tracking-widest text-lime-400">
              {t.company.eyebrow}
            </span>
            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              {t.company.title}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-white/85 sm:text-lg">
              {t.company.body}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="flex flex-col gap-4">
              {t.company.chips.map((chip) => (
                <div
                  key={chip}
                  className="flex items-center gap-3 rounded-xl bg-white/5 p-4 backdrop-blur-sm ring-1 ring-white/10"
                >
                  <BadgeCheck size={22} className="shrink-0 text-lime-400" />
                  <span className="font-semibold text-white">{chip}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
