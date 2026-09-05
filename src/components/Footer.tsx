"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const { t } = useLanguage();

  const links = [
    { id: "home", label: t.nav.home },
    { id: "why", label: t.nav.why },
    { id: "project", label: t.nav.project },
    { id: "company", label: t.nav.company },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <footer className="bg-brand-900 pt-16 pb-8 text-white/80">
      <Container>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <div className="inline-flex rounded-xl bg-white p-2">
              <Image
                src={siteConfig.logo}
                alt={t.footer.logoAlt}
                width={56}
                height={62}
                className="h-12 w-auto"
              />
            </div>
            <p className="font-heading mt-4 text-lg font-semibold text-white">
              {t.footer.tagline}
            </p>
            <p className="mt-1 text-sm text-white/70">{t.footer.secondary}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-lime-400">
              {t.footer.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {links.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="text-sm hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-lime-400">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.phones.map((p) => (
                <li key={p}>
                  <a href={`tel:${p}`} className="hover:text-white">
                    {p}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {siteConfig.website.replace("https://", "")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 border-t border-white/10 pt-6 text-center text-xs text-white/60 sm:flex-row sm:justify-between sm:text-left">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.credit}</p>
        </div>
      </Container>
    </footer>
  );
}
