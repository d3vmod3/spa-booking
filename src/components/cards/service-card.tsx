import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Service } from "@/data/services";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <Card className="group h-full overflow-hidden bg-white/80 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary">
            <Icon className="h-5 w-5" />
          </span>
          <Badge variant="warm">{service.duration}</Badge>
        </div>
        <CardTitle className="font-serif text-2xl">{service.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="min-h-24 leading-7 text-muted-foreground">{service.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {service.highlights.map((highlight) => (
            <Badge key={highlight} variant="outline">
              {highlight}
            </Badge>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
          <span className="font-serif text-2xl text-foreground">{service.price}</span>
          <Link href="/book" className="inline-flex items-center gap-2 text-sm font-medium text-primary">
            Book <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
