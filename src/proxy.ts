import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, verifyTokenEdge } from "@/lib/auth-edge";

export async function proxy(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const ok = await verifyTokenEdge(token);
  if (ok) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = "/admin/login";
  url.searchParams.set("next", req.nextUrl.pathname);
  return NextResponse.redirect(url);
}

export const config = {
  // Protect everything under /admin EXCEPT the login page itself.
  matcher: ["/admin", "/admin/((?!login).*)"],
};
