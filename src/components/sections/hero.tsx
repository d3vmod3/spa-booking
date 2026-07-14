import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-stone-950 text-white">
      <Image
        src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1800&q=85"
        alt="Luxury spa treatment room with candles and towels"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,20,18,0.82)_0%,rgba(18,20,18,0.44)_48%,rgba(18,20,18,0.18)_100%)]" />
      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center px-5 py-20 sm:px-8">
        <Reveal className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
            <Sparkles className="h-4 w-4 text-amber-200" />
            Private rituals, thoughtful care, luminous calm
          </div>
          <h1 className="mt-8 font-serif text-6xl leading-[0.96] sm:text-7xl lg:text-8xl">
            Serenity Spa
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-100 sm:text-xl">
            A modern wellness house where botanical therapies, precise touch,
            and hotel-level hospitality restore your natural rhythm.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-amber-100 text-stone-950 hover:bg-amber-200">
              <Link href="/book">
                Book Appointment <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
