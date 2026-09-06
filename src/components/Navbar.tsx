"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { Button } from "./ui/Button";
import { ScrollProgress } from "./ui/ScrollProgress";
import { Logo } from "./ui/Logo";

type SectionId = "home" | "why" | "project" | "company" | "contact";
const SECTION_IDS: SectionId[] = ["home", "why", "project", "company", "contact"];

export function Navbar() {
  const { t, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<SectionId>("home");
  // A link tapped inside the mobile menu closes the panel (an animated
  // height collapse) and needs to jump to a section at the same time. Doing
  // the browser's default hash-jump immediately, while the panel is still
  // collapsing, shifts the whole page mid-scroll: Chromium ends up
  // cancelling the scroll entirely (WebKit happens to tolerate it, which is
  // why this only showed up on some phones). Instead we suppress the
  // default jump, remember the target, and scroll to it manually once the
  // exit animation has actually finished (AnimatePresence's onExitComplete)
  // so the layout has already settled.
  const pendingScrollId = useRef<SectionId | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link for whichever section is currently in view.
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id as SectionId);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function handleMobileNavClick(e: MouseEvent<HTMLAnchorElement>, id: SectionId) {
    e.preventDefault();
    pendingScrollId.current = id;
    setMenuOpen(false);
  }

  function handleMenuExitComplete() {
    const id = pendingScrollId.current;
    pendingScrollId.current = null;
    if (id) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const links: { id: SectionId; label: string }[] = [
    { id: "home", label: t.nav.home },
    { id: "why", label: t.nav.why },
    { id: "project", label: t.nav.project },
    { id: "company", label: t.nav.company },
    { id: "contact", label: t.nav.contact },
  ];

  // Solid (white) once scrolled past the hero, or whenever the mobile menu
  // is open. Transparent at first landing, over the hero background image.
  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-white shadow-sm" : "bg-transparent"
      }`}
    >
      <ScrollProgress />
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-[height] duration-300 sm:px-8 ${
          solid ? "h-16" : "h-20"
        }`}
      >
        <a href="#home" aria-label={t.footer.logoAlt} className="flex items-center">
          <Logo
            alt={t.footer.logoAlt}
            tone={solid ? "dark" : "light"}
            className="h-10 transition-all duration-300 sm:h-12"
          />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`relative text-sm font-semibold transition-colors hover:text-brand-600 ${
                solid ? "text-ink" : "text-white drop-shadow-sm"
              }`}
            >
              {link.label}
              {active === link.id && (
                <motion.span
                  layoutId="nav-active"
                  className={`absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full ${
                    solid ? "bg-brand-600" : "bg-lime-400"
                  }`}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className={`rounded-lg border px-3 py-1.5 text-sm font-semibold transition-colors ${
              solid
                ? "border-brand-900/20 text-brand-900 hover:bg-brand-900/5"
                : "border-white/40 text-white hover:bg-white/10"
            }`}
          >
            {t.nav.languageToggle}
          </button>
          <Button as="a" href="#contact" variant="primary" className="px-5! py-2.5! text-sm!">
            {t.nav.bookVisit}
          </Button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
              solid ? "border-brand-900/20 text-brand-900" : "border-white/40 text-white"
            }`}
          >
            {t.nav.languageToggle}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className={`flex h-10 w-10 items-center justify-center rounded-lg ${
              solid ? "text-ink" : "text-white"
            }`}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence onExitComplete={handleMenuExitComplete}>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden bg-white shadow-lg lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pb-6 pt-2">
              {links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleMobileNavClick(e, link.id)}
                  className={`rounded-lg px-3 py-3 text-base font-semibold hover:bg-cream ${
                    active === link.id ? "text-brand-700" : "text-ink"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <Button
                as="a"
                href="#contact"
                variant="primary"
                onClick={(e) => handleMobileNavClick(e, "contact")}
                className="mt-3 justify-center"
              >
                {t.nav.bookVisit}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
