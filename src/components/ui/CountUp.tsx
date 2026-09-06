"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const ARABIC_DIGITS = "0123456789";
const BENGALI_DIGITS = "০১২৩৪৫৬৭৮৯";

function toArabicNumber(run: string): number {
  const arabic = run
    .split("")
    .map((ch) => {
      const bIdx = BENGALI_DIGITS.indexOf(ch);
      return bIdx >= 0 ? ARABIC_DIGITS[bIdx] : ch;
    })
    .join("");
  return Number(arabic);
}

function toDigitScript(n: number, script: "arabic" | "bengali"): string {
  const s = String(Math.round(n));
  if (script === "arabic") return s;
  return s
    .split("")
    .map((ch) => BENGALI_DIGITS[ARABIC_DIGITS.indexOf(ch)] ?? ch)
    .join("");
}

/**
 * Animates a single numeric run inside `value` from 0 up to its target when
 * scrolled into view, preserving any prefix/suffix text and digit script
 * (Arabic or Bengali numerals). Values with more than one digit run (e.g.
 * "ISO 9001:2015") render statically since a partial count-up would look odd.
 */
export function CountUp({ value, duration = 1.4 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState<string | null>(null);

  const match = value.match(/([\d০-৯]+)/g);
  const single = match && match.length === 1 ? match[0] : null;

  useEffect(() => {
    if (!single || !inView || reduceMotion) return;

    const target = toArabicNumber(single);
    const script = /[০-৯]/.test(single) ? "bengali" : "arabic";
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      const formatted = value.replace(single, toDigitScript(current, script));
      setDisplay(formatted);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [single, inView, reduceMotion, value, duration]);

  if (!single || reduceMotion) {
    return <span ref={ref}>{value}</span>;
  }

  const script = /[০-৯]/.test(single) ? "bengali" : "arabic";
  return <span ref={ref}>{display ?? value.replace(single, toDigitScript(0, script))}</span>;
}
