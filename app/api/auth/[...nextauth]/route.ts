import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
const authOptions = {
  providers: [
    GoogleProvider({
    clientId: process.env.GOOGLE_CLIENT_ID  || "",
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || ""
  }),
  GitHubProvider({
    clientId: process.env.GITHUB_ID || "",
    clientSecret: process.env.GITHUB_SECRET ||""
  }),
    CredentialsProvider({
      name: "Email",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "Email" },
        password: { label: "Password", type: "password", placeholder: "Password" },
      },
      async authorize(credentials: any) {
        // Validate user here 
        return { id: "user1" };
      },
    }),
  ],

  pages: {
    signIn: "/Signin",   // 👈 custom login page
  },

  secret:process.env.NEXTAUTH_SECRET
  // (optional) callbacks, pages, etc.
};

const handler = NextAuth(authOptions);

// ⭐ Next.js 16 requires async GET/POST exports
export async function GET(req: Request, context: any) {
  return handler(req, context);
}

export async function POST(req: Request, context: any) {
  return handler(req, context);
}
