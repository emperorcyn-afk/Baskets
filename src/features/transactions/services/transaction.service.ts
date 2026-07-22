import { createClient } from "@/utils/supabase/client";

import type { Transaction } from "../types/transaction";

export async function getTransactions(limit = 50): Promise<Transaction[]> {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return [];
  }

  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("Error fetching transactions:", error);
    return [];
  }

  return data as Transaction[];
}

export async function getMonthlySpendingCategories(): Promise<
  Array<{ category: string; value: number; color: string }>
> {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return [];
  }

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

  const { data, error } = await supabase
    .from("transactions")
    .select("category, amount, type")
    .eq("user_id", user.id)
    .eq("type", "expense")
    .gte("created_at", startOfMonth);

  if (error) {
    console.error("Error fetching spending categories:", error);
    return [];
  }

  const categoryMap = new Map<string, number>();
  for (const tx of data as Array<{ category: string; amount: number }>) {
    categoryMap.set(tx.category, (categoryMap.get(tx.category) || 0) + tx.amount);
  }

  const colors = [
    "var(--chart-1)",
    "var(--chart-2)",
    "var(--chart-3)",
    "var(--chart-4)",
    "var(--chart-5)",
  ];

  return Array.from(categoryMap.entries()).map(([category, value], index) => ({
    category,
    value,
    color: colors[index % colors.length],
  }));
}

export async function getTotalSpentThisMonth(): Promise<number> {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return 0;
  }

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

  const { data, error } = await supabase
    .from("transactions")
    .select("amount")
    .eq("user_id", user.id)
    .eq("type", "expense")
    .gte("created_at", startOfMonth);

  if (error) {
    console.error("Error fetching total spent:", error);
    return 0;
  }

  return data.reduce((sum, tx) => sum + tx.amount, 0);
}

export async function getBudgetRemaining(totalBudget: number): Promise<number> {
  const spent = await getTotalSpentThisMonth();
  return Math.max(totalBudget - spent, 0);
}
