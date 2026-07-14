export type Testimonial = {
  name: string;
  detail: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Maya Chen",
    detail: "Monthly member",
    quote:
      "Serenity Spa feels like checking into a quiet suite where every detail has already been thought through.",
  },
  {
    name: "Julian Reed",
    detail: "Couples ritual guest",
    quote:
      "The pacing, scent, lighting, and service were impeccable. It was restorative without ever feeling clinical.",
  },
  {
    name: "Alina Torres",
    detail: "Facial guest",
    quote:
      "My skin looked radiant for days, but the real luxury was how calm I felt walking out.",
  },
];
