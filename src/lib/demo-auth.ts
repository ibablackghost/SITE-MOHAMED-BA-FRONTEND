import type { AuthResponse, MeResponse } from "@/lib/types";

const DEMO_USER_KEY = "ms_demo_user";

export type DemoUser = {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
};

export function isDemoToken(token: string | null): boolean {
  return Boolean(token?.startsWith("demo_"));
}

export function saveDemoUser(user: DemoUser): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(DEMO_USER_KEY, JSON.stringify(user));
}

export function clearDemoUser(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(DEMO_USER_KEY);
}

export function getDemoUser(): DemoUser | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(DEMO_USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as DemoUser;
  } catch {
    return null;
  }
}

export function buildDemoAuthResponse(user: DemoUser): AuthResponse {
  return {
    user: {
      id: user.id,
      email: user.email,
      first_name: user.first_name,
      last_name: user.last_name,
      customer_id: user.id,
    },
    access_token: `demo_${user.id}_${Date.now()}`,
    expires_at: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(),
    token_type: "Bearer",
    customer_id: user.id,
  };
}

export function buildDemoMeResponse(user: DemoUser): MeResponse {
  return {
    user: {
      id: user.id,
      email: user.email,
      first_name: user.first_name,
      last_name: user.last_name,
    },
    customer: {
      id: user.id,
      user_id: user.id,
      brand_id: 1,
      email: user.email,
      phone: user.phone || null,
      first_name: user.first_name,
      last_name: user.last_name,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    bookings: [],
  };
}
