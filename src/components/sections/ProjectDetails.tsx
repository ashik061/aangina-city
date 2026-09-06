"use client";

import Image from "next/image";
import {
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
  CheckCircle2,
  Car,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { requestMasterPlanOnWhatsApp } from "@/lib/booking";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Timeline } from "@/components/ui/Timeline";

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
    <div>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal variantType="slide-left">
          <h3 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
            {location.title}
          </h3>
          <p className="mt-2 text-base text-muted">{location.intro}</p>
          <div className="mt-8">
            <Timeline items={[...location.items]} />
          </div>
        </Reveal>
        <Reveal delay={0.1} variantType="slide-right">
          {/* The map graphic itself has a green rectangular border baked in;
              a matching green CSS border on this rounded card lets the two
              borders read as one continuous frame instead of the image's
              sharp corners clashing with the card's rounded ones. */}
          <div className="relative aspect-1429/1101 overflow-hidden rounded-3xl border-4 border-brand-900 shadow-card-hover">
            <Image
              src={siteConfig.mapImage}
              alt={location.title}
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
          <p className="mt-4 text-center text-sm font-medium text-muted">{location.mapNote}</p>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <h4 className="font-heading mt-16 text-center text-xl font-bold text-ink sm:text-2xl">
          {location.distances.title}
        </h4>
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {location.distances.items.map((item, i) => (
            <Reveal key={item.landmark} delay={i * 0.06}>
              <div className="group flex h-full items-center gap-3 rounded-2xl bg-brand-900 p-4 shadow-card transition-transform duration-300 hover:-translate-y-1">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors duration-300 group-hover:bg-lime-400/20">
                  <Car size={19} className="text-lime-400" strokeWidth={2} />
                </span>
                <div className="min-w-0">
                  <span className="font-heading block text-lg font-bold leading-none text-white">
                    {item.time}
                  </span>
                  <span className="mt-1 block text-xs font-medium leading-snug text-white/70">
                    {item.landmark}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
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
      <Reveal className="text-center">
        <h3 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
          {amenities.title}
        </h3>
        <p className="mx-auto mt-2 max-w-xl text-base text-muted">{amenities.intro}</p>
      </Reveal>
      <div className="amenity-grid mt-12">
        {amenities.items.map((item, i) => (
          <Reveal key={item.id} delay={(i % 4) * 0.06}>
            <div className="group flex h-full flex-col items-center gap-3 rounded-2xl bg-cream p-5 text-center shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-lime-400 group-hover:to-brand-700">
                {(() => {
                  const Icon = amenityIcons[item.id] ?? ShieldCheck;
                  return (
                    <Icon
                      size={22}
                      strokeWidth={2}
                      className="text-brand-700 transition-colors duration-300 group-hover:text-white"
                    />
                  );
                })()}
              </div>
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
  const hasImage = Boolean(siteConfig.masterPlanImage);

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
      <Reveal variantType="slide-left">
        <div className="group relative aspect-4/3 overflow-hidden rounded-3xl border border-brand-900/10 bg-gradient-to-br from-cream to-white shadow-card">
          {hasImage ? (
            <Image
              src={siteConfig.masterPlanImage}
              alt={masterPlan.imageAlt}
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-center">
              <div className="p-8">
                <Trees size={32} className="mx-auto mb-3 text-brand-600" />
                <p className="text-sm font-medium text-muted">{masterPlan.placeholder}</p>
              </div>
            </div>
          )}
        </div>
      </Reveal>
      <Reveal delay={0.1} variantType="slide-right">
        <h3 className="font-heading text-2xl font-bold text-ink sm:text-3xl">{masterPlan.title}</h3>
        <p className="mt-4 text-base leading-relaxed text-muted">{masterPlan.body}</p>
        <ul className="mt-6 space-y-3">
          {masterPlan.points.map((point, i) => (
            <motion.li
              key={point}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.12 }}
              className="flex items-start gap-3"
            >
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-600" />
              <span className="text-base text-ink">{point}</span>
            </motion.li>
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
    <section id="project" className="scroll-mt-24 bg-bg py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={t.project.eyebrow} title={t.project.title} />

        <div className="mt-16 space-y-24">
          <LocationConnectivity />
          <Amenities />
          <MasterPlan />
          <Gallery />
        </div>
      </Container>
    </section>
  );
}
