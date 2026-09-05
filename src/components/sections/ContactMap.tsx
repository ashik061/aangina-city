"use client";

import { Phone, Mail, Globe, Clock, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { FacebookIcon } from "@/components/ui/FacebookIcon";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

function InfoRow({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Phone;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon size={19} className="mt-0.5 shrink-0 text-brand-600" />
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
        <div className="mt-0.5 text-base text-ink">{children}</div>
      </div>
    </div>
  );
}

export function ContactMap() {
  const { t } = useLanguage();
  const c = t.contact;

  return (
    <section className="bg-bg-soft py-24 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="mb-3 inline-block text-xs sm:text-sm font-semibold uppercase tracking-widest text-brand-600">
              {c.eyebrow}
            </span>
            <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl">{c.title}</h2>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <InfoRow icon={MapPin} label={c.marketingOfficeLabel}>
                {c.marketingOffice}
              </InfoRow>
              <InfoRow icon={MapPin} label={c.siteOfficeLabel}>
                {c.siteOffice}
              </InfoRow>
              <InfoRow icon={Phone} label={c.phoneLabel}>
                {siteConfig.phones.map((p) => (
                  <a key={p} href={`tel:${p}`} className="block hover:text-brand-700">
                    {p}
                  </a>
                ))}
              </InfoRow>
              <InfoRow icon={Mail} label={c.emailLabel}>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-700">
                  {siteConfig.email}
                </a>
              </InfoRow>
              <InfoRow icon={Globe} label={c.webLabel}>
                <a
                  href={siteConfig.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-700"
                >
                  {siteConfig.website.replace("https://", "")}
                </a>
              </InfoRow>
              <InfoRow icon={Clock} label={c.hoursLabel}>
                {c.hours}
              </InfoRow>
            </div>

            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={c.facebookLabel}
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-900 hover:text-brand-700"
            >
              <FacebookIcon size={20} />
              {c.facebookLabel}
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full min-h-[320px] items-center justify-center rounded-2xl border-2 border-dashed border-brand-900/15 bg-cream text-center">
              <div className="p-8">
                <MapPin size={32} className="mx-auto mb-3 text-brand-600" />
                <p className="text-sm font-medium text-muted">{c.mapPlaceholder}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
