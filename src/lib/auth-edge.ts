// Edge-runtime-safe auth helpers. No node:* imports, no next/headers.
// Used by middleware.ts.

export const SESSION_COOKIE_NAME = "foefel_admin";
export const SESSION_PAYLOAD = "admin";

function secret(): string {
  const s = process.env.SESSION_SECRET;
  if (!s) throw new Error("Missing SESSION_SECRET");
  return s;
}

export async function signTokenEdge(payload: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payload),
  );
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifyTokenEdge(
  token: string | undefined,
): Promise<boolean> {
  if (!token) return false;
  const expected = await signTokenEdge(SESSION_PAYLOAD);
  if (token.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < token.length; i++) {
    diff |= token.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return diff === 0;
}
