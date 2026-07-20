"use client";

import { Loader2Icon, LogOutIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

import { useLogout } from "../hooks/use-logout";

export function LogoutButton() {
  const { logout, isLoading } = useLogout();

  return (
    <Button variant="outline" onClick={logout} disabled={isLoading}>
      {isLoading ? (
        <>
          <Loader2Icon className="animate-spin" />
          Signing out...
        </>
      ) : (
        <>
          <LogOutIcon />
          Log out
        </>
      )}
    </Button>
  );
}
