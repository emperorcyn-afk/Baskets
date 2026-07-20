"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/shared/constants/routes";

import type { SignupFormValues } from "../schemas/signup.schema";
import { signUp } from "../services/auth.service";

export function useSignup() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signup = async (values: SignupFormValues) => {
    setIsLoading(true);
    setError(null);

    const { data, error: authError } = await signUp(values);

    if (authError) {
      setError(authError.message);
      setIsLoading(false);
      return;
    }

    if (data.session) {
      router.push(ROUTES.dashboard);
      router.refresh();
      return;
    }

    router.push(ROUTES.login);
    router.refresh();
  };

  return { signup, isLoading, error, clearError: () => setError(null) };
}
