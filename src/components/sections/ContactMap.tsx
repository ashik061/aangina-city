"use client";

import { Phone, Mail, Globe, Clock, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { FacebookIcon } from "@/components/ui/FacebookIcon";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

function InfoCard({
  icon: Icon,
  label,
  children,
  delay = 0,
}: {
  icon: typeof Phone;
  label: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="flex h-full items-start gap-4 rounded-2xl bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cream">
          <Icon size={19} className="text-brand-600" />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
          <div className="mt-1 text-base text-ink">{children}</div>
        </div>
      </div>
    </Reveal>
  );
}

export function ContactMap() {
  const { t } = useLanguage();
  const c = t.contact;

  return (
    <section className="bg-bg-soft py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={c.eyebrow} title={c.title} align="left" />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-3">
            <InfoCard icon={MapPin} label={c.corporateOfficeLabel}>
              {c.corporateOffice}
            </InfoCard>
            <InfoCard icon={MapPin} label={c.siteOfficeLabel} delay={0.05}>
              {c.siteOffice}
            </InfoCard>
            <InfoCard icon={Phone} label={c.phoneLabel} delay={0.1}>
              {siteConfig.phones.map((p) => (
                <a key={p} href={`tel:${p}`} className="block hover:text-brand-700">
                  {p}
                </a>
              ))}
            </InfoCard>
            <InfoCard icon={Mail} label={c.emailLabel} delay={0.15}>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-700">
                {siteConfig.email}
              </a>
            </InfoCard>
            <InfoCard icon={Globe} label={c.webLabel} delay={0.2}>
              <a
                href={siteConfig.website}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-700"
              >
                {siteConfig.website.replace("https://", "")}
              </a>
            </InfoCard>
            <InfoCard icon={Clock} label={c.hoursLabel} delay={0.25}>
              {c.hours}
            </InfoCard>

            <Reveal delay={0.3} className="flex items-center gap-6 sm:col-span-2">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={c.facebookLabel}
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-900 hover:text-brand-700"
              >
                <FacebookIcon size={20} />
                {c.facebookLabel}
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={c.instagramLabel}
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-900 hover:text-brand-700"
              >
                <InstagramIcon size={20} />
                {c.instagramLabel}
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.1} variantType="slide-right" className="lg:col-span-2">
            <div className="relative flex h-full min-h-[280px] items-center justify-center overflow-hidden rounded-3xl border border-brand-900/10 bg-cream text-center">
              <div className="p-8">
                <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-card">
                  <MapPin size={26} className="text-brand-600" />
                </span>
                <p className="text-sm font-medium text-muted">{c.mapPlaceholder}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
