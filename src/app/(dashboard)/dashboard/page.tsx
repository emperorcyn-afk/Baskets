import { LogoutButton } from "@/features/auth";
import { DashboardWelcome } from "@/features/dashboard";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-end border-b px-6 py-4">
        <LogoutButton />
      </header>
      <DashboardWelcome />
    </div>
  );
}
