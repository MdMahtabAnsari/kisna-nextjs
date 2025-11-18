import { userFilter, createUserSchema } from "@/lib/schema/user";
import { PaginationSchema } from "@/lib/schema/page";
import { inferRouterOutputs } from "@trpc/server";
import { WelcomeEmail } from '../../../../../emails/welcome-email';
import { BlockUserEmail } from '../../../../../emails/block-user';
import { ApproveAccountEmail } from '../../../../../emails/approve-account';
import * as React from "react";
import { render } from "@react-email/components";
import { sendEmail } from "@/lib/mail";
import { hash } from "bcryptjs";
import { DocumentType } from "../../../../../generated/prisma";
import { id } from "@/lib/schema/common";
import { startOfMonth, subMonths, endOfMonth } from 'date-fns'
import {
    router,
    adminProcedure
} from "@/server/api/trpc";



export const userRouter = router({
    filterUsers: adminProcedure.input(userFilter).query(async ({ input, ctx }) => {
        const { identifier, role, status, page, limit } = input;
        const pageInt = page ? parseInt(page) : 1;
        const limitInt = limit ? parseInt(limit) : 10;
        const prisma = ctx.prisma;
        try {
            const totalUsers = await prisma.user.count({
                where: {
                    NOT: {
                        id: ctx.session?.user?.id
                    },
                    // Only add OR clause if identifier exists
                    ...(identifier && {
                        OR: [
                            {
                                email: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            },
                            {
                                name: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            },
                            {
                                userId: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            },
                            {
                                phone: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            },
                            {
                                aadhaarNumber: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            }
                        ]
                    }),
                    status: status,
                    role: role
                }
            })

            if (totalUsers === 0) {
                throw new Error("No users found");
            }
            const users = await prisma.user.findMany({
                where: {
                    NOT: {
                        id: ctx.session?.user?.id
                    },
                    ...(identifier && {
                        OR: [
                            {
                                email: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            },
                            {
                                name: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            },
                            {
                                userId: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            },
                            {
                                phone: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            },
                            {
                                aadhaarNumber: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            }
                        ]
                    }),
                    status: status,
                    role: role
                },
                orderBy: {
                    createdAt: 'desc'
                },
                skip: (pageInt - 1) * limitInt,
                take: limitInt,
                select: {
                    id: true,
                    userId: true,
                    email: true,
                    name: true,
                    role: true,
                    status: true,
                    createdAt: true,
                }
            })
            const totalPages = Math.ceil(totalUsers / limitInt);
            const pagination: PaginationSchema = {
                currentPage: pageInt,
                limit: limitInt,
                totalPages: totalPages,
                totalItems: totalUsers
            };

            return { users, pagination };
        } catch (error) {
            console.error("Error fetching users:", error);
            const message = error instanceof Error ? error.message : "An unexpected error occurred";
            throw new Error(message);
        }
    }),
    createUser: adminProcedure.input(createUserSchema).mutation(async ({ input, ctx }) => {
        const prisma = ctx.prisma;
        const { user, documents } = input;
        try {
            const hashedPassword = await hash(user.password, 10);
            const newUser = await prisma.user.create({
                data: {
                    ...user,
                    createdById: ctx.session?.user?.id,
                    password: hashedPassword
                }
            });
            if (!newUser) {
                throw new Error("Failed to create user");
            }
            const arrayOfDocs: { userId: string, type: DocumentType, url: string }[] = documents ? Object.entries(documents).map(([key, value]) => ({
                userId: newUser.id,
                type: key === "photo" ? "PHOTO" : key === "aadhaarFront" ? "AADHAAR_FRONT" : "AADHAAR_BACK",
                url: value
            })) : [];
            const filteredDocs = arrayOfDocs.filter(doc => doc.url);
            if (filteredDocs.length > 0) {
                await prisma.document.createMany({
                    data: filteredDocs
                });
            }
            await prisma.log.create({
                data: {
                    entityId: newUser.id,
                    entityType: "USER",
                    logType: "CREATE",
                    performedById: ctx.session?.user?.id,
                    afterChange: JSON.stringify(newUser),
                    description: `user ${newUser.id} created by ${ctx.session?.user?.userId}`
                }
            });
            const html = await render(React.createElement(WelcomeEmail, { name: newUser.name, email: newUser.email }));
            await sendEmail({
                to: newUser.email,
                subject: "Welcome to Kisna",
                html: html
            });
            const { password, ...userWithoutPassword } = newUser;
            return userWithoutPassword;

        } catch (error) {
            console.error("Error creating user:", error);
            const message = error instanceof Error ? error.message : "An unexpected error occurred";
            throw new Error(message);
        }
    }),
    unblockUser: adminProcedure.input(id).mutation(async ({ input, ctx }) => {
        const prisma = ctx.prisma;
        try {
            const isUserExists = await prisma.user.findUnique({ where: { id: input } });
            if (!isUserExists) {
                throw new Error("User not found");
            }
            if (isUserExists.status !== 'BLOCKED') {
                throw new Error("User is not blocked");
            }
            const user = await prisma.user.update({
                where: { id: input },
                data: { status: 'APPROVED' }
            });
            await prisma.log.create({
                data: {
                    logType: 'UNBLOCK',
                    entityType: 'USER',
                    entityId: input,
                    beforeChange: isUserExists,
                    afterChange: user,
                    performedById: ctx.session?.user?.id,
                    description: `User: ${user.name} has been unblocked by ${ctx.session?.user?.userId}`
                }
            });
            const { password, ...userWithoutPassword } = user;
            return userWithoutPassword;
        } catch (error) {
            console.error("Error unblocking user:", error);
            const message = error instanceof Error ? error.message : "An unexpected error occurred";
            throw new Error(message);
        }
    }),
    getUserStaticsForMonth: adminProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const now = new Date();
            const thisMonthStart = startOfMonth(now);
            const lastMonthStart = startOfMonth(subMonths(now, 1));
            const lastMonthEnd = endOfMonth(subMonths(now, 1));
            const totalUsers = await prisma.user.count();
            const thisMonthUsers = await prisma.user.count({
                where: {
                    createdAt: {
                        gte: thisMonthStart,
                        lt: now
                    }
                }
            });
            const lastMonthUsers = await prisma.user.count({
                where: {
                    createdAt: {
                        gte: lastMonthStart,
                        lte: lastMonthEnd
                    }
                }
            });
            const percentageChange = lastMonthUsers > 0
                ? ((thisMonthUsers - lastMonthUsers) / lastMonthUsers) * 100
                : (thisMonthUsers > 0 ? 100 : 0);
            return { totalUsers, percentageChange };
        } catch (error) {
            console.error("Error retrieving user statistics:", error);
            const message = error instanceof Error ? error.message : "An unexpected error occurred";
            throw new Error(message);
        }
    }),
    blockUser: adminProcedure.input(id).mutation(async ({ input, ctx }) => {
        const prisma = ctx.prisma;
        try {
            const isUserExists = await prisma.user.findUnique({ where: { id: input } });
            if (!isUserExists) {
                throw new Error("User not found");
            }
            if (isUserExists.status !== 'PENDING' && isUserExists.status !== 'APPROVED') {
                throw new Error("User is not pending or approved");
            }
            const user = await prisma.user.update({
                where: { id: input },
                data: { status: 'BLOCKED' }
            });
            await prisma.log.create({
                data: {
                    logType: 'BLOCK',
                    entityType: 'USER',
                    entityId: input,
                    beforeChange: isUserExists,
                    afterChange: user,
                    performedById: ctx.session?.user?.id,
                    description: `User: ${user.name} has been blocked by ${ctx.session?.user?.userId}`
                }
            });
            const html = await render(React.createElement(BlockUserEmail, { name: user.name, email: user.email }));

            await sendEmail({
                to: user.email,
                subject: "Your account has been blocked",
                html: html
            });
            const { password, ...userWithoutPassword } = user;
            return userWithoutPassword;
        } catch (error) {
            console.error("Error blocking user:", error);
            const message = error instanceof Error ? error.message : "An unexpected error occurred";
            throw new Error(message);
        }
    }),
    approveUser: adminProcedure.input(id).mutation(async ({ input, ctx }) => {
        const prisma = ctx.prisma;
        try {
            const isUserExists = await prisma.user.findUnique({ where: { id: input } });
            if (!isUserExists) {
                throw new Error("User not found");
            }
            if (isUserExists.status !== 'PENDING') {
                throw new Error("User is not pending");
            }
            const user = await prisma.user.update({
                where: { id: input },
                data: { status: 'APPROVED' }
            });
            await prisma.log.create({
                data: {
                    logType: 'APPROVE',
                    entityType: 'USER',
                    entityId: input,
                    beforeChange: isUserExists,
                    afterChange: user,
                    performedById: ctx.session?.user?.id,
                    description: `User: ${user.name} has been approved by ${ctx.session?.user?.userId}`
                }
            });
            const html = await render(React.createElement(ApproveAccountEmail, { name: user.name, email: user.email }));

            await sendEmail({
                to: user.email,
                subject: "Your account has been approved",
                html: html
            });
            const { password, ...userWithoutPassword } = user;
            return userWithoutPassword;

        } catch (error) {
            console.error("Error approving user:", error);
            const message = error instanceof Error ? error.message : "An unexpected error occurred";
            throw new Error(message);
        }
    }),
})

export type UserRouterOutputs = inferRouterOutputs<typeof userRouter>;