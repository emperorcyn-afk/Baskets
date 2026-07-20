import { Card, CardContent } from "@/components/ui/card";

import type { Basket } from "../data/mock-data";
import { formatCurrency } from "../lib/format";

type BasketCardProps = {
  basket: Basket;
};

export function BasketCard({ basket }: BasketCardProps) {
  const percentage = Math.min(Math.round((basket.balance / basket.goal) * 100), 100);
  const Icon = basket.icon;

  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div
            className="flex size-10 items-center justify-center rounded-xl"
            style={{ backgroundColor: `color-mix(in oklch, ${basket.color} 15%, transparent)` }}
          >
            <Icon className="size-5" style={{ color: basket.color }} />
          </div>
          <span className="text-sm font-medium text-muted-foreground tabular-nums">
            {percentage}%
          </span>
        </div>

        <div className="space-y-1">
          <p className="font-medium">{basket.name}</p>
          <p className="text-lg font-semibold tabular-nums">{formatCurrency(basket.balance)}</p>
        </div>

        <div className="space-y-2">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${percentage}%`, backgroundColor: basket.color }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Goal: {formatCurrency(basket.goal)}</span>
            <span>{percentage}% complete</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
