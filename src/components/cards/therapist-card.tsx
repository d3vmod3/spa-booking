import Image from "next/image";

import type { Therapist } from "@/data/therapists";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

type TherapistCardProps = {
  therapist: Therapist;
};

export function TherapistCard({ therapist }: TherapistCardProps) {
  return (
    <Card className="overflow-hidden bg-white/85">
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <Image
          src={therapist.image}
          alt={therapist.name}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition duration-500 hover:scale-105"
        />
      </div>
      <div className="p-6">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-primary">
          {therapist.role}
        </p>
        <h3 className="mt-3 font-serif text-2xl">{therapist.name}</h3>
        <p className="mt-4 leading-7 text-muted-foreground">{therapist.bio}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {therapist.specialties.map((specialty) => (
            <Badge key={specialty} variant="outline">
              {specialty}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}
