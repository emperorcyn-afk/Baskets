export type Transaction = {
  id: string;
  user_id: string;
  basket_id: string | null;
  type: "income" | "expense" | "transfer";
  amount: number;
  category: string;
  merchant: string | null;
  description: string | null;
  status: "completed" | "pending" | "failed";
  created_at: string;
  updated_at: string;
};
