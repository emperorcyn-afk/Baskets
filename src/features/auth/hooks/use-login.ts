"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/shared/constants/routes";

import type { LoginFormValues } from "../schemas/login.schema";
import { signIn } from "../services/auth.service";

export function useLogin() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (values: LoginFormValues) => {
    setIsLoading(true);
    setError(null);

    const { error: authError } = await signIn(values);

    if (authError) {
      setError(authError.message);
      setIsLoading(false);
      return;
    }

    router.push(ROUTES.dashboard);
    router.refresh();
  };

  return { login, isLoading, error, clearError: () => setError(null) };
}
