import { authConfig } from "./auth.config";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import User from "../models/UserSchema";
import connectMongoDB from "../config/mongodb";
        
export const {
  handlers,auth,signIn,signOut,} = NextAuth({
  ...authConfig,
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.isAdmin = user.isAdmin === true;
      }

      return token;
    },
    session({ session, token }) {
      session.user.isAdmin = token.isAdmin === true;
      return session;
    },
  },
  providers: [
    CredentialsProvider({
      async authorize(credentials) {
        if (!credentials) return null;

        const email = credentials.email as string;
        const password = credentials.password as string;

        if (!email || !password) return null;

        try {
          await connectMongoDB();

          // Find the user in MongoDB
          const user = await User.findOne({ email });

          if (user) {
            // Compare password with stored hashed password
            const isMatch = await bcrypt.compare(
              password,
              user.password
            );

            if (isMatch) {
              return {
                id: user._id.toString(),
                name: user.username,
                email: user.email,
                isAdmin: user.isAdmin === true,
              };
            } else {
              console.log("Email or Password is not correct");
              return null;
            }
          } else {
            console.log("User not found");
            return null;
          }
        } catch (error: any) {
          console.log("An error occurred: ", error);
          return null;
        }
      },
    }),
  ],
});