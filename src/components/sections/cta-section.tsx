import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

type CTASectionProps = {
  title?: string;
  description?: string;
};

export function CTASection({
  title = "Make time feel generous again.",
  description = "Choose your ritual, tell us what your body needs, and arrive to a room prepared around you.",
}: CTASectionProps) {
  return (
    <section className="px-5 py-20 sm:px-8">
      <Reveal className="mx-auto grid max-w-7xl items-center gap-8 rounded-lg border border-stone-200 bg-stone-950 px-6 py-10 text-stone-50 sm:px-10 lg:grid-cols-[1fr_auto] lg:py-12">
        <div>
          <h2 className="font-serif text-4xl leading-tight">{title}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-300 sm:text-base">
            {description}
          </p>
        </div>
        <Button asChild size="lg" className="bg-amber-100 text-stone-950 hover:bg-amber-200">
          <Link href="/book">Reserve Your Visit</Link>
        </Button>
      </Reveal>
    </section>
  );
}
