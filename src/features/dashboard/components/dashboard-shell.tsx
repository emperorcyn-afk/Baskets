"use client";

import { useBasketDialogStore } from "@/stores";
import { BasketGrid } from "./basket-grid";
import { CreateBasketModal } from "@/features/baskets/components/create-basket-modal";

import { AutomationTimeline } from "./automation-timeline";
import { BalanceCard } from "./balance-card";
import { BottomNav } from "./bottom-nav";
import { DashboardHeader } from "./dashboard-header";
import { DashboardSidebar } from "./dashboard-sidebar";
import { RecentActivity } from "./recent-activity";

export function DashboardShell() {
  const refreshKey = useBasketDialogStore((s) => s.refreshKey);

  return (
    <div className="min-h-screen bg-muted/30 pb-20 xl:pb-0">
      <DashboardHeader />

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
          <main className="space-y-8">
            <BalanceCard />
            <BasketGrid refreshKey={refreshKey} />
            <AutomationTimeline />
            <RecentActivity />
          </main>

          <DashboardSidebar />
        </div>
      </div>

      <BottomNav />
      <CreateBasketModal />
    </div>
  );
}
