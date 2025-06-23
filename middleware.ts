import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";

const protectedPaths = ["/generate-cv", "/upload-cv"];

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });
  const isProtectedPath = protectedPaths.some((path) => request.nextUrl.pathname.startsWith(path));
  if (!isProtectedPath) {
    return NextResponse.next();
  }
  if (!token) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }
  try {
    const response = await fetch(`${request.nextUrl.origin}/api/users/check-features`, {
      headers: { Cookie: request.headers.get("cookie") || "" },
    });
    if (!response.ok) {
      return NextResponse.redirect(new URL("/unlock-features", request.url));
    }
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/unlock-features", request.url));
  }
}

export const config = {
  matcher: ["/generate-cv/:path*", "/upload-cv/:path*"],
}; 