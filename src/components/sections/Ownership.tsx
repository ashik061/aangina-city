"use client";

import { useLanguage } from "@/lib/language-context";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stepper } from "@/components/ui/Stepper";

export function Ownership() {
  const { t } = useLanguage();

  return (
    <section className="bg-bg py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={t.ownership.eyebrow} title={t.ownership.title} />
        <div className="mt-16">
          <Stepper steps={t.ownership.steps} />
        </div>
      </Container>
    </section>
  );
}
