"use client";

import { Card, CardContent } from "@/components/ui/card";

import type { Basket } from "@/features/baskets/types";
import {
  Wallet,
  Home,
  Car,
  Briefcase,
  Plane,
  GraduationCap,
  Shield,
  UtensilsCrossed,
  PiggyBank,
  Heart,
  BookOpen,
  TrendingUp,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Wallet,
  Home,
  Car,
  Briefcase,
  Plane,
  GraduationCap,
  Shield,
  UtensilsCrossed,
  PiggyBank,
  Heart,
  BookOpen,
  TrendingUp,
};

type DashboardBasketCardProps = {
  basket: Basket;
};

export function BasketCard({ basket }: DashboardBasketCardProps) {
  const Icon = iconMap[basket.icon] || Wallet;
  const percentage = Math.min(Math.round((basket.balance / basket.target_amount) * 100), 100);

  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div
            className="flex size-10 items-center justify-center rounded-xl"
            style={{ backgroundColor: `color-mix(in oklch, ${basket.color} 15%, transparent)` }}
          >
            <span style={{ color: basket.color }}>
              <Icon className="size-5" />
            </span>
          </div>
          <span className="text-sm font-medium text-muted-foreground tabular-nums">
            {percentage}%
          </span>
        </div>

        <div className="space-y-1">
          <p className="font-medium">{basket.name}</p>
          <p className="text-lg font-semibold tabular-nums">
            {new Intl.NumberFormat("en-US", {
              style: "currency",
              currency: "USD",
              minimumFractionDigits: 2,
            }).format(basket.balance)}
          </p>
        </div>

        <div className="space-y-2">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${percentage}%`, backgroundColor: basket.color }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>
              Goal:{" "}
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                minimumFractionDigits: 2,
              }).format(basket.target_amount)}
            </span>
            <span>{percentage}% complete</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
