import "server-only";
import { timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import {
  SESSION_COOKIE_NAME,
  SESSION_PAYLOAD,
  signTokenEdge,
  verifyTokenEdge,
} from "@/lib/auth-edge";

const SESSION_DAYS = 30;

function adminPassword(): string {
  const p = process.env.ADMIN_PASSWORD;
  if (!p) throw new Error("Missing ADMIN_PASSWORD");
  return p;
}

export function verifyPassword(submitted: string): boolean {
  const a = Buffer.from(submitted);
  const b = Buffer.from(adminPassword());
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function createSession(): Promise<void> {
  const token = await signTokenEdge(SESSION_PAYLOAD);
  const store = await cookies();
  store.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * SESSION_DAYS,
  });
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE_NAME);
}

export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return verifyTokenEdge(store.get(SESSION_COOKIE_NAME)?.value);
}

export { SESSION_COOKIE_NAME };
