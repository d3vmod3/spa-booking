import type { Metadata } from "next";
import { Leaf, ShieldCheck, Sparkles } from "lucide-react";

import { CTASection } from "@/components/sections/cta-section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionHeading } from "@/components/sections/section-heading";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Serenity Spa's luxury wellness philosophy, hospitality standards, and restorative approach.",
};

const pillars = [
  {
    title: "Measured Hospitality",
    description:
      "Arrival, consultation, treatment, and recovery are paced so guests never feel rushed.",
    icon: ShieldCheck,
  },
  {
    title: "Botanical Intelligence",
    description:
      "Our materials are selected for texture, aroma, skin feel, and ritual quality.",
    icon: Leaf,
  },
  {
    title: "Elegant Restraint",
    description:
      "The experience is calm, minimal, and sensory without visual or procedural noise.",
    icon: Sparkles,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A wellness house for unhurried restoration."
        description="Serenity Spa was created for guests who want care that feels personal, polished, and deeply quiet."
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <SectionHeading
            eyebrow="Philosophy"
            title="Luxury is attention, not excess."
            description="Every room, scent, towel, temperature, and touchpoint is chosen to reduce friction. Our team designs each visit around how you want to feel when you leave."
          />
        </Reveal>
        <div className="grid gap-5">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;

            return (
              <Reveal key={pillar.title} delay={index * 0.06}>
                <div className="rounded-lg border border-border bg-white/80 p-6">
                  <Icon className="h-6 w-6 text-primary" />
                  <h2 className="mt-5 font-serif text-2xl">{pillar.title}</h2>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
      <CTASection />
    </>
  );
}
