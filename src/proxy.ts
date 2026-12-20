import { getToken } from "next-auth/jwt";
import { NextResponse, type NextRequest } from "next/server";

// En Next.js 16 el antiguo middleware.ts se llama proxy.ts (misma función).
// Protege /dashboard/*: sin sesión válida, redirige a /login.
// El estado de la suscripción se verifica contra la BD en src/app/dashboard/layout.tsx.
export async function proxy(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  if (!token) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname + req.nextUrl.search);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
