import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useCtf } from "@/lib/ctf/store";

export const Route = createFileRoute("/logout")({ component: LogoutPage });

function LogoutPage() {
  const logout = useCtf((s) => s.logout);
  const navigate = useNavigate();

  useEffect(() => {
    logout();
    void navigate({ to: "/" });
  }, [logout, navigate]);

  return null;
}
