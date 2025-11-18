/**
 * YOU PROBABLY DON'T NEED TO EDIT THIS FILE, UNLESS:
 * 1. You want to modify request context (see Part 1).
 * 2. You want to create a new middleware or type of procedure (see Part 3).
 *
 * TL;DR - This is where all the tRPC server stuff is created and plugged in. The pieces you will
 * need to use are documented accordingly near the end.
 */

import { initTRPC } from "@trpc/server";
import superjson from "superjson";
import { ZodError } from "zod";

import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import {prisma} from "@/lib/db/prisma";
import {z} from "zod/v4";


export const createContext = async (opts: { headers: Headers }) => {
    const session = await getServerSession(authOptions);

    return {
        session,
        prisma,
        ...opts,
    };
};

export type Context = Awaited<ReturnType<typeof createContext>>;

const t = initTRPC.context<Context>().create({
    transformer: superjson,
    errorFormatter({ shape, error }) {
        return {
            ...shape,
            data: {
                ...shape.data,
                zodError:
                    error.cause instanceof ZodError ? z.treeifyError(error.cause) : null,
            },
        };
    },
}

);

// Middleware: Protect routes
const isAuthed = t.middleware(({ ctx, next }) => {
    if (!ctx.session?.user) {
        throw new Error("UNAUTHORIZED");
    }
    return next({ ctx: { ...ctx } });
});

// Middleware isAdmin
const isAdmin = t.middleware(({ ctx, next }) => {
    if (ctx.session?.user?.role !== 'ADMIN') {
        throw new Error("FORBIDDEN");
    }
    return next({ ctx: { ...ctx } });
});

// Middleware isShopOwner
const isShopOwner = t.middleware(({ ctx, next }) => {
    if (ctx.session?.user?.role !== 'SHOP_OWNER') {
        throw new Error("FORBIDDEN");
    }
    return next({ ctx: { ...ctx } });
});

// Middleware isUser
const isUser = t.middleware(({ ctx, next }) => {
    if (ctx.session?.user?.role !== "USER") {
        throw new Error("FORBIDDEN");
    }
    return next({ ctx: { ...ctx } });
});

// Middleware:isAdmin or ShopOwner
const isAdminOrShopOwner = t.middleware(({ ctx, next }) => {
    if (ctx.session?.user?.role !== "ADMIN" && ctx.session?.user?.role !== "SHOP_OWNER") {
        throw new Error("FORBIDDEN");
    }
    return next({ ctx: { ...ctx } });
});

// Middleware: isActive
const isActive = t.middleware(({ ctx, next }) => {
    if (ctx.session?.user?.status !== "APPROVED") {
        throw new Error("FORBIDDEN");
    }
    return next({ ctx: { ...ctx } });
});

export const publicProcedure = t.procedure;
export const protectedProcedure = t.procedure.use(isAuthed).use(isActive);

export const router = t.router;
export const middleware = t.middleware;

export const adminProcedure = protectedProcedure.use(isAdmin)
export const shopOwnerProcedure = protectedProcedure.use(isShopOwner)
export const userProcedure = protectedProcedure.use(isUser)
export const adminOrShopOwnerProcedure = protectedProcedure.use(isAdminOrShopOwner)


export const createCallerFactory = t.createCallerFactory;
