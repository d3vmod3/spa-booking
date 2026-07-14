import { promotions } from "@/data/promotions";
import { PromotionCard } from "@/components/cards/promotion-card";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/sections/section-heading";

export function PromotionsSection() {
  return (
    <section className="bg-[#f6efe7] px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Promotions"
          title="Seasonal invitations to linger longer."
          description="Thoughtful offers for weekday resets, shared rituals, and skin rituals that build over time."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {promotions.map((promotion, index) => (
            <Reveal key={promotion.title} delay={index * 0.06}>
              <PromotionCard promotion={promotion} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
