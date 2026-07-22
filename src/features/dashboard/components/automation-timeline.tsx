"use client";

import { useState, useEffect } from "react";
import {
  ArrowDownIcon,
  BellRingIcon,
  BanknoteIcon,
  WorkflowIcon,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stepIcons = [BanknoteIcon, WorkflowIcon, ArrowDownIcon, BellRingIcon];

export function AutomationTimeline() {
  const [steps, setSteps] = useState<Array<{ id: string; label: string; description: string; time: string }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
    setSteps([]);
  }, []);

  if (loading) {
    return (
      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">Upcoming Automations</h2>
        <Card>
          <CardHeader className="border-b">
            <CardTitle className="text-base">Next salary allocation</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-16 animate-pulse rounded-lg bg-muted/50" />
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    );
  }

  if (steps.length === 0) {
    return (
      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">Upcoming Automations</h2>
        <Card>
          <CardHeader className="border-b">
            <CardTitle className="text-base">Automation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-12 text-center">
              <p className="text-sm text-muted-foreground">No automations set up yet.</p>
              <p className="text-xs text-muted-foreground">
                Set up rules to automate your savings.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold tracking-tight">Upcoming Automations</h2>

      <Card>
        <CardHeader className="border-b">
          <CardTitle className="text-base">Next salary allocation</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <ol className="relative space-y-0">
            {steps.map((step, index) => {
              const Icon = stepIcons[index % stepIcons.length];
              const isLast = index === steps.length - 1;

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
