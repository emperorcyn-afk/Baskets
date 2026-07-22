export type Basket = {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  balance: number;
  target_amount: number;
  color: string;
  icon: string;
  is_locked: boolean;
  created_at: string;
  updated_at: string;
};

export type BasketCreateInput = {
  name: string;
  description?: string | null;
  balance: number;
  target_amount: number;
  color: string;
  icon: string;
  is_locked?: boolean;
};

export type BasketUpdateInput = Partial<BasketCreateInput>;
