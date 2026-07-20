import { ArrowDownLeftIcon, ArrowUpRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { dashboardUser } from "../data/mock-data";
import { formatCurrency } from "../lib/format";

export function BalanceCard() {
  return (
    <Card className="overflow-hidden border-0 bg-linear-to-br from-foreground to-foreground/85 text-background shadow-lg ring-0">
      <CardContent className="space-y-6 p-6 sm:p-8">
        <div className="space-y-1">
          <p className="text-sm font-medium text-background/70">Total Balance</p>
          <p className="text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">
            {formatCurrency(dashboardUser.totalBalance)}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            size="lg"
            className="bg-background text-foreground hover:bg-background/90"
          >
            <ArrowDownLeftIcon />
            Add Funds
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-background/20 bg-transparent text-background hover:bg-background/10 hover:text-background"
          >
            <ArrowUpRightIcon />
            Transfer
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
