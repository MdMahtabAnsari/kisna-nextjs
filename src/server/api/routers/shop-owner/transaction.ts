import {
    router,
    shopOwnerProcedure
} from "@/server/api/trpc";
import { startOfToday, endOfDay, subDays, startOfDay } from 'date-fns';
import { TransactionReceiptEmail } from '../../../../../emails/transection';
import { render } from "@react-email/components";
import { sendEmail } from "@/lib/mail";
import * as React from "react";
import { LogType, EntityType, TransactionStatus } from "../../../../../generated/prisma";
import { createTransection } from "@/lib/schema/shop-owner/transection";
import { PaginationSchema } from "@/lib/schema/page";
import { transectionFilter } from "@/lib/schema/transection";
import { inferRouterOutputs } from "@trpc/server";

export const transactionRouter = router({
    getAverageTransactionAmount: shopOwnerProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const totalAmount = await prisma.transaction.aggregate({
                where: {
                    shop: {
                        ownerId: ctx.session?.user.id as string
                    },
                    status: 'COMPLETED'
                },
                _avg: {
                    total: true
                }
            });

            return {
                totalAmount: Number(totalAmount._avg.total) || 0
            };
        } catch (error) {
            console.error("Error retrieving average transaction amount:", error);
            throw error;
        }
    }),
    getSales: shopOwnerProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const totalAmount = await prisma.transaction.aggregate({
                where: {
                    shop: {
                        ownerId: ctx.session?.user.id as string

                    },
                    status: 'COMPLETED'
                },
                _sum: {
                    total: true
                },
            });
            return {
                totalAmount: Number(totalAmount._sum.total) || 0
            };
        } catch (error) {
            console.error("Error retrieving total sales amount:", error);
            throw error;
        }
    }),
    getTotalTransactionAmount: shopOwnerProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const totalAmount = await prisma.transaction.aggregate({
                where: {
                    shop: {
                        ownerId: ctx.session?.user.id as string
                    }
                },
                _sum: {
                    total: true
                },
            });
            return {
                totalAmount: Number(totalAmount._sum.total) || 0
            };
        } catch (error) {
            console.error("Error retrieving total transaction amount:", error);
            throw error;
        }
    }),
    getTodayTransactionCount: shopOwnerProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const now = new Date();
            const todayStart = startOfToday();
            const todayEnd = endOfDay(now);
            const totalTransactions = await prisma.transaction.count({
                where: {
                    createdAt: {
                        gte: todayStart,
                        lt: todayEnd
                    },
                    shop: {
                        ownerId: ctx.session?.user.id as string
                    }
                }
            });
            return {
                totalTransactions
            };
        } catch (error) {
            console.error("Error retrieving today's transaction count:", error);
            throw error;
        }
    }),
    getTotalTransactionCount: shopOwnerProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const totalTransections = await prisma.transaction.count({
                where: {
                    shop: {
                        ownerId: ctx.session?.user.id as string
                    }
                }
            });
            return {
                totalTransections
            };
        } catch (error) {
            console.error("Error retrieving total transaction count:", error);
            throw error;
        }
    }),
    createTransaction: shopOwnerProcedure
        .input(createTransection)
        .mutation(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            const { cart, cardNo } = input;
            try {
                const card = await prisma.card.findUnique({
                    where: { cardNumber: cardNo },
                    select: {
                        id: true,
                        status: true,
                        points: true,
                        userId: true,
                        shop: {
                            select: {
                                id: true,
                                ownerId: true
                            }
                        },
                        expiryDate: true,
                    }
                });
                if (!card) {
                    throw new Error("Card not found");
                }
                if (card.shop.ownerId !== ctx.session?.user.id) {
                    throw new Error("Forbidden");
                }
                if (card.status !== 'ACTIVE') {
                    throw new Error("Card is not active");
                }
                if (card.expiryDate < new Date()) {
                    const expiredCard = await prisma.card.update({
                        where: { id: card.id },
                        data: { status: 'EXPIRED' }
                    });
                    await prisma.log.create({
                        data: {
                            logType: 'AUTO_EXPIRE',
                            entityType: 'CARD',
                            entityId: card.id,
                            beforeChange: card,
                            afterChange: expiredCard,
                            description: `Card expired on ${new Date().toISOString()}`
                        }
                    });
                    throw new Error("Card is expired");
                }
                const totalPrice = cart.reduce((acc, item) => acc + (parseFloat(item.price) * item.quantity), 0);
                if (totalPrice > Number(card.points)) {
                    throw new Error("Insufficient points on card");
                }
                const formatedCart = cart.map(item => {
                    return {
                        productName: item.name,
                        productPrice: Number(item.price),
                        quantity: item.quantity,
                        pointsUsed: Number(item.price) * item.quantity,
                        userId: card.userId,
                        status: 'COMPLETED' as TransactionStatus,
                        cardId: card.id,
                        shopId: card.shop.id,
                        total: Number(item.price) * item.quantity
                    }
                });
                const bulkTransaction = await prisma.$transaction([
                    prisma.transaction.createMany({
                        data: formatedCart,
                        skipDuplicates: true
                    }),
                    prisma.card.update({
                        where: { id: card.id },
                        data: {
                            points: {
                                decrement: totalPrice
                            }
                        }
                    })
                ]);
                if (!bulkTransaction) {
                    throw new Error("Transaction failed");
                }
                const lastCreatedTransactions = await prisma.transaction.findMany({
                    where: {
                        cardId: card.id,
                        shopId: card.shop.id
                    },
                    orderBy: {
                        createdAt: 'desc'
                    },
                    take: formatedCart.length
                });

                const transectionLog = lastCreatedTransactions.map(transection => {
                    return {
                        logType: 'TRANSACTION' as LogType,
                        entityType: 'TRANSACTION' as EntityType,
                        entityId: transection.id,
                        afterChange: transection,
                        description: `Transaction of ₹${transection.total} for ${transection.productName} created by ${ctx.session?.user.userId}`,
                        performedById: ctx.session?.user.id as string,
                    }
                });
                await prisma.log.createMany({
                    data: transectionLog
                });
                const cardDetails = await prisma.card.findUnique({
                    where: { cardNumber: cardNo },
                    select: {
                        points: true,
                        user: {
                            select: {
                                email: true,
                                name: true
                            }
                        },
                        shop: {
                            select: {
                                name: true,
                                address: true
                            }
                        }
                    }
                });
                if (lastCreatedTransactions.length > 0 && cardDetails) {
                    const formatedTransection = lastCreatedTransactions.map(transection => {
                        return {
                            ...transection,
                            pointsUsed: Number(transection.pointsUsed),
                            total: Number(transection.total),
                            productPrice: Number(transection.productPrice)
                        };
                    });
                    const emailHtml = await render(React.createElement(TransactionReceiptEmail, { transactions: formatedTransection, name: cardDetails.user.name, cardNo: cardNo, remainingBalance: Number(cardDetails.points), shopName: cardDetails.shop.name, totalPointsUsed: totalPrice }));
                    await sendEmail({
                        to: cardDetails.user.email,
                        subject: "Your Transaction Receipt",
                        html: emailHtml
                    });
                }

                return { transactions: bulkTransaction }


            } catch (error) {
                console.error("Error creating transaction:", error);
                throw error;
            }
        }),
    filteredTransactions: shopOwnerProcedure
        .input(transectionFilter)
        .query(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            const { identifier, page, limit, status, days } = input;
            try {
                const pageInt = parseInt(page) || 1;
                const limitInt = parseInt(limit) || 10;
                const now = new Date();
                const dayFilter = days === "1"
                    ? {
                        createdAt: {
                            gte: startOfDay(now),
                            lte: endOfDay(now)
                        }
                    }
                    : days
                        ? {
                            createdAt: {
                                gte: startOfDay(subDays(now, Number(days) - 1)),
                                lte: endOfDay(now)
                            }
                        }
                        : {};
                const transactionCount = await prisma.transaction.count({
                    where: {
                        ...dayFilter,
                        ...(identifier && {
                            OR: [
                                {
                                    card: {
                                        id: { contains: identifier, mode: 'insensitive' }
                                    }
                                },
                                {
                                    card: {
                                        cardNumber: { contains: identifier, mode: 'insensitive' }
                                    }
                                },
                                {
                                    card: {
                                        cardHolder: { contains: identifier, mode: 'insensitive' }
                                    }
                                },
                                {
                                    card: {
                                        user: {
                                            id: { contains: identifier, mode: 'insensitive' }
                                        }
                                    }
                                },
                                {
                                    card: {
                                        user: {
                                            userId: { contains: identifier, mode: 'insensitive' }
                                        }
                                    }
                                },
                                {
                                    productName: { contains: identifier, mode: 'insensitive' }
                                },
                                {
                                    id: { contains: identifier, mode: 'insensitive' }
                                }
                            ]
                        }),
                        ...(status && { status: status }),
                        shop: {
                            ownerId: ctx.session?.user.id as string
                        }
                    }
                });
                if (transactionCount === 0) {
                    throw new Error("No transactions found");
                }
                const transactions = await prisma.transaction.findMany({
                    where: {
                        ...dayFilter,
                        ...(identifier && {
                            OR: [
                                {
                                    card: {
                                        id: { contains: identifier, mode: 'insensitive' }
                                    }
                                },
                                {
                                    card: {
                                        cardNumber: { contains: identifier, mode: 'insensitive' }
                                    }
                                },
                                {
                                    card: {
                                        cardHolder: { contains: identifier, mode: 'insensitive' }
                                    }
                                },
                                {
                                    card: {
                                        user: {
                                            id: { contains: identifier, mode: 'insensitive' }
                                        }
                                    }
                                },
                                {
                                    card: {
                                        user: {
                                            userId: { contains: identifier, mode: 'insensitive' }
                                        }
                                    }
                                },
                                {
                                    productName: { contains: identifier, mode: 'insensitive' }
                                },
                                {
                                    id: { contains: identifier, mode: 'insensitive' }
                                }
                            ]
                        }),
                        ...(status && { status: status }),
                        shop: {
                            ownerId: ctx.session?.user.id as string
                        }
                    },

                    skip: (pageInt - 1) * limitInt,
                    take: limitInt,
                    orderBy: {
                        createdAt: 'desc'
                    },
                    select: {
                        id: true,
                        productName: true,
                        productPrice: true,
                        pointsUsed: true,
                        createdAt: true,
                        status: true,
                        quantity: true,
                        card: {
                            select: {
                                id: true,
                                cardNumber: true,
                                cardHolder: true,
                                user: {
                                    select: {
                                        id: true,
                                        userId: true
                                    }
                                }
                            }
                        },
                        shop: {
                            select: {
                                id: true,
                                name: true
                            }
                        }
                    }
                });
                const totalPages = Math.ceil(transactionCount / limitInt);

                const pagination: PaginationSchema = {
                    currentPage: pageInt,
                    limit: limitInt,
                    totalItems: transactionCount,
                    totalPages: totalPages
                }
                return { transactions, pagination };
            } catch (error) {
                console.error("Error retrieving filtered transactions:", error);
                throw error;
            }
        })

});

export type TransactionRouterOutputs = inferRouterOutputs<typeof transactionRouter>;