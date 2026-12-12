export const ORDERS_KEY = "nyelphie_orders_v1";
export const INQUIRIES_KEY = "nyelphie_inquiries_v1";

export function readStore<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function writeStore(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or blocked; the site still works without it.
  }
}

export function appendStore<T>(key: string, value: T) {
  const current = readStore<T[]>(key) ?? [];
  writeStore(key, [value, ...current]);
}
