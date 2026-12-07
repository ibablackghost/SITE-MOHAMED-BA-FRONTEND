import type {
  AuthResponse,
  CreateBookingPayload,
  MeResponse,
  MsEnvelope,
} from "./types";

const API_BASE =
  process.env.NEXT_PUBLIC_MS_API_BASE?.replace(/\/$/, "") ||
  "http://localhost/wp-json/multiservice/v1";

export class MsApiError extends Error {
  code: string;
  status: number;
  details?: Record<string, unknown>;

  constructor(
    code: string,
    message: string,
    status = 400,
    details?: Record<string, unknown>
  ) {
    super(message);
    this.name = "MsApiError";
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

type TokenStore = {
  get: () => string | null;
  set: (token: string | null) => void;
};

export const browserTokenStore: TokenStore = {
  get: () => {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem("ms_access_token");
  },
  set: (token) => {
    if (typeof window === "undefined") return;
    if (!token) window.localStorage.removeItem("ms_access_token");
    else window.localStorage.setItem("ms_access_token", token);
  },
};

async function request<T>(
  path: string,
  options: RequestInit = {},
  tokenStore: TokenStore = browserTokenStore
): Promise<T> {
  const headers = new Headers(options.headers || {});
  headers.set("Accept", "application/json");
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const token = tokenStore.get();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  let json: MsEnvelope<T>;
  try {
    json = (await res.json()) as MsEnvelope<T>;
  } catch {
    throw new MsApiError("ms_http_error", res.statusText || "Erreur API", res.status);
  }

  if (!res.ok || !json.success) {
    throw new MsApiError(
      json.error?.code || "ms_http_error",
      json.error?.message || res.statusText || "Erreur API",
      res.status,
      json.error?.details
    );
  }

  return json.data;
}

export const msApi = {
  health: () => request<{ status: string; version: string }>("/health"),

  services: () => request<unknown>("/services"),

  register: async (
    payload: {
      email: string;
      password: string;
      first_name?: string;
      last_name?: string;
      phone?: string;
    },
    tokenStore: TokenStore = browserTokenStore
  ) => {
    const data = await request<AuthResponse>(
      "/auth/register",
      { method: "POST", body: JSON.stringify(payload) },
      tokenStore
    );
    tokenStore.set(data.access_token);
    return data;
  },

  login: async (
    payload: { email: string; password: string },
    tokenStore: TokenStore = browserTokenStore
  ) => {
    const data = await request<AuthResponse>(
      "/auth/token",
      { method: "POST", body: JSON.stringify(payload) },
      tokenStore
    );
    tokenStore.set(data.access_token);
    return data;
  },

  logout: (tokenStore: TokenStore = browserTokenStore) => {
    tokenStore.set(null);
  },

  forgotPassword: (email: string) =>
    request<{ sent: boolean; message: string }>("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),

  me: () => request<MeResponse>("/me"),

  updateMe: (payload: {
    email?: string;
    first_name?: string;
    last_name?: string;
    phone?: string;
  }) =>
    request<MeResponse>("/me", {
      method: "PUT",
      body: JSON.stringify(payload),
    }),

  changePassword: (current_password: string, new_password: string) =>
    request<{ changed: boolean; message: string }>("/me/password", {
      method: "POST",
      body: JSON.stringify({ current_password, new_password }),
    }),

  cars: (page = 1) => request<unknown[]>(`/cars?page=${page}`),
  car: (id: number) => request<unknown>(`/cars/${id}`),
  villas: (page = 1) => request<unknown[]>(`/villas?page=${page}`),
  villa: (id: number) => request<unknown>(`/villas/${id}`),
  events: (page = 1) => request<unknown[]>(`/events?page=${page}`),
  event: (id: number) => request<unknown>(`/events/${id}`),
  transfers: (page = 1) => request<unknown[]>(`/transfers?page=${page}`),
  transfer: (id: number) => request<unknown>(`/transfers/${id}`),

  availability: (params: {
    type: string;
    id: number;
    from: string;
    to: string;
    timezone?: string;
  }) => {
    const q = new URLSearchParams({
      type: params.type,
      id: String(params.id),
      from: params.from,
      to: params.to,
    });
    if (params.timezone) q.set("timezone", params.timezone);
    return request<{ available: boolean }>(`/availability?${q.toString()}`);
  },

  pricingPreview: (payload: CreateBookingPayload) =>
    request<{
      total?: number | string;
      currency?: string;
      breakdown?: unknown;
      [key: string]: unknown;
    }>("/pricing/preview", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  createBooking: (payload: CreateBookingPayload) =>
    request<{ id: number; [key: string]: unknown }>("/bookings", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  booking: (id: number) => request<BookingLike>(`/bookings/${id}`),

  quotes: (payload: Record<string, unknown>) =>
    request<unknown>("/quotes", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  paymentIntent: (payload: {
    booking_id: number;
    provider: string;
    type?: "deposit" | "balance" | "full";
    amount: number;
    currency?: string;
  }) =>
    request<unknown>("/payments/intent", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};

type BookingLike = {
  id: number;
  service_type?: string;
  resource_id?: number;
  start_at?: string;
  end_at?: string;
  status?: string;
  total?: string | number;
  currency?: string;
  notes?: string;
  [key: string]: unknown;
};
