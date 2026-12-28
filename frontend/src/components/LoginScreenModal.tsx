"use client";

import React, { FormEvent, useState } from "react";
import { ShieldCheck, ArrowRight, X, CheckCircle2, Lock } from "lucide-react";
import { ClubLogo } from "@/components/ClubLogo";
import { fetchMe, loginWithPassword, MeUser } from "@/lib/auth";
import { StatusBanner } from "@/components/StatusBanner";

export type AuthNotice = {
  variant: "success" | "error";
  message: string;
};

type LoginScreenModalProps = {
  isOpen: boolean;
  onSuccess: (user: MeUser) => void;
  notice?: AuthNotice | null;
  onClearNotice?: () => void;
};

export function LoginScreenModal({
  isOpen,
  onSuccess,
  notice,
  onClearNotice,
}: LoginScreenModalProps) {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const identifier = login.trim();
    if (!identifier || !password || signingIn) return;

    setSigningIn(true);
    setError(null);

    try {
      await loginWithPassword(identifier, password);
      const me = await fetchMe();
      if (!me) {
        throw new Error("Session was not established. Please try again.");
      }
      setPassword("");
      onSuccess(me);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setSigningIn(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Fraserglen Golf Staff Sign In"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-4"
    >
      <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200 grid grid-cols-1 md:grid-cols-12">
        {/* Left Fraserglen Golf Branding Panel */}
        <div className="md:col-span-5 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 p-8 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full border border-emerald-700/40" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full border border-emerald-700/30" />

          <div>
            <ClubLogo variant="dark-card" />

            <div className="mt-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/60 px-3 py-1 text-[11px] font-medium text-emerald-200 ring-1 ring-emerald-700/60">
                <ShieldCheck className="h-3.5 w-3.5" />
                Staff Operations Portal · Session Auth
              </span>
              <h2 className="mt-4 text-2xl font-bold tracking-tight leading-snug">
                Fraserglen Golf Operations Hub
              </h2>
              <p className="mt-3 text-sm text-emerald-100/80 leading-relaxed">
                Live course status, SOP library, user management, and role-gated
                staff tools.
              </p>
            </div>
          </div>

          <div className="mt-10 space-y-2.5 text-xs text-emerald-100/85">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />
              <span>Authenticated via Django session cookies</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />
              <span>Role-based access enforced by backend flags</span>
            </div>
          </div>
        </div>

        {/* Right Sign-In Card */}
        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center bg-white">
          <div className="max-w-sm mx-auto w-full">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
              Staff Sign In
            </p>
            <h1 className="mt-1.5 text-2xl font-bold text-slate-900">
              Welcome back
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Sign in with your staff username or email and password.
            </p>

            {notice && (
           <div className="mt-4">
             <StatusBanner
               variant={notice.variant}
               message={notice.message}
               onDismiss={onClearNotice}
             />
           </div>
         )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="login-identifier"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Username
                </label>
                <input
                  id="login-identifier"
                  type="text"
                  autoComplete="username"
                  required
                  value={login}
                  onChange={(e) => setLogin(e.target.value)}
                  placeholder="john"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                />
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={signingIn}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-900 transition-colors disabled:cursor-not-allowed disabled:opacity-60"
              >
                {signingIn && (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                )}
                <span>{signingIn ? "Signing in..." : "Sign in"}</span>
                {!signingIn && <ArrowRight className="h-4 w-4" />}
              </button>
            </form>

            <button
              type="button"
              disabled
              aria-disabled="true"
              className="mt-4 w-full flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-400 cursor-not-allowed"
            >
              <span>Sign in with Google (Coming in Phase 2)</span>
            </button>

            <div className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
              <Lock className="h-3 w-3" />
              <span>Connected to Django session auth &amp; /api/users/me</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
