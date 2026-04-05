/**
 * @file middleware.ts
 * @description Next.js Edge Middleware for route protection. 
 * Prevents unauthenticated users from accessing secure application routes natively.
 */

import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login", // Redirect unauthorized guests gracefully to the custom login screen.
  },
});

export const config = {
  // Array of strictly protected routes. Any URL matches here will trigger the NextAuth validation automatically.
  matcher: ["/", "/tv-shows", "/movies", "/new-and-popular", "/search"],
};
