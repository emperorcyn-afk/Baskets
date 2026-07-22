"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

import { BasketDialog, BasketGrid } from "@/features/baskets/components";
import { useBaskets } from "@/features/baskets/hooks/use-baskets";
import type { BasketFormValues } from "@/features/baskets/schemas/basket.schema";
import type { Basket } from "@/features/baskets/types";

export default function BasketsPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [editBasket, setEditBasket] = useState<Basket | null>(null);
  const [deleteBasket, setDeleteBasket] = useState<Basket | null>(null);
  const [deleteInput, setDeleteInput] = useState("");
  const [deleteError, setDeleteError] = useState("");

  const { create, update, archive, delete: deleteBasketFn } = useBaskets();

  const handleCreate = async (values: BasketFormValues) => {
    await create(values);
    setCreateOpen(false);
  };

  const handleEdit = async (values: BasketFormValues) => {
    if (editBasket) {
      await update(editBasket.id, values);
      setEditBasket(null);
    }
  };

  const handleArchive = async (basket: Basket) => {
    await archive(basket.id);
  };

  const handleDelete = async () => {
    if (!deleteBasket) return;
    if (deleteInput.toLowerCase() !== "delete") {
      setDeleteError("Please type 'delete' to confirm");
      return;
    }
    const success = await deleteBasketFn(deleteBasket.id);
    if (success) {
      setDeleteBasket(null);
      setDeleteInput("");
      setDeleteError("");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Your Baskets</h1>
          <p className="text-sm text-muted-foreground">
            Organize your savings into baskets and track progress.
          </p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="size-4" />
          Create Basket
        </Button>
      </div>

      <BasketGrid
        onEdit={(basket) => setEditBasket(basket)}
        onArchive={handleArchive}
        onDelete={(basket) => {
          setDeleteBasket(basket);
          setDeleteInput("");
          setDeleteError("");
        }}
      />

      <BasketDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        mode="create"
        onSubmit={handleCreate}
      />

      <BasketDialog
        open={!!editBasket}
        onOpenChange={(open) => !open && setEditBasket(null)}
        basket={editBasket ?? undefined}
        mode="edit"
        onSubmit={handleEdit}
      />

      <Dialog open={!!deleteBasket} onOpenChange={(open) => !open && setDeleteBasket(null)}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Delete Basket</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete the basket &ldquo;
              {deleteBasket?.name}&rdquo; and all associated data.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <Field>
              <FieldLabel htmlFor="delete-confirm">
                Type <span className="font-mono font-semibold">delete</span> to confirm
              </FieldLabel>
              <FieldContent>
                <Input
                  id="delete-confirm"
                  value={deleteInput}
                  onChange={(e) => {
                    setDeleteInput(e.target.value);
                    setDeleteError("");
                  }}
                  placeholder="delete"
                  autoComplete="off"
                />
              </FieldContent>
              <FieldError errors={deleteError ? [{ message: deleteError }] : []} />
            </Field>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteBasket(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete Basket
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
