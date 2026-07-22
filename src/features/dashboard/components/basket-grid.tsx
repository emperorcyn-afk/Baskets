"use client";

import { useState, useEffect } from "react";

import { BasketCard } from "./basket-card";

import { getBaskets } from "@/features/baskets/services/basket.service";
import type { Basket } from "@/features/baskets/types";

type BasketGridProps = {
  baskets?: Basket[];
  refreshKey?: number;
};

export function BasketGrid({ baskets, refreshKey }: BasketGridProps) {
  const [localBaskets, setLocalBaskets] = useState<Basket[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (baskets && baskets.length > 0) {
      setLocalBaskets(baskets);
      setLoading(false);
      return;
    }

    const fetchBaskets = async () => {
      try {
        const data = await getBaskets();
        setLocalBaskets(data);
      } catch (error) {
        console.error("Error fetching baskets:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBaskets();
  }, [baskets, refreshKey]);

  if (loading) {
    return (
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight">My Baskets</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-40 animate-pulse rounded-xl bg-muted/50"
            />
          ))}
        </div>
      </section>
    );
  }

  if (localBaskets.length === 0) {
    return (
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight">My Baskets</h2>
        </div>
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-12 text-center">
          <p className="text-sm text-muted-foreground">No baskets yet.</p>
          <p className="text-xs text-muted-foreground">Create your first basket to get started.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight">My Baskets</h2>
        <span className="text-sm text-muted-foreground">{localBaskets.length} active</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3">
        {localBaskets.map((basket) => (
          <BasketCard key={basket.id} basket={basket} />
        ))}
      </div>
    </section>
  );
}
