export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  balance: number;
  created_at: string;
  updated_at: string;
};

export type ProfileUpdateInput = {
  full_name?: string | null;
  balance?: number;
};
