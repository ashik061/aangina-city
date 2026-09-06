"use client";

import { BadgeCheck } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { FacebookIcon } from "@/components/ui/FacebookIcon";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const { t } = useLanguage();

  const links = [
    { id: "home", label: t.nav.home },
    { id: "why", label: t.nav.why },
    { id: "project", label: t.nav.project },
    { id: "company", label: t.nav.company },
    { id: "contact", label: t.nav.contact },
  ];

  const socials = [
    { label: t.contact.facebookLabel, href: siteConfig.social.facebook, Icon: FacebookIcon },
    { label: t.contact.instagramLabel, href: siteConfig.social.instagram, Icon: InstagramIcon },
  ];

  return (
    <footer className="bg-brand-900 pt-16 pb-8 text-white/80">
      <Container>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo alt={t.footer.logoAlt} tone="light" className="h-11" />
            <p className="font-heading mt-4 text-lg font-semibold text-white">
              {t.footer.tagline}
            </p>
            <p className="mt-1 text-sm text-white/70">{t.footer.secondary}</p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-lime-400">
              <BadgeCheck size={15} />
              {t.footer.isoLabel}
            </div>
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

          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-lime-400">
              {t.contact.facebookLabel} & {t.contact.instagramLabel}
            </h3>
            <div className="mt-4 flex items-center gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 border-t border-white/10 pt-6 text-center text-xs text-white/60 sm:flex-row sm:justify-between sm:text-left">
          <p>{t.footer.copyright}</p>
          <a
            href={siteConfig.credit.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            {siteConfig.credit.label}
          </a>
        </div>
      </Container>
    </footer>
  );
}
