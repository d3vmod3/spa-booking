import type { Metadata } from "next";

import { BookingStepper } from "@/components/sections/booking-stepper";
import { PageHeader } from "@/components/sections/page-header";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Use Serenity Spa's static booking UI to choose a treatment, therapist, and preferred appointment time.",
};

export default function BookPage() {
  return (
    <>
      <PageHeader
        eyebrow="Book Appointment"
        title="Plan your visit in a few calm steps."
        description="This UI-only flow previews how guests can select a treatment, therapist, and preferred time."
      />
      <section className="px-5 py-20 sm:px-8">
        <BookingStepper />
      </section>
    </>
  );
}
