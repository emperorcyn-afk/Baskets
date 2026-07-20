import { createClient } from "@/utils/supabase/client";

import type { LoginFormValues } from "../schemas/login.schema";
import type { SignupFormValues } from "../schemas/signup.schema";

export async function signUp({ email, password, fullName }: SignupFormValues) {
  const supabase = createClient();

  return supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });
}

export async function signIn({ email, password }: LoginFormValues) {
  const supabase = createClient();

  return supabase.auth.signInWithPassword({
    email,
    password,
  });
}

export async function signOut() {
  const supabase = createClient();

  return supabase.auth.signOut();
}
