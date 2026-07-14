import type { Metadata } from "next";

import { CTASection } from "@/components/sections/cta-section";
import { PageHeader } from "@/components/sections/page-header";
import { ServicesSection } from "@/components/sections/services-section";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Serenity Spa's luxury massage, facial, body, sleep, and couples spa services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="A curated menu of restorative rituals."
        description="Choose a focused treatment or a long-form ritual, each prepared with warm hospitality and botanical materials."
      />
      <ServicesSection />
      <CTASection title="Not sure what to choose?" description="Reserve a consultation-style appointment and our concierge will match your goals to the right ritual." />
    </>
  );
}
