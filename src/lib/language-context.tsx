"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";
import { content, type Language, type SiteContent } from "@/content/site";
import { siteConfig } from "@/config/site";

const STORAGE_KEY = "aangina-lang";

type LanguageContextValue = {
  lang: Language;
  t: SiteContent;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(siteConfig.defaultLang);

  // Restore persisted preference on mount. Deliberately deferred to an
  // effect (rather than a lazy useState initializer) so the first client
  // render matches the statically-exported HTML before correcting to the
  // visitor's saved language — avoids a hydration mismatch.
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "en" || stored === "bn") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLangState(stored);
      }
    } catch {
      // localStorage unavailable (private mode, etc.) — fall back to default.
    }
  }, []);

  // Keep <html lang="..."> and the font-family switch in sync.
  useEffect(() => {
    document.documentElement.lang = content[lang].htmlLang;
    document.documentElement.dataset.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "en" ? "bn" : "en");
  }, [lang, setLang]);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, t: content[lang], setLang, toggleLang }),
    [lang, setLang, toggleLang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {/* "user" honours the OS/browser prefers-reduced-motion setting globally
          for every framer-motion animation, without touching each component. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
