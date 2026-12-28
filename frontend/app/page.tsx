"use client";

import { useEffect, useState } from "react";
import { fetchMe, logoutSession, MeUser } from "@/lib/auth";
import { LoginScreenModal } from "@/components/LoginScreenModal";
import { AppShell } from "@/components/AppShell";

export default function HomePage() {
  const [user, setUser] = useState<MeUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function loadUser() {
      try {
        const me = await fetchMe();
        if (!ignore) setUser(me);
      } catch {
        if (!ignore) setUser(null);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    loadUser();
    return () => {
      ignore = true;
    };
  }, []);

  type AuthNotice = { variant: "success" | "error"; message: string } | null;
  const [authNotice, setAuthNotice] = useState<AuthNotice>(null);

  async function handleLogout() {
    try {
      await logoutSession();
      setAuthNotice({
        variant: "success",
        message: "You have been signed out.",
      });
    } catch {
      setAuthNotice({
        variant: "error",
        message:
          "Signed out locally, but couldn't confirm session cleanup with the server.",
      });
    } finally {
      setUser(null);
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-sm text-slate-500">
        Checking session...
      </div>
    );
  }

  if (!user) {
    return (
      <LoginScreenModal
        isOpen={!user}
        onSuccess={(me) => {
          setAuthNotice(null);
          setUser(me);
        }}
        notice={authNotice}
        onClearNotice={() => setAuthNotice(null)}
      />
    );
  }

  return (
    <AppShell user={user} onLogout={handleLogout}>
      {/* Dashboard start page (this becomes {children} inside AppShell) */}
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome back, {user.username}
        </h1>
        <p className="text-sm text-slate-600">
          Role: <span className="font-semibold">{user.role}</span>
        </p>
      </div>
    </AppShell>
  );
}
