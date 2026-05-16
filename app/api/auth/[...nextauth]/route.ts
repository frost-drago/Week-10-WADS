// app/api/auth/[...nextauth]/route.ts
import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  // 1. Tell NextAuth to use Prisma to save users and accounts
  adapter: PrismaAdapter(prisma),
  
  // 2. Configure the authentication providers
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "hello@vibe.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Missing email or password");
        }

        // Find the user in the database
        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        });

        // If no user exists, or they signed up with Google (no password), reject
        if (!user || !user.password) {
          throw new Error("Invalid credentials");
        }

        // Compare the entered password with the hashed password in the database
        const isPasswordValid = await bcrypt.compare(credentials.password, user.password);

        if (!isPasswordValid) {
          throw new Error("Invalid credentials");
        }

        return user;
      }
    })
  ],
  
  // 3. Configure session strategy (JWT is required for Credentials provider)
  session: {
    strategy: "jwt",
  },
  
  // 4. (Optional) Define custom pages - we will build the actual UI for this later!
  pages: {
    signIn: '/login',
  }
};

// Create the NextAuth handler
const handler = NextAuth(authOptions);

// Export it for both GET and POST requests (required by Next.js App Router)
export { handler as GET, handler as POST };