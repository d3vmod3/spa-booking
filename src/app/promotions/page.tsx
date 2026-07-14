import type { Metadata } from "next";

import { CTASection } from "@/components/sections/cta-section";
import { PageHeader } from "@/components/sections/page-header";
import { PromotionsSection } from "@/components/sections/promotions-section";

export const metadata: Metadata = {
  title: "Promotions",
  description:
    "Discover Serenity Spa seasonal offers for treatments, couples rituals, and facial packages.",
};

export default function PromotionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Promotions"
        title="Seasonal offers with a sense of occasion."
        description="Thoughtful invitations for guests who want to make their spa ritual a little more generous."
      />
      <PromotionsSection />
      <CTASection />
    </>
  );
}
