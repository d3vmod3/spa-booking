import { Quote } from "lucide-react";

import type { Testimonial } from "@/data/testimonials";
import { Card } from "@/components/ui/card";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card className="h-full bg-white/85 p-6">
      <Quote className="h-8 w-8 text-primary/50" />
      <p className="mt-6 text-lg leading-8 text-foreground">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-8 border-t border-border pt-5">
        <p className="font-serif text-xl">{testimonial.name}</p>
        <p className="mt-1 text-sm text-muted-foreground">{testimonial.detail}</p>
      </div>
    </Card>
  );
}
