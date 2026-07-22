"use client";

import { useState, useEffect } from "react";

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

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { basketSchema, type BasketFormValues } from "../schemas/basket.schema";
import type { Basket } from "../types";

const ICONS = [
  { value: "Wallet", label: "Wallet", Icon: Wallet },
  { value: "Home", label: "Home", Icon: Home },
  { value: "Car", label: "Car", Icon: Car },
  { value: "Briefcase", label: "Briefcase", Icon: Briefcase },
  { value: "Plane", label: "Plane", Icon: Plane },
  { value: "GraduationCap", label: "Education", Icon: GraduationCap },
  { value: "Shield", label: "Emergency", Icon: Shield },
  { value: "UtensilsCrossed", label: "Food", Icon: UtensilsCrossed },
  { value: "PiggyBank", label: "Savings", Icon: PiggyBank },
  { value: "Heart", label: "Health", Icon: Heart },
  { value: "BookOpen", label: "Learning", Icon: BookOpen },
  { value: "TrendingUp", label: "Investment", Icon: TrendingUp },
] as const;

const COLORS = [
  { value: "#6366f1", label: "Indigo" },
  { value: "#8b5cf6", label: "Violet" },
  { value: "#ec4899", label: "Pink" },
  { value: "#ef4444", label: "Red" },
  { value: "#f97316", label: "Orange" },
  { value: "#eab308", label: "Yellow" },
  { value: "#22c55e", label: "Green" },
  { value: "#06b6d4", label: "Cyan" },
  { value: "#3b82f6", label: "Blue" },
  { value: "#64748b", label: "Slate" },
] as const;

type BasketDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  basket?: Basket | null;
  onSubmit: (values: BasketFormValues) => Promise<void>;
  mode: "create" | "edit";
};

export function BasketDialog({ open, onOpenChange, basket, onSubmit, mode }: BasketDialogProps) {
  const [name, setName] = useState(basket?.name ?? "");
  const [icon, setIcon] = useState(basket?.icon ?? "Wallet");
  const [color, setColor] = useState(basket?.color ?? "#6366f1");
  const [targetAmount, setTargetAmount] = useState(basket?.target_amount?.toString() ?? "0");
  const [balance, setBalance] = useState(
    basket?.balance?.toString() ?? "0"
  );
  const [description, setDescription] = useState(basket?.description ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (basket) {
      setName(basket.name);
      setIcon(basket.icon);
      setColor(basket.color);
      setTargetAmount(basket.target_amount.toString());
      setBalance(basket.balance.toString());
      setDescription(basket.description ?? "");
    } else {
      setName("");
      setIcon("Wallet");
      setColor("#6366f1");
      setTargetAmount("0");
      setBalance("0");
      setDescription("");
    }
    setErrors({});
  }, [basket, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});

    const result = basketSchema.safeParse({
      name,
      icon,
      color,
      target_amount: targetAmount,
      balance: balance,
      description: description || undefined,
    });

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as string;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }
      setErrors(fieldErrors);
      setSubmitting(false);
      return;
    }

    await onSubmit(result.data);
    setSubmitting(false);
    onOpenChange(false);
  };

  const selectedIcon = ICONS.find((i) => i.value === icon);
  const SelectedIcon = selectedIcon?.Icon;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{mode === "create" ? "Create Basket" : "Edit Basket"}</DialogTitle>
          <DialogDescription>
            {mode === "create"
              ? "Set up a new basket to start saving toward your goal."
              : "Update your basket details below."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <FieldGroup className="gap-5">
            <Field>
              <FieldLabel htmlFor="basket-name">Name</FieldLabel>
              <FieldContent>
                <Input
                  id="basket-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Vacation Fund"
                  maxLength={100}
                  aria-invalid={!!errors.name}
                />
              </FieldContent>
              <FieldError errors={errors.name ? [{ message: errors.name }] : []} />
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel>Icon</FieldLabel>
                <FieldContent>
                  <Select value={icon} onValueChange={setIcon}>
                    <SelectTrigger>
                      <SelectValue>
                        <span className="flex items-center gap-2">
                          {SelectedIcon && <SelectedIcon className="size-4" style={{ color }} />}
                          {selectedIcon?.label}
                        </span>
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {ICONS.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          <span className="flex items-center gap-2">
                            <item.Icon className="size-4" />
                            {item.label}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FieldContent>
              </Field>

              <Field>
                <FieldLabel>Color</FieldLabel>
                <FieldContent>
                  <Select value={color} onValueChange={setColor}>
                    <SelectTrigger>
                      <SelectValue>
                        <span className="flex items-center gap-2">
                          <span
                            className="size-4 rounded-full border"
                            style={{ backgroundColor: color }}
                          />
                          {COLORS.find((c) => c.value === color)?.label}
                        </span>
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {COLORS.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          <span className="flex items-center gap-2">
                            <span
                              className="size-4 rounded-full border"
                              style={{ backgroundColor: item.value }}
                            />
                            {item.label}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FieldContent>
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="target-amount">Target Amount</FieldLabel>
                <FieldContent>
                  <Input
                    id="target-amount"
                    type="number"
                    inputMode="decimal"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                    min="0"
                    step="0.01"
                    aria-invalid={!!errors.target_amount}
                  />
                </FieldContent>
                <FieldError errors={errors.target_amount ? [{ message: errors.target_amount }] : []} />
              </Field>

              <Field>
                <FieldLabel htmlFor="balance">Current Balance</FieldLabel>
                <FieldContent>
                  <Input
                    id="balance"
                    type="number"
                    inputMode="decimal"
                    value={balance}
                    onChange={(e) => setBalance(e.target.value)}
                    min="0"
                    step="0.01"
                    aria-invalid={!!errors.balance}
                  />
                </FieldContent>
                <FieldError errors={errors.balance ? [{ message: errors.balance }] : []} />
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="basket-description">Description (optional)</FieldLabel>
              <FieldContent>
                <Input
                  id="basket-description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What are you saving for?"
                  maxLength={500}
                />
              </FieldContent>
              <FieldDescription>Max 500 characters</FieldDescription>
            </Field>
          </FieldGroup>

          <DialogFooter className="mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting
                ? "Saving..."
                : mode === "create"
                  ? "Create Basket"
                  : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
