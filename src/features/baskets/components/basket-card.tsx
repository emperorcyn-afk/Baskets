"use client";

import {
  Pencil,
  Archive,
  RotateCcw,
  Trash2,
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

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import type { Basket } from "../types";
import { formatCurrency } from "@/features/dashboard/lib/format";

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

type BasketCardProps = {
  basket: Basket;
  onEdit?: (basket: Basket) => void;
  onArchive?: (basket: Basket) => void;
  onDelete?: (basket: Basket) => void;
};

export function BasketCard({ basket, onEdit, onArchive, onDelete }: BasketCardProps) {
  const Icon = iconMap[basket.icon] || Wallet;
  const percentage = Math.min(Math.round((basket.balance / basket.target_amount) * 100), 100);
  const isLocked = basket.is_locked;

  return (
    <Card className={cn("transition-shadow hover:shadow-md", isLocked && "opacity-60")}>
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
          <div className="flex items-center gap-1">
            {onEdit && !isLocked && (
              <Button
                variant="ghost"
                size="icon"
                className="size-7"
                onClick={() => onEdit(basket)}
                aria-label={`Edit ${basket.name}`}
              >
                <Pencil className="size-3.5" />
              </Button>
            )}
            {onArchive && !isLocked && (
              <Button
                variant="ghost"
                size="icon"
                className="size-7"
                onClick={() => onArchive(basket)}
                aria-label={`Lock ${basket.name}`}
              >
                <Archive className="size-3.5" />
              </Button>
            )}
            {onArchive && isLocked && (
              <Button
                variant="ghost"
                size="icon"
                className="size-7"
                onClick={() => onArchive(basket)}
                aria-label={`Unlock ${basket.name}`}
              >
                <RotateCcw className="size-3.5" />
              </Button>
            )}
            {onDelete && (
              <Button
                variant="ghost"
                size="icon"
                className="size-7 text-destructive hover:text-destructive"
                onClick={() => onDelete(basket)}
                aria-label={`Delete ${basket.name}`}
              >
                <Trash2 className="size-3.5" />
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <p className="font-medium">{basket.name}</p>
          <p className="text-lg font-semibold tabular-nums">
            {formatCurrency(basket.balance)}
          </p>
          {basket.description && (
            <p className="line-clamp-1 text-sm text-muted-foreground">{basket.description}</p>
          )}
        </div>

        <div className="space-y-2">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${percentage}%`, backgroundColor: basket.color }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Goal: {formatCurrency(basket.target_amount)}</span>
            <span>{percentage}% complete</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
