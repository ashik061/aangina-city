"use client";

import { useRef, useState } from "react";
import { MapPinned, LineChart, ShieldCheck, Volume2, VolumeX } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const icons: Record<string, LucideIcon> = {
  future: MapPinned,
  appreciates: LineChart,
  peace: ShieldCheck,
};

export function WhyPurbachalNow() {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);

  // `muted` stays a plain constant boolean attribute in the JSX below (not
  // bound to the `muted` state), so it's part of the static HTML from the
  // first paint, which browsers require for autoplay-without-a-gesture to
  // be granted at all. Since its value never changes between renders,
  // React never re-touches it after mount, so the imperative toggle here
  // sticks. Setting `.muted = true` only via a ref/effect (no attribute in
  // the initial HTML) was the bug: the static export's video autoplayed
  // for the browser's native parser before React ever ran, so it was
  // evaluated as unmuted and blocked before any JS could intervene.
  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  return (
    <section className="bg-brand-900 py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-3">
            <Reveal>
              <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-lime-400 sm:text-sm">
                {t.whyNow.eyebrow}
              </span>
              <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                {t.whyNow.title}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                {t.whyNow.intro}
              </p>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
              {t.whyNow.points.map((point, i) => {
                const Icon = icons[point.id] ?? ShieldCheck;
                return (
                  <Reveal key={point.id} delay={i * 0.1}>
                    <div className="border-t border-white/15 pt-5">
                      <Icon size={28} strokeWidth={1.75} className="text-lime-400" />
                      <h3 className="font-heading mt-4 text-lg font-bold text-white">
                        {point.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/75">
                        {point.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-64 lg:col-span-2">
            <Reveal delay={0.15}>
              {/* Real 9:16 vertical reel, framed at its exact aspect ratio so
                  the whole frame is visible with no cropping, kept small on
                  purpose (no parallax overscan needed at this size). */}
              <div className="relative aspect-9/16 overflow-hidden rounded-3xl shadow-card-hover ring-1 ring-white/10">
                <video
                  ref={videoRef}
                  className="h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label={t.hero.videoAlt}
                >
                  <source src={siteConfig.hero.video} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/40 via-transparent to-transparent" />
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label={muted ? t.whyNow.unmuteLabel : t.whyNow.muteLabel}
                  className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
                >
                  {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
