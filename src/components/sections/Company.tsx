"use client";

import Image from "next/image";
import { BadgeCheck, Building2, Users, FileCheck2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const icons: Record<string, LucideIcon> = {
  iso: BadgeCheck,
  ground: Building2,
  community: Users,
  docs: FileCheck2,
};

export function Company() {
  const { t } = useLanguage();

  return (
    <section id="company" className="scroll-mt-24 bg-bg py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal variantType="slide-left">
            {/* Two stacked photos rather than one, so the developer reads as
                more than a single stock shot. Each is framed at its own
                real aspect ratio so the whole photo stays visible (no
                cropping), and the stack is capped narrower than the full
                column so the photos read as a modest, tidy size. */}
            <div className="mx-auto flex max-w-md flex-col gap-5 lg:mx-0">
              <div className="relative aspect-1293/1093 overflow-hidden rounded-3xl shadow-card-hover">
                <Image
                  src={siteConfig.companyImages[0]}
                  alt={t.company.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 28rem, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-4/3 overflow-hidden rounded-3xl shadow-card-hover">
                <Image
                  src={siteConfig.companyImages[1]}
                  alt={t.company.imageAlt2}
                  fill
                  sizes="(min-width: 1024px) 28rem, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} variantType="slide-right">
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-brand-600 sm:text-sm">
              {t.company.eyebrow}
            </span>
            <h2 className="heading-accent font-heading text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              {t.company.title}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              {t.company.body}
            </p>

            <div className="mt-8 divide-y divide-brand-900/10 border-y border-brand-900/10">
              {t.company.trustPoints.map((point) => {
                const Icon = icons[point.id] ?? BadgeCheck;
                return (
                  <div key={point.id} className="flex items-start gap-4 py-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream">
                      <Icon size={20} className="text-brand-700" strokeWidth={2} />
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold text-ink">{point.title}</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted">
                        {point.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
