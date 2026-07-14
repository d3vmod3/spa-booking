import { CTASection } from "@/components/sections/cta-section";
import { FAQSection } from "@/components/sections/faq-section";
import { GalleryGrid } from "@/components/sections/gallery-grid";
import { Hero } from "@/components/sections/hero";
import { PromotionsSection } from "@/components/sections/promotions-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { TherapistsSection } from "@/components/sections/therapists-section";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection preview />
      <TherapistsSection preview />
      <GalleryGrid />
      <PromotionsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
