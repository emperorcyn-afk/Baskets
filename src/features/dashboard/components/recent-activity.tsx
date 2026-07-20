import { CheckCircle2Icon, ClockIcon, XCircleIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import type { Activity, ActivityStatus } from "../data/mock-data";
import { recentActivities } from "../data/mock-data";
import { formatCurrency } from "../lib/format";

const statusConfig: Record<
  ActivityStatus,
  { label: string; variant: "default" | "secondary" | "destructive"; icon: typeof CheckCircle2Icon }
> = {
  completed: { label: "Completed", variant: "secondary", icon: CheckCircle2Icon },
  pending: { label: "Pending", variant: "default", icon: ClockIcon },
  failed: { label: "Failed", variant: "destructive", icon: XCircleIcon },
};

function ActivityRow({ activity }: { activity: Activity }) {
  const config = statusConfig[activity.status];
  const StatusIcon = config.icon;
  const isCredit = activity.amount > 0;

  return (
    <div className="flex items-center gap-4 border-b px-4 py-4 last:border-b-0 sm:px-6">
      <div
        className={`flex size-10 shrink-0 items-center justify-center rounded-full ${
          isCredit ? "bg-emerald-500/10 text-emerald-600" : "bg-muted text-muted-foreground"
        }`}
      >
        <span className="text-sm font-semibold">{activity.merchant.charAt(0)}</span>
      </div>

      <div className="grid min-w-0 flex-1 gap-1 sm:grid-cols-[1.2fr_1fr_0.8fr_auto] sm:items-center sm:gap-4">
        <div className="min-w-0">
          <p className="truncate font-medium">{activity.merchant}</p>
          <p className="text-sm text-muted-foreground">{activity.category}</p>
        </div>

        <p className="text-sm text-muted-foreground sm:text-center">{activity.basket}</p>

        <p
          className={`text-sm font-semibold tabular-nums sm:text-right ${
            isCredit ? "text-emerald-600" : "text-foreground"
          }`}
        >
          {isCredit ? "+" : ""}
          {formatCurrency(Math.abs(activity.amount))}
        </p>

        <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end sm:justify-center">
          <time className="text-xs text-muted-foreground sm:hidden">{activity.date}</time>
          <Badge variant={config.variant} className="gap-1">
            <StatusIcon />
            {config.label}
          </Badge>
        </div>
      </div>

      <time className="hidden shrink-0 text-xs text-muted-foreground sm:block">{activity.date}</time>
    </div>
  );
}

export function RecentActivity() {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold tracking-tight">Recent Activity</h2>

      <Card className="overflow-hidden py-0">
        <CardHeader className="border-b">
          <CardTitle className="text-base">Transactions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {recentActivities.map((activity) => (
            <ActivityRow key={activity.id} activity={activity} />
          ))}
        </CardContent>
      </Card>
    </section>
  );
}
