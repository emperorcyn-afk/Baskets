"use client";

import { useCallback } from "react";

import {
  getBaskets,
  getActiveBaskets,
  getArchivedBaskets,
  createBasket,
  updateBasket,
  lockBasket,
  unlockBasket,
  deleteBasket as deleteBasketService,
} from "../services/basket.service";

export function useBaskets() {
  const fetchAll = useCallback(async () => {
    return getBaskets();
  }, []);

  const fetchActive = useCallback(async () => {
    return getActiveBaskets();
  }, []);

  const fetchArchived = useCallback(async () => {
    return getArchivedBaskets();
  }, []);

  const create = useCallback(async (input: Parameters<typeof createBasket>[0]) => {
    return createBasket(input);
  }, []);

  const update = useCallback(async (id: string, input: Parameters<typeof updateBasket>[1]) => {
    return updateBasket(id, input);
  }, []);

  const archive = useCallback(async (id: string) => {
    return lockBasket(id);
  }, []);

  const unarchive = useCallback(async (id: string) => {
    return unlockBasket(id);
  }, []);

  const deleteBasket = useCallback(async (id: string) => {
    return deleteBasketService(id);
  }, []);

  return {
    fetchAll,
    fetchActive,
    fetchArchived,
    create,
    update,
    archive,
    unarchive,
    delete: deleteBasket,
  };
}
