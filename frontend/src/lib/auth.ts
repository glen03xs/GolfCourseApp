export type MeUser = {
  id: number;
  username: string;
  email: string;
  role: string;
  is_senior_staff: boolean;
  can_manage_sops: boolean;
  can_access_crm: boolean;
  can_manage_tournaments: boolean;
  has_full_admin_access: boolean;
};

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function fetchMe(): Promise<MeUser | null> {
  const res = await fetch(`${API_BASE}/api/users/me`, {
    credentials: "include",
  });
  if (res.status === 401) return null;
  if (!res.ok) throw new Error("Failed to load current user");
  return res.json();
}

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${encodeURIComponent(name)}=`));
  return match ? decodeURIComponent(match.split("=").slice(1).join("=")) : null;
}

async function ensureCsrfCookie(): Promise<string | null> {
  const existing = getCookie("csrftoken");
  if (existing) return existing;

  // Hit a safe GET endpoint that sets csrftoken (e.g. /api/auth/csrf/ or /_allauth/browser/v1/config)
  await fetch(`${API_BASE}/_allauth/browser/v1/config`, {
    credentials: "include",
  });
  return getCookie("csrftoken");
}

export async function loginWithPassword(login: string, password: string): Promise<void> {
  const csrfToken = await ensureCsrfCookie();
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (csrfToken) headers["X-CSRFToken"] = csrfToken;

  const res = await fetch(`${API_BASE}/_allauth/browser/v1/auth/login`, {
    method: "POST",
    credentials: "include",
    headers,
    body: JSON.stringify({ username: login, password }),
  });
  if (!res.ok) throw new Error("Invalid credentials");
}

export async function logoutSession(): Promise<void> {
  const csrfToken = (await ensureCsrfCookie()) ?? getCookie("csrftoken");
  const headers: Record<string, string> = {};
  if (csrfToken) headers["X-CSRFToken"] = csrfToken;

  const res = await fetch(`${API_BASE}/_allauth/browser/v1/auth/session`, {
    method: "DELETE",
    credentials: "include",
    headers,
  });
  if (!res.ok) throw new Error(`Logout failed (${res.status})`);
}