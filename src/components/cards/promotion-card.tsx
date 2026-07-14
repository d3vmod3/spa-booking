import { Gift } from "lucide-react";

import type { Promotion } from "@/data/promotions";
import { Card } from "@/components/ui/card";

type PromotionCardProps = {
  promotion: Promotion;
};

export function PromotionCard({ promotion }: PromotionCardProps) {
  return (
    <Card className="h-full bg-white/85 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-primary">
            {promotion.eyebrow}
          </p>
          <h3 className="mt-3 font-serif text-3xl">{promotion.title}</h3>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-amber-100 text-stone-800">
          <Gift className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-5 leading-7 text-muted-foreground">{promotion.description}</p>
      <p className="mt-8 border-t border-border pt-5 text-sm font-semibold text-foreground">
        {promotion.value}
      </p>
    </Card>
  );
}
