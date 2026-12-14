export type MsError = {
  code: string;
  message: string;
  details?: Record<string, unknown>;
};

export type MsEnvelope<T> = {
  success: boolean;
  data: T;
  meta: {
    brand_id: number;
    request_id: string;
    [key: string]: unknown;
  };
  error: MsError | null;
};

export type AuthResponse = {
  user: {
    id: number;
    email: string;
    first_name?: string;
    last_name?: string;
    customer_id?: number | null;
  };
  access_token: string;
  expires_at: string;
  token_type: "Bearer";
  customer_id?: number | null;
};

export type Customer = {
  id: number;
  user_id: number | null;
  brand_id: number;
  email: string;
  phone: string | null;
  first_name: string | null;
  last_name: string | null;
  created_at: string;
  updated_at: string;
};

export type BookingSummary = {
  id: number;
  service_type: ServiceType | string;
  resource_id: number;
  start_at: string;
  end_at: string;
  status: string;
  total: string | number;
  currency: string;
  amount_paid?: string | number;
  created_at?: string;
  notes?: string;
};

export type MeResponse = {
  user: {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
  };
  customer: Customer | null;
  bookings: BookingSummary[];
};

export type ServiceType = "car" | "villa" | "event" | "transfer";

export type CreateBookingPayload = {
  service_type: ServiceType;
  resource_id: number;
  start_at: string;
  end_at: string;
  timezone?: string;
  notes?: string;
  options?: Array<{ label: string; amount: number; quantity?: number }>;
};

export type CatalogResult<T> = {
  items: T[];
  isDemo: boolean;
};

export type UiCar = {
  id: number;
  title: string;
  brand?: string;
  category?: string;
  transmission?: string;
  pricePerDay: number;
  currency: string;
  imageUrl?: string;
  gallery?: string[];
  withDriverAvailable?: boolean;
  description?: string;
  badge?: string;
  rating?: number;
  reviews?: number;
  highlight?: string;
};

export type UiVilla = {
  id: number;
  title: string;
  location?: string;
  bedrooms?: number;
  capacity?: number;
  pricePerNight: number;
  currency: string;
  imageUrl?: string;
  gallery?: string[];
  amenities?: string[];
  description?: string;
  badge?: string;
  rating?: number;
  reviews?: number;
  highlight?: string;
};

export type UiEvent = {
  id: number;
  title: string;
  category?: string;
  priceFrom?: number;
  currency: string;
  imageUrl?: string;
  gallery?: string[];
  description?: string;
  includes?: string[];
  location?: string;
  badge?: string;
  rating?: number;
  reviews?: number;
  highlight?: string;
};

export type UiTransfer = {
  id: number;
  title: string;
  category?: string;
  priceFrom: number;
  currency: string;
  imageUrl?: string;
  gallery?: string[];
  vehicleType?: string;
  description?: string;
  maxPassengers?: number;
  location?: string;
  badge?: string;
  rating?: number;
  reviews?: number;
  highlight?: string;
};

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "image"; src: string; caption?: string; credit?: string }
  | { type: "video"; youtubeId: string; caption?: string }
  | { type: "quote"; text: string; attribution?: string };

export type UiNews = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  imageUrl: string;
  imageCaption?: string;
  author: string;
  authorRole?: string;
  readMinutes: number;
  featured?: boolean;
  leadVideoYoutubeId?: string;
  body: ContentBlock[];
};

export type UiProject = {
  slug: string;
  title: string;
  clientType: string;
  location: string;
  services: string[];
  summary: string;
  coverUrl: string;
  coverCaption?: string;
  gallery: Array<{ src: string; caption?: string }>;
  videoYoutubeId?: string;
  year?: string;
  body: ContentBlock[];
};

export type CreateDemandePayload = {
  service_type: ServiceType;
  resource_id?: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  message?: string;
  start_at?: string;
  end_at?: string;
  with_driver?: boolean;
  with_chef?: boolean;
  with_housekeeping?: boolean;
  event_type?: string;
  guests?: number;
  tier?: "standard" | "luxe";
  from_address?: string;
  to_address?: string;
  passengers?: number;
  luggage?: number;
};

export type CreateDemandeResponse = {
  id: number;
  status: string;
  service_type: ServiceType | string;
  customer_id?: number;
  message?: string;
};
