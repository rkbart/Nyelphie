import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Credentials come from the environment. The demo fallback only applies outside
 * production, so a deploy without ADMIN_PASSWORD simply has no working login.
 */
const PASSWORD =
  process.env.ADMIN_PASSWORD ?? (process.env.NODE_ENV === "production" ? "" : "nyelphie-demo");

const SECRET =
  process.env.ADMIN_SECRET ??
  (process.env.NODE_ENV === "production" ? "" : "nyelphie-dev-secret-change-me");

export const ADMIN_COOKIE = "nyelphie_admin";

export const adminToken = () =>
  createHmac("sha256", SECRET || "unset").update(`admin:${PASSWORD}`).digest("hex");

export function checkPassword(input: string) {
  if (!PASSWORD) return false;
  const a = Buffer.from(input);
  const b = Buffer.from(PASSWORD);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const adminConfigured = () => Boolean(PASSWORD && SECRET);

export async function isAdmin() {
  if (!adminConfigured()) return false;
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  return Boolean(token && token === adminToken());
}

export async function requireAdmin() {
  if (!(await isAdmin())) throw new Error("UNAUTHORIZED");
}
