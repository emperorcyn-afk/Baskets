"use client";

import { useCallback } from "react";

import {
  getTransactions,
  getMonthlySpendingCategories,
  getTotalSpentThisMonth,
  getBudgetRemaining,
} from "../services/transaction.service";

export function useTransactions() {
  const fetchTransactions = useCallback(async (limit = 50) => {
    return getTransactions(limit);
  }, []);

  const fetchMonthlySpending = useCallback(async () => {
    return getMonthlySpendingCategories();
  }, []);

  const fetchTotalSpent = useCallback(async () => {
    return getTotalSpentThisMonth();
  }, []);

  const fetchBudgetRemaining = useCallback(async (totalBudget: number) => {
    return getBudgetRemaining(totalBudget);
  }, []);

  return {
    fetchTransactions,
    fetchMonthlySpending,
    fetchTotalSpent,
    fetchBudgetRemaining,
  };
}
