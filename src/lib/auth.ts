/**
 * @file auth.ts
 * @description Extracts and standardizes NextAuth connection options enabling access across App Router API endpoints and internal utility functions identically.
 */

// Import core NextAuth generic TS typing schemas.
import { NextAuthOptions } from "next-auth";
// Import specifically the basic Email/Password credential provider strategy overriding default OAuth mechanics.
import CredentialsProvider from "next-auth/providers/credentials";
// Import our completely native, custom MongoDB connector logic.
import connectToDatabase from "@/lib/mongoose";
// Import the specifically configured generic User MongoDB schema shape constraint.
import User from "@/models/User";
// Import our rigorous Node Native crypto comparison algorithm directly preventing external bloat.
import { verifyPassword } from "@/lib/hash";

// Define the massively scaled centralized NextAuth functional architecture context array.
export const authOptions: NextAuthOptions = {
  // A strictly initialized array dictating explicitly which login methodologies users are authorized to pursue.
  providers: [
    // We instantiate the credentials approach which disables third-party handshakes (OAuth).
    CredentialsProvider({
      // Title explicitly exposed to end users inside generalized NextAuth UI shells.
      name: "Credentials",
      // Expected layout dictating payload mapping automatically generating default NextAuth HTML forms if utilized.
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      // The absolute core procedural login gateway controlling access allowance. Triggers when the 'signIn' function triggers on the frontend.
      async authorize(credentials) {
        // Validation check preventing database executions if the user maliciously passed null inputs through an intercept proxy.
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Missing email or password");
        }

        // Delay execution block to safely enforce active Database persistence availability globally prior to executing queries.
        await connectToDatabase();
        // Specifically execute a MongoDB Mongoose aggregate targeting the unique 'email' property constrained inside our User document array map.
        const user = await User.findOne({ email: credentials.email });

        // Force rejection mathematically if the queried User document returned an absolute null constraint mapping indicating nonexistence.
        if (!user || user.password.length === 0) {
          throw new Error("No user found with this email");
        }

        // Submit the raw plaintext user input constraint structurally alongside the extracted document's secure payload structural key string.
        const isValid = verifyPassword(credentials.password, user.password);
        
        // Immediately enforce hard rejection mathematically mapping false results to a 401 Unauthorized API exit constraint.
        if (!isValid) {
          throw new Error("Incorrect password");
        }

        // Return a successful deterministic constraint layout triggering NextAuth session cookies to structurally seal valid user metadata globally.
        return { id: user._id.toString(), email: user.email, name: user.name };
      }
    })
  ],
  // Employs generalized secure JWT strategy overriding absolute default session tracking enforcing state constraint payload across global App Router cookies.
  session: { strategy: "jwt" },
  // Core environment string protecting massive secret algorithmic mapping explicitly validating local JWT session cookies to prevent mathematical spoofing.
  secret: process.env.NEXTAUTH_SECRET,
  // Mapping strict functional redirects pushing generalized users back strictly onto our absolutely customized Next.js login page rather than internal defaults.
  pages: { signIn: "/login" },
};
