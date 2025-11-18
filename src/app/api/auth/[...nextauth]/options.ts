import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/db/prisma";
import { Role,UserStatus } from "../../../../../generated/prisma";
import bcrypt from 'bcryptjs'
import EmailProvider from "next-auth/providers/email";
import { sendEmail } from "@/lib/mail";
import { MagicLinkEmail } from "../../../../../emails/magic-link";
import { render } from "@react-email/components";
import * as React from "react";
import { PrismaAdapter } from "@auth/prisma-adapter"


export const authOptions: NextAuthOptions = {
    adapter: PrismaAdapter(prisma),
    providers: [
        CredentialsProvider({
            id: "identifier-password",
            name: "Identifier Password",
            credentials: {
                identifier: { label: "identifier", type: "text", placeholder: "userId/email/phone" },
                password: { label: "Password", type: "password", placeholder: "Password" }
            },
            async authorize(credentials) {
                if (!credentials?.identifier || !credentials?.password) {
                    throw new Error("Identifier and password are required");
                }
                const user = await prisma.user.findFirst({
                    where: {
                        OR: [
                            { userId: credentials.identifier },
                            { email: credentials.identifier },
                            { phone: credentials.identifier }
                        ]
                    }
                });
                if (!user) {
                    throw new Error("User not found");
                }
                if (user.status !== "APPROVED") {
                    throw new Error(`User is not approved. Current status: ${user.status}`);
                }
                const isValid = await bcrypt.compare(credentials.password, user.password);
                if (!isValid) {
                    throw new Error("Invalid credentials");
                }
                return {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    phone: user.phone,
                    userId: user.userId,
                    photo: user.photo,
                    role: user.role,
                    status: user.status,
                };
            }
        }),

        EmailProvider({
            async sendVerificationRequest({ identifier: email, url }) {
                // const user = await prisma.user.findUnique({ where: { email } });
                // if (!user) throw new Error(`User not found`);
                const { host } = new URL(url);
                try {
                    const html = await render(React.createElement(MagicLinkEmail, { url, email }));
                    await sendEmail({
                        to: email,
                        subject: `Sign in to ${host}`,
                        html,
                    });
                } catch (error) {
                    throw new Error(`Email could not be sent: ${error instanceof Error ? error.message : error}`);
                }
            }
        }),
    ],
    pages: {
        signIn: "/auth/signin",
    },
    session: {
        strategy: "jwt",
        maxAge: 7 * 24 * 60 * 60, // 7 days
        updateAge: 60 * 60, // 1 hour
    },
    secret: process.env.NEXTAUTH_SECRET,
    callbacks: {
        async signIn({ user, account }) {
            if (account?.provider === "email") {
                const email = typeof user.email === "string" ? user.email : undefined;
                if (!email) return false;
                const dbUser = await prisma.user.findUnique({ where: { email } });
                if (!dbUser || dbUser.status !== "APPROVED") {
                    return false;
                }
            } else {
                if (user.status !== "APPROVED") {
                    console.log("[signIn callback] Credentials not approved");
                    return false;
                }
            }
            return true;
        },

        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.name = user.name;
                token.email = user.email;
                token.phone = user.phone;
                token.userId = user.userId;
                token.photo = user.photo;
                token.role = user.role;
                token.status = user.status;
            }
            return token;
        },
        async session({ session, token }) {
            if (token) {
                session.user.id = token.id as string;
                session.user.name = token.name as string;
                session.user.email = token.email as string;
                session.user.phone = token.phone as string;
                session.user.userId = token.userId as string;
                session.user.photo = token.photo as string;
                session.user.role = token.role as Role;
                session.user.status = token.status as UserStatus;
            }
            return session;
        }
    }
}