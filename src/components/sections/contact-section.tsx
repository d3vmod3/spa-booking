import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/sections/section-heading";

const contactItems = [
  {
    icon: MapPin,
    label: "Address",
    value: "118 Pearl Garden Avenue, New York, NY",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (212) 555-0148",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@serenityspa.example",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon to Sat, 9 AM to 8 PM. Sun, 10 AM to 6 PM.",
  },
];

export function ContactSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
      <Reveal>
        <SectionHeading
          eyebrow="Contact"
          title="Your concierge for calm."
          description="Reach out for service guidance, group bookings, gift rituals, or accessibility needs before your visit."
        />
        <div className="mt-8 grid gap-4">
          {contactItems.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="flex gap-4 rounded-lg border border-border bg-white/75 p-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-medium text-foreground">{item.label}</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <Card className="bg-white/85 p-6 sm:p-8">
          <form className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium">
                Name
                <input className="h-12 rounded-lg border border-border bg-background px-4 outline-none ring-primary/20 transition focus:ring-4" placeholder="Your name" />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Email
                <input className="h-12 rounded-lg border border-border bg-background px-4 outline-none ring-primary/20 transition focus:ring-4" placeholder="you@example.com" />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-medium">
              Topic
              <input className="h-12 rounded-lg border border-border bg-background px-4 outline-none ring-primary/20 transition focus:ring-4" placeholder="Booking, gifting, or private event" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Message
              <textarea className="min-h-36 rounded-lg border border-border bg-background px-4 py-3 outline-none ring-primary/20 transition focus:ring-4" placeholder="How can we help?" />
            </label>
            <Button type="button" size="lg">Send Message</Button>
          </form>
        </Card>
      </Reveal>
    </section>
  );
}
