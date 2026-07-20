import { baskets } from "../data/mock-data";

import { BasketCard } from "./basket-card";

export function BasketGrid() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight">My Baskets</h2>
        <span className="text-sm text-muted-foreground">{baskets.length} active</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3">
        {baskets.map((basket) => (
          <BasketCard key={basket.id} basket={basket} />
        ))}
      </div>
    </section>
  );
}
