"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/shared/constants/routes";

import { signOut } from "../services/auth.service";

export function useLogout() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const logout = async () => {
    setIsLoading(true);
    setError(null);

    const { error: authError } = await signOut();

    if (authError) {
      setError(authError.message);
      setIsLoading(false);
      return;
    }

    router.push(ROUTES.login);
    router.refresh();
  };

  return { logout, isLoading, error };
}
