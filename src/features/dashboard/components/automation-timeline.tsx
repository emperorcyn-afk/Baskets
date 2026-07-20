import {
  ArrowDownIcon,
  BellRingIcon,
  BanknoteIcon,
  WorkflowIcon,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { automationSteps } from "../data/mock-data";

const stepIcons = [BanknoteIcon, WorkflowIcon, ArrowDownIcon, BellRingIcon];

export function AutomationTimeline() {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold tracking-tight">Upcoming Automations</h2>

      <Card>
        <CardHeader className="border-b">
          <CardTitle className="text-base">Next salary allocation</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <ol className="relative space-y-0">
            {automationSteps.map((step, index) => {
              const Icon = stepIcons[index];
              const isLast = index === automationSteps.length - 1;

              return (
                <li key={step.id} className="relative flex gap-4 pb-8 last:pb-0">
                  {!isLast && (
                    <span
                      className="absolute top-10 left-[19px] h-[calc(100%-2.5rem)] w-px bg-border"
                      aria-hidden
                    />
                  )}

                  <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border bg-background shadow-sm">
                    <Icon className="size-4 text-primary" />
                  </div>

                  <div className="min-w-0 flex-1 space-y-1 pt-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-medium">{step.label}</p>
                      <time className="text-xs text-muted-foreground">{step.time}</time>
                    </div>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </CardContent>
      </Card>
    </section>
  );
}
