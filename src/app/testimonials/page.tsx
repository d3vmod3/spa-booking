import type { Metadata } from "next";

import { CTASection } from "@/components/sections/cta-section";
import { PageHeader } from "@/components/sections/page-header";
import { TestimonialsSection } from "@/components/sections/testimonials-section";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read guest testimonials about Serenity Spa's luxury treatments and restorative atmosphere.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Testimonials"
        title="Guest impressions, softly spoken."
        description="Serenity Spa is designed for the kind of care people remember after the day has moved on."
      />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
