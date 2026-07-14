import Link from "next/link";

import { therapists } from "@/data/therapists";
import { TherapistCard } from "@/components/cards/therapist-card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/sections/section-heading";

type TherapistsSectionProps = {
  preview?: boolean;
};

export function TherapistsSection({ preview = false }: TherapistsSectionProps) {
  const visibleTherapists = preview ? therapists.slice(0, 3) : therapists;

  return (
    <section className="bg-[#eef4ef] px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Therapists"
            title="Guided by people who listen first."
            description="Our practitioners combine technical skill with a hospitality mindset, reading pace, pressure, and presence carefully."
          />
          {preview ? (
            <Button asChild variant="outline">
              <Link href="/therapists">Meet The Team</Link>
            </Button>
          ) : null}
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {visibleTherapists.map((therapist, index) => (
            <Reveal key={therapist.name} delay={index * 0.06}>
              <TherapistCard therapist={therapist} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
