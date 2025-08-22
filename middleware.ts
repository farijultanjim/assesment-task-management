import { withAuth } from "next-auth/middleware";

export default withAuth(
  function middleware(req) {
    // You can inspect token here if needed
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token, // true if logged in
    },
  }
);

// Protect these routes:
export const config = {
  matcher: ["/dashboard/:path*"],
};
