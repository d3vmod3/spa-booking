import Link from "next/link";

import { services } from "@/data/services";
import { ServiceCard } from "@/components/cards/service-card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/sections/section-heading";

type ServicesSectionProps = {
  preview?: boolean;
};

export function ServicesSection({ preview = false }: ServicesSectionProps) {
  const visibleServices = preview ? services.slice(0, 3) : services;

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Treatments"
          title="Rituals composed with quiet precision."
          description="Every service is shaped by consultation, intentional pacing, and materials selected for their sensory quality."
        />
        {preview ? (
          <Button asChild variant="outline">
            <Link href="/services">View All Services</Link>
          </Button>
        ) : null}
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleServices.map((service, index) => (
          <Reveal key={service.slug} delay={index * 0.05}>
            <ServiceCard service={service} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
