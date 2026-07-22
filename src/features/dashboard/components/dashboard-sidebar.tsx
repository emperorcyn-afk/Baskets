"use client";

import { useState, useEffect } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { formatCurrency } from "../lib/format";
import { useTransactions } from "@/features/transactions/hooks/use-transactions";

import { QuickActions } from "./quick-actions";

function SpendingTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; payload: { color: string } }>;
}) {
  if (!active || !payload?.length) return null;

  const item = payload[0];

  return (
    <div className="rounded-lg border bg-popover px-3 py-2 text-sm shadow-md">
      <p className="font-medium">{item.name}</p>
      <p className="text-muted-foreground">{formatCurrency(item.value)}</p>
    </div>
  );
}

export function DashboardSidebar() {
  const [spendingData, setSpendingData] = useState<
    Array<{ category: string; value: number; color: string }>
  >([]);
  const [totalSpent, setTotalSpent] = useState(0);
  const [budgetRemaining, setBudgetRemaining] = useState(0);
  const [loading, setLoading] = useState(true);
  const { fetchMonthlySpending, fetchTotalSpent, fetchBudgetRemaining } = useTransactions();

  useEffect(() => {
    const loadData = async () => {
      const [spending, spent, remaining] = await Promise.all([
        fetchMonthlySpending(),
        fetchTotalSpent(),
        fetchBudgetRemaining(10000),
      ]);
      setSpendingData(spending);
      setTotalSpent(spent);
      setBudgetRemaining(remaining);
      setLoading(false);
    };

    loadData();
  }, [fetchMonthlySpending, fetchTotalSpent, fetchBudgetRemaining]);

  if (loading) {
    return (
      <aside className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Monthly Spending</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="mx-auto aspect-square w-full max-w-[220px] animate-pulse rounded-full bg-muted/50" />
            <div className="space-y-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-4 w-full animate-pulse rounded bg-muted/50" />
              ))}
            </div>
          </CardContent>
        </Card>
        <QuickActions />
      </aside>
    );
  }

  if (spendingData.length === 0) {
    return (
      <aside className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Monthly Spending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-12 text-center">
              <p className="text-sm text-muted-foreground">No spending data yet.</p>
              <p className="text-xs text-muted-foreground">
                Transactions will appear here once recorded.
              </p>
            </div>
          </CardContent>
        </Card>
        <QuickActions />
      </aside>
    );
  }

  return (
    <aside className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Monthly Spending</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="mx-auto aspect-square w-full max-w-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={spendingData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {spendingData.map((entry) => (
                    <Cell key={entry.category} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<SpendingTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2">
            {spendingData.map((item) => (
              <div key={item.category} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-muted-foreground">{item.category}</span>
                </div>
                <span className="font-medium tabular-nums">{formatCurrency(item.value)}</span>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-muted/50 p-4">
            <p className="text-sm text-muted-foreground">Budget Remaining</p>
            <p className="text-2xl font-semibold tabular-nums">{formatCurrency(budgetRemaining)}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {formatCurrency(totalSpent)} spent this month
            </p>
          </div>
        </CardContent>
      </Card>

      <QuickActions />
    </aside>
  );
}
