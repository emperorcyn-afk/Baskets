import { z } from "zod";

export const basketSchema = z.object({
  name: z
    .string()
    .min(1, "Basket name is required")
    .max(100, "Basket name must be 100 characters or less"),
  icon: z.string().min(1, "Icon is required"),
  color: z.string().min(1, "Color is required"),
  target_amount: z.coerce
    .number({ message: "Target amount must be a number" })
    .nonnegative("Target amount must be 0 or greater"),
  balance: z.coerce
    .number({ message: "Balance must be a number" })
    .nonnegative("Balance must be 0 or greater"),
  description: z.string().max(500, "Description must be 500 characters or less").optional(),
});

export type BasketFormValues = z.infer<typeof basketSchema>;
