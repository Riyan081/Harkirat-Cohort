import { NextResponse } from "next/server";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      
      name: "Login With Email",
     
      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials, req) {
       
        const username = credentials?.username;
        const password = credentials?.password;

        const user = {
          name: "harkirat",
          id: "1",
          username: "harkiratsing@pure",
        };

        if(user){
            return user;
        } else{
            return null;
        }
      },
    }),

   
  ],
  secret: process.env.NEXTAUTH_SECRET,
}); // ← Close the NextAuth configuration here

export { handler as GET, handler as POST };