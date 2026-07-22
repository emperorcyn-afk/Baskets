"use client";

import { useState, useEffect } from "react";
import { CheckCircle2Icon, ClockIcon, XCircleIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { useTransactions } from "@/features/transactions/hooks/use-transactions";
import { formatDate, formatCurrency } from "../lib/format";

const statusConfig: Record<
  string,
  { label: string; variant: "default" | "secondary" | "destructive"; icon: typeof CheckCircle2Icon }
> = {
  completed: { label: "Completed", variant: "secondary", icon: CheckCircle2Icon },
  pending: { label: "Pending", variant: "default", icon: ClockIcon },
  failed: { label: "Failed", variant: "destructive", icon: XCircleIcon },
};

function ActivityRow({ activity }: { activity: { id: string; merchant: string | null; category: string; basket_id: string | null; amount: number; created_at: string; status: string } }) {
  const config = statusConfig[activity.status] || statusConfig.completed;
  const StatusIcon = config.icon;
  const isCredit = activity.amount > 0;

  return (
    <div className="flex items-center gap-4 border-b px-4 py-4 last:border-b-0 sm:px-6">
      <div
        className={`flex size-10 shrink-0 items-center justify-center rounded-full ${
          isCredit ? "bg-emerald-500/10 text-emerald-600" : "bg-muted text-muted-foreground"
        }`}
      >
        <span className="text-sm font-semibold">
          {activity.merchant ? activity.merchant.charAt(0) : activity.category.charAt(0)}
        </span>
      </div>

      <div className="grid min-w-0 flex-1 gap-1 sm:grid-cols-[1.2fr_1fr_0.8fr_auto] sm:items-center sm:gap-4">
        <div className="min-w-0">
          <p className="truncate font-medium">{activity.merchant || activity.category}</p>
          <p className="text-sm text-muted-foreground">{activity.category}</p>
        </div>

        <p className="text-sm text-muted-foreground sm:text-center">
          {activity.basket_id ? "Basket" : "—"}
        </p>

        <p
          className={`text-sm font-semibold tabular-nums sm:text-right ${
            isCredit ? "text-emerald-600" : "text-foreground"
          }`}
        >
          {isCredit ? "+" : ""}
          {formatCurrency(Math.abs(activity.amount))}
        </p>

        <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end sm:justify-center">
          <time className="text-xs text-muted-foreground sm:hidden">
            {formatDate(activity.created_at)}
          </time>
          <Badge variant={config.variant} className="gap-1">
            <StatusIcon />
            {config.label}
          </Badge>
        </div>
      </div>

      <time className="hidden shrink-0 text-xs text-muted-foreground sm:block">
        {formatDate(activity.created_at)}
      </time>
    </div>
  );
}

export function RecentActivity() {
  const [transactions, setTransactions] = useState<
    Array<{
      id: string;
      merchant: string | null;
      category: string;
      basket_id: string | null;
      amount: number;
      created_at: string;
      status: string;
    }>
  >([]);
  const [loading, setLoading] = useState(true);
  const { fetchTransactions } = useTransactions();

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchTransactions(10);
      setTransactions(data);
      setLoading(false);
    };

    loadData();
  }, [fetchTransactions]);

  if (loading) {
    return (
      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">Recent Activity</h2>
        <Card className="overflow-hidden py-0">
          <CardHeader className="border-b">
            <CardTitle className="text-base">Transactions</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-16 animate-pulse bg-muted/50" />
            ))}
          </CardContent>
        </Card>
      </section>
    );
  }

  if (transactions.length === 0) {
    return (
      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">Recent Activity</h2>
        <Card className="overflow-hidden py-0">
          <CardHeader className="border-b">
            <CardTitle className="text-base">Transactions</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-12 text-center">
              <p className="text-sm text-muted-foreground">No transactions yet.</p>
              <p className="text-xs text-muted-foreground">
                Your recent activity will appear here.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold tracking-tight">Recent Activity</h2>

      <Card className="overflow-hidden py-0">
        <CardHeader className="border-b">
          <CardTitle className="text-base">Transactions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {transactions.map((activity) => (
            <ActivityRow key={activity.id} activity={activity} />
          ))}
        </CardContent>
      </Card>
    </section>
  );
}
