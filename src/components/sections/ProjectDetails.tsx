"use client";

import { useState } from "react";
import Image from "next/image";
import {
  MapPin,
  Landmark,
  Droplets,
  Clapperboard,
  ParkingSquare,
  Building2,
  GraduationCap,
  Signpost,
  Trees,
  Recycle,
  MoonStar,
  Waves,
  ShieldCheck,
  Play,
  CheckCircle2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { requestMasterPlanOnWhatsApp } from "@/lib/booking";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const amenityIcons: Record<string, LucideIcon> = {
  graveyard: Landmark,
  water: Droplets,
  cineplex: Clapperboard,
  parking: ParkingSquare,
  bank: Building2,
  institute: GraduationCap,
  roads: Signpost,
  playground: Trees,
  waste: Recycle,
  mosque: MoonStar,
  lake: Waves,
  security: ShieldCheck,
};

function LocationConnectivity() {
  const { t } = useLanguage();
  const { location } = t.project;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
      <Reveal>
        <h3 className="font-heading text-2xl font-bold text-ink sm:text-3xl">{location.title}</h3>
        <ul className="mt-6 space-y-4">
          {location.items.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <MapPin size={20} className="mt-0.5 shrink-0 text-brand-600" />
              <span className="text-base leading-relaxed text-muted">{item}</span>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="flex h-full min-h-[280px] items-center justify-center rounded-2xl border-2 border-dashed border-brand-900/15 bg-cream text-center">
          <div className="p-8">
            <MapPin size={32} className="mx-auto mb-3 text-brand-600" />
            <p className="text-sm font-medium text-muted">{location.mapNote}</p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function Amenities() {
  const { t } = useLanguage();
  const { amenities } = t.project;

  return (
    <div>
      <Reveal>
        <h3 className="font-heading text-center text-2xl font-bold text-ink sm:text-3xl">
          {amenities.title}
        </h3>
      </Reveal>
      <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {amenities.items.map((item, i) => (
          <Reveal key={item.id} delay={(i % 4) * 0.06}>
            <div className="flex h-full flex-col items-center gap-3 rounded-2xl bg-cream p-5 text-center shadow-card transition-shadow hover:shadow-card-hover">
              <IconTile icon={amenityIcons[item.id] ?? ShieldCheck} size="sm" />
              <span className="text-sm font-semibold text-ink">{item.label}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function MasterPlan() {
  const { t } = useLanguage();
  const { masterPlan } = t.project;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
      <Reveal>
        <div className="flex aspect-4/3 items-center justify-center rounded-2xl border-2 border-dashed border-brand-900/15 bg-gradient-to-br from-cream to-white text-center">
          <div className="p-8">
            <Trees size={32} className="mx-auto mb-3 text-brand-600" />
            <p className="text-sm font-medium text-muted">{masterPlan.placeholder}</p>
          </div>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <h3 className="font-heading text-2xl font-bold text-ink sm:text-3xl">{masterPlan.title}</h3>
        <p className="mt-4 text-base leading-relaxed text-muted">{masterPlan.body}</p>
        <ul className="mt-6 space-y-3">
          {masterPlan.points.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-600" />
              <span className="text-base text-ink">{point}</span>
            </li>
          ))}
        </ul>
        <Button
          as="button"
          variant="primary"
          onClick={requestMasterPlanOnWhatsApp}
          className="mt-8"
        >
          {masterPlan.cta}
        </Button>
      </Reveal>
    </div>
  );
}

function VirtualTour() {
  const { t } = useLanguage();
  const { virtualTour } = t.project;
  const [playing, setPlaying] = useState(false);

  return (
    <Reveal>
      <h3 className="font-heading text-center text-2xl font-bold text-ink sm:text-3xl">
        {virtualTour.title}
      </h3>
      <p className="mx-auto mt-3 max-w-xl text-center text-base text-muted">{virtualTour.body}</p>

      <div className="relative mx-auto mt-8 aspect-video max-w-4xl overflow-hidden rounded-2xl bg-brand-900 shadow-card-hover">
        {playing ? (
          <video
            className="h-full w-full object-cover"
            controls
            autoPlay
            playsInline
          >
            <source src={siteConfig.tour.video} type="video/mp4" />
          </video>
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={virtualTour.playLabel}
            className="group flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-900 to-brand-700"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
              <Play size={28} className="ml-1 text-brand-900" fill="currentColor" />
            </span>
          </button>
        )}
      </div>
    </Reveal>
  );
}

function Gallery() {
  const { t } = useLanguage();

  return (
    <Reveal>
      <h3 className="font-heading text-center text-2xl font-bold text-ink sm:text-3xl">
        {t.project.gallery.title}
      </h3>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {siteConfig.gallery.map((img) => (
          <div
            key={img.src}
            className="relative aspect-square overflow-hidden rounded-2xl bg-cream shadow-card"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 640px) 25vw, 50vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </Reveal>
  );
}

export function ProjectDetails() {
  const { t } = useLanguage();

  return (
    <section id="project" className="bg-bg py-24 sm:py-28">
      <Container>
        <SectionHeading eyebrow={t.project.eyebrow} title={t.project.title} />

        <div className="mt-16 space-y-24">
          <LocationConnectivity />
          <Amenities />
          <MasterPlan />
          <VirtualTour />
          <Gallery />
        </div>
      </Container>
    </section>
  );
}
