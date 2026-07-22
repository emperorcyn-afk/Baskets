import { PlusIcon, PlayIcon, SettingsIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { useBasketDialogStore } from "@/stores";

type Action = {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  variant: "default" | "outline";
  onClick?: () => void;
};

const actions: Action[] = [
  { label: "Create Basket", icon: PlusIcon, variant: "default", onClick: () => useBasketDialogStore.getState().open() },
  { label: "Run Automation", icon: PlayIcon, variant: "outline" },
  { label: "Settings", icon: SettingsIcon, variant: "outline" },
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {actions.map((action) => (
          <Button
            key={action.label}
            variant={action.variant}
            className="w-full justify-start"
            onClick={action.onClick}
          >
            <action.icon />
            {action.label}
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
