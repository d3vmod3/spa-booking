import Link from "next/link";
import { Camera, Mail, MapPin, Phone } from "lucide-react";

import { navItems } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="border-t border-border bg-stone-950 text-stone-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="font-serif text-3xl">Serenity Spa</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-stone-300">
            A luxury wellness house for thoughtful rituals, refined bodywork,
            and quiet recovery in the heart of the city.
          </p>
          <div className="mt-6 flex gap-3">
            <a className="grid h-10 w-10 place-items-center rounded-full border border-stone-700" href="https://instagram.com" aria-label="Instagram">
              <Camera className="h-4 w-4" />
            </a>
            <a className="grid h-10 w-10 place-items-center rounded-full border border-stone-700" href="mailto:hello@serenityspa.example" aria-label="Email Serenity Spa">
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-stone-400">
            Explore
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-stone-300 transition hover:text-white">
                {item.label}
              </Link>
            ))}
            <Link href="/book" className="text-sm text-stone-300 transition hover:text-white">
              Book
            </Link>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-stone-400">
            Concierge
          </p>
          <div className="mt-5 space-y-4 text-sm text-stone-300">
            <p className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 text-amber-200" />
              118 Pearl Garden Avenue, New York, NY
            </p>
            <p className="flex gap-3">
              <Phone className="mt-1 h-4 w-4 text-amber-200" />
              +1 (212) 555-0148
            </p>
            <p className="flex gap-3">
              <Mail className="mt-1 h-4 w-4 text-amber-200" />
              hello@serenityspa.example
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-stone-800 px-5 py-5 text-center text-xs text-stone-500">
        Copyright 2026 Serenity Spa. Crafted for calm.
      </div>
    </footer>
  );
}
