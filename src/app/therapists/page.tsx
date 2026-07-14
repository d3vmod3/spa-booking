import type { Metadata } from "next";

import { CTASection } from "@/components/sections/cta-section";
import { PageHeader } from "@/components/sections/page-header";
import { TherapistsSection } from "@/components/sections/therapists-section";

export const metadata: Metadata = {
  title: "Therapists",
  description:
    "Meet the Serenity Spa therapists specializing in massage, facial sculpting, body rituals, and sleep therapy.",
};

export default function TherapistsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Therapists"
        title="Practitioners with refined hands and calm presence."
        description="Each therapist brings a distinct specialty, but every treatment begins the same way: with careful listening."
      />
      <TherapistsSection />
      <CTASection />
    </>
  );
}
