"use client";

import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

/** Full-width cinematic band: the tour video plays inline, muted and
 * autoplaying, with native controls so a visitor can turn on sound, pause
 * or scrub through it, kept separate from ProjectDetails so it reads as
 * its own moment on the page. */
export function VirtualTour() {
  const { t } = useLanguage();
  const { virtualTour } = t.project;

  return (
    <section className="bg-brand-900 py-24 sm:py-32">
      <Container>
        <Reveal className="text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-lime-400 sm:text-sm">
            {t.project.eyebrow}
          </span>
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            {virtualTour.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-white/75 sm:text-lg">
            {virtualTour.body}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          {/* Tour video is 1268x718, not quite 16:9, so the frame matches
              its exact aspect ratio with no cropping or letterboxing. */}
          <div className="relative mx-auto mt-10 aspect-1268/718 max-w-4xl overflow-hidden rounded-2xl shadow-card-hover ring-1 ring-white/10">
            <video
              className="h-full w-full object-contain"
              autoPlay
              muted
              loop
              playsInline
              controls
              poster={siteConfig.tour.poster || undefined}
              aria-label={virtualTour.videoAlt}
            >
              <source src={siteConfig.tour.video} type="video/mp4" />
            </video>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
