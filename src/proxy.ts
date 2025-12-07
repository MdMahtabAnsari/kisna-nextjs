import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const role = token?.role;
    const pathname = req.nextUrl.pathname;

    if (pathname.startsWith("/admin") && role !== "ADMIN" && token) {
      if (role === "SHOP_OWNER") {
        return NextResponse.redirect(new URL("/shop/dashboard", req.url));
      } else if (role === "USER") {
        return NextResponse.redirect(new URL("/customer/dashboard", req.url));
      } else {
        return NextResponse.redirect(new URL("/unauthorized", req.url));
      }
    }

    if (pathname.startsWith("/shop") && role !== "SHOP_OWNER" && token) {
      if (role === "ADMIN") {
        return NextResponse.redirect(new URL("/admin/dashboard", req.url));
      } else if (role === "USER") {
        return NextResponse.redirect(new URL("/customer/dashboard", req.url));
      } else {
        return NextResponse.redirect(new URL("/unauthorized", req.url));
      }
    }

    if (pathname.startsWith("/customer") && role !== "USER" && token) {
      if (role === "ADMIN") {
        return NextResponse.redirect(new URL("/admin/dashboard", req.url));
      } else if (role === "SHOP_OWNER") {
        return NextResponse.redirect(new URL("/shop/dashboard", req.url));
      } else {
        return NextResponse.redirect(new URL("/unauthorized", req.url));
      }
    }

    // Everything else: allow if authenticated (already handled by `authorized`)
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token, // Must be logged in
    },
  }
);


export const config = {
  matcher: [
    // Match all paths except the following:
    "/((?!$|api/auth|api/otp|api/reset-password|auth/signin|auth/email|auth/forgot-password|unauthorized|email|_next|favicon.ico).*)",
  ],
};
