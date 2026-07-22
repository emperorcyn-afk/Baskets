"use client";

import { toast } from "sonner";

import { BasketDialog } from "./basket-dialog";
import { useBasketDialogStore } from "../stores/use-basket-dialog";
import { createBasket } from "../services/basket.service";
import { useBaskets } from "../hooks/use-baskets";
import { type BasketFormValues } from "../schemas/basket.schema";

export function CreateBasketModal() {
  const isOpen = useBasketDialogStore((s) => s.isOpen);
  const onOpenChange = (open: boolean) => {
    if (!open) {
      useBasketDialogStore.getState().close();
    }
  };
  const triggerRefresh = useBasketDialogStore((s) => s.triggerRefresh);
  const { fetchAll } = useBaskets();

  const handleSubmit = async (values: BasketFormValues) => {
    const result = await createBasket(values);
    if (result) {
      triggerRefresh();
      fetchAll();
      toast.success("Basket created successfully");
    } else {
      toast.error("Failed to create basket. Please try again.");
    }
  };

  return (
    <BasketDialog
      open={isOpen}
      onOpenChange={onOpenChange}
      onSubmit={handleSubmit}
      mode="create"
    />
  );
}
