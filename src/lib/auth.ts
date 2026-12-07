import { browserTokenStore } from "./ms-api";

export function getAccessToken(): string | null {
  return browserTokenStore.get();
}

export function clearSession(): void {
  browserTokenStore.set(null);
}

export function isAuthenticated(): boolean {
  return Boolean(getAccessToken());
}

export function loginPathWithNext(nextPath: string): string {
  return `/connexion?next=${encodeURIComponent(nextPath)}`;
}
