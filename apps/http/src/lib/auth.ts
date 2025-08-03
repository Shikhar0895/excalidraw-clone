import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
// If your Prisma file is located elsewhere, you can change the path
import  PrismaClient  from "@repo/db/client";
import { env } from "./env";
 
export const auth = betterAuth({
    database: prismaAdapter(PrismaClient, {
        provider: "postgresql", // or "mysql", "postgresql", ...etc
    }),
    trustedOrigins:["http://localhost:5173","http://localhost:5000"],
    emailAndPassword: {
        enabled: true,
    },
    socialProviders: {
        google: {
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
            prompt: "select_account+consent"
        },
        github: {
            clientId: "xyz",
            clientSecret: "xyz"
        }
    }
});