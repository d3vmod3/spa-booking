import type { Metadata } from "next";

import { CTASection } from "@/components/sections/cta-section";
import { FAQSection } from "@/components/sections/faq-section";
import { PageHeader } from "@/components/sections/page-header";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Find answers to common Serenity Spa questions about arrival, customization, couples bookings, and cancellation policy.",
};

export default function FAQPage() {
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Everything you need before your visit."
        description="A simple guide to arrival, customization, amenities, and booking expectations."
      />
      <FAQSection />
      <CTASection />
    </>
  );
}
