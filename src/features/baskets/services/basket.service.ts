import { createClient } from "@/utils/supabase/client";

import type { Basket, BasketCreateInput, BasketUpdateInput } from "../types";

export async function getBaskets(): Promise<Basket[]> {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return [];
  }

  const { data, error } = await supabase
    .from("baskets")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching baskets:", error);
    return [];
  }

  return data as Basket[];
}

export async function getActiveBaskets(): Promise<Basket[]> {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return [];
  }

  const { data, error } = await supabase
    .from("baskets")
    .select("*")
    .eq("user_id", user.id)
    .eq("is_locked", false)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching active baskets:", error);
    return [];
  }

  return data as Basket[];
}

export async function getArchivedBaskets(): Promise<Basket[]> {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return [];
  }

  const { data, error } = await supabase
    .from("baskets")
    .select("*")
    .eq("user_id", user.id)
    .eq("is_locked", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching locked baskets:", error);
    return [];
  }

  return data as Basket[];
}

export async function createBasket(input: BasketCreateInput): Promise<Basket | null> {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return null;
  }

  const { data, error } = await supabase
    .from("baskets")
    .insert({
      user_id: user.id,
      name: input.name,
      description: input.description ?? null,
      balance: input.balance,
      target_amount: input.target_amount,
      color: input.color,
      icon: input.icon,
      is_locked: input.is_locked ?? false,
    })
    .select()
    .single();

  if (error) {
    console.error("Error creating basket:", error);
    return null;
  }

  return data as Basket;
}

export async function updateBasket(
  id: string,
  input: BasketUpdateInput
): Promise<Basket | null> {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return null;
  }

  const { data, error } = await supabase
    .from("baskets")
    .update({
      ...(input.name !== undefined && { name: input.name }),
      ...(input.icon !== undefined && { icon: input.icon }),
      ...(input.color !== undefined && { color: input.color }),
      ...(input.target_amount !== undefined && { target_amount: input.target_amount }),
      ...(input.balance !== undefined && { balance: input.balance }),
      ...(input.description !== undefined && { description: input.description }),
      ...(input.is_locked !== undefined && { is_locked: input.is_locked }),
    })
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) {
    console.error("Error updating basket:", error);
    return null;
  }

  return data as Basket;
}

export async function lockBasket(id: string): Promise<boolean> {
  const result = await updateBasket(id, { is_locked: true });
  return result !== null;
}

export async function unlockBasket(id: string): Promise<boolean> {
  const result = await updateBasket(id, { is_locked: false });
  return result !== null;
}

export async function deleteBasket(id: string): Promise<boolean> {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return false;
  }

  const { error } = await supabase
    .from("baskets")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    console.error("Error deleting basket:", error);
    return false;
  }

  return true;
}
