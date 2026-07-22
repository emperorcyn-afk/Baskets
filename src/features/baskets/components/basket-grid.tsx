"use client";

import { useState, useEffect } from "react";

import type { Basket } from "../types";
import { getBaskets } from "../services/basket.service";
import { BasketCard } from "./basket-card";

type BasketGridProps = {
  showArchived?: boolean;
  onEdit?: (basket: Basket) => void;
  onArchive?: (basket: Basket) => void;
  onDelete?: (basket: Basket) => void;
  refreshKey?: number;
};

export function BasketGrid({ showArchived = false, onEdit, onArchive, onDelete, refreshKey }: BasketGridProps) {
  const [baskets, setBaskets] = useState<Basket[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBaskets = async () => {
      setLoading(true);
      try {
        const data = await getBaskets();
        setBaskets(data);
      } catch (error) {
        console.error("Error fetching baskets:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBaskets();
  }, [refreshKey]);

  if (loading) {
    return (
      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">
          {showArchived ? "Locked Baskets" : "Your Baskets"}
        </h2>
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

  if (baskets.length === 0) {
    return (
      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">
          {showArchived ? "Locked Baskets" : "Your Baskets"}
        </h2>
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-12 text-center">
          <p className="text-sm text-muted-foreground">
            {showArchived ? "No locked baskets." : "No baskets yet."}
          </p>
          {!showArchived && (
            <p className="text-xs text-muted-foreground">Create your first basket to get started.</p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight">
          {showArchived ? "Locked Baskets" : "Your Baskets"}
        </h2>
        <span className="text-sm text-muted-foreground">{baskets.length} {showArchived ? "locked" : "active"}</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3">
        {baskets.map((basket) => (
          <BasketCard
            key={basket.id}
            basket={basket}
            onEdit={onEdit}
            onArchive={onArchive}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  );
}
