import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      orgId: string;
      role: "ADMIN" | "CONTRIBUTOR";
    } & DefaultSession["user"];
  }

  interface User {
    orgId: string;
    role: "ADMIN" | "CONTRIBUTOR";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    orgId: string;
    role: "ADMIN" | "CONTRIBUTOR";
  }
}
