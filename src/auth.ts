import NextAuth from "next-auth";
import authConfig from "@/auth.config";
import { isAdminUser } from "@/lib/admin-access";

// No adapter: Auth.js's adapter methods (createUser/linkAccount/sessions...)
// exist to support OAuth account persistence and linking. With only a
// Credentials provider, none of that runs — the Credentials authorize()
// callback (src/auth.config.ts) already queries src/db directly, and
// registerAction (src/lib/actions/auth.ts) does the insert.
export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  callbacks: {
    jwt({ token, user }) {
      if (user?.id) {
        token.id = user.id;
        token.username = "username" in user ? (user.username as string) : null;
      }
      return token;
    },
    session({ session, token }) {
      if (token.id) session.user.id = token.id as string;
      if (token.username) session.user.username = token.username as string;
      session.user.role = isAdminUser(token.id as string | undefined) ? "admin" : "user";
      return session;
    },
  },
});
