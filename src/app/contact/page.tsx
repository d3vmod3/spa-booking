import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/contact-section";
import { PageHeader } from "@/components/sections/page-header";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Serenity Spa for appointments, gift rituals, private events, and concierge support.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Speak with the Serenity Spa concierge."
        description="For bookings, group rituals, gifting, and accessibility needs, our team is ready to help."
      />
      <ContactSection />
    </>
  );
}
