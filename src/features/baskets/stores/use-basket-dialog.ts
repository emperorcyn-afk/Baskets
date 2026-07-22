import { create } from "zustand";

type BasketDialogState = {
  isOpen: boolean;
  refreshKey: number;
  open: () => void;
  close: () => void;
  triggerRefresh: () => void;
};

export const useBasketDialogStore = create<BasketDialogState>((set) => ({
  isOpen: false,
  refreshKey: 0,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  triggerRefresh: () => set((s) => ({ refreshKey: s.refreshKey + 1 })),
}));
