import {
    router,
    adminProcedure
} from "@/server/api/trpc";
import { rechargeAndTransectionFilter, billingFilter } from "@/lib/schema/billing";
import { startOfDay, endOfDay, subDays, startOfToday, startOfMonth, endOfMonth } from 'date-fns';
import { PaginationSchema, pageLimitSchema } from "@/lib/schema/page";
import { cardNo } from "@/lib/schema/card";
import { inferRouterOutputs } from "@trpc/server";


export const billingRouter = router({
    getCardActivities: adminProcedure
        .input(rechargeAndTransectionFilter)
        .query(async ({ input, ctx }) => {
            const prisma = ctx.prisma;
            const { cardNo, days, activity, page, limit } = input;
            try {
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
                const pageInt = parseInt(page);
                const limitInt = parseInt(limit);
                if (activity === "RECHARGE") {
                    const rechargeCount = await prisma.recharge.count({
                        where: {
                            card: {
                                cardNumber: cardNo
                            },
                            ...dayFilter
                        }
                    });
                    if (rechargeCount === 0) {
                        throw new Error("No recharge activities found");
                    }
                    const recharges = await prisma.recharge.findMany({
                        where: {
                            card: {
                                cardNumber: cardNo
                            },
                            ...dayFilter
                        },
                        select: {
                            id: true,
                            points: true,
                            createdAt: true,
                            payment: {
                                select: {
                                    id: true,
                                    amount: true,
                                    status: true
                                }
                            }
                        },
                        skip: (pageInt - 1) * limitInt,
                        take: limitInt
                    });

                    const pagination: PaginationSchema = {
                        currentPage: pageInt,
                        limit: limitInt,
                        totalPages: Math.ceil(rechargeCount / limitInt),
                        totalItems: rechargeCount
                    };
                    return {
                        activities: recharges,
                        pagination
                    };

                }
                const transactionCount = await prisma.transaction.count({
                    where: {
                        card: {
                            cardNumber: cardNo
                        },
                        ...dayFilter
                    }
                });
                if (transactionCount === 0) {
                    throw new Error("No transaction activities found");
                }
                const transections = await prisma.transaction.findMany({
                    where: {
                        card: {
                            cardNumber: cardNo
                        },
                        ...dayFilter
                    },
                    skip: (pageInt - 1) * limitInt,
                    take: limitInt,
                    select: {
                        id: true,
                        productPrice: true,
                        productName: true,
                        pointsUsed: true,
                        total: true,
                        quantity: true,
                        shop: {
                            select: {
                                id: true,
                                name: true
                            }
                        },
                        createdAt: true,
                        status: true
                    }
                });

                const pagination: PaginationSchema = {
                    currentPage: pageInt,
                    limit: limitInt,
                    totalPages: Math.ceil(transactionCount / limitInt),
                    totalItems: transactionCount
                };
                return {
                    activities: transections,
                    pagination
                };
            } catch (error) {
                console.error("Error fetching card activities:", error);
                throw error;
            }
        }),
    getCardInformation: adminProcedure
        .input(cardNo)
        .query(async ({ input, ctx }) => {
            const prisma = ctx.prisma;
            try {
                const card = await prisma.card.findUnique({
                    where: {
                        cardNumber: input
                    },
                    select: {
                        id: true,
                        cardNumber: true,
                        cardHolder: true,
                        status: true,
                        user: {
                            select: {
                                id: true,
                                userId: true
                            }
                        }
                    }
                });
                if (!card) {
                    throw new Error("Card not found");
                }
                const lastTransaction = await prisma.transaction.findFirst({
                    where: {
                        cardId: card.id
                    },
                    orderBy: {
                        createdAt: 'desc'
                    },
                    select: {
                        createdAt: true
                    }
                });

                const lastRecharge = await prisma.recharge.findFirst({
                    where: {
                        cardId: card.id
                    },
                    orderBy: {
                        createdAt: 'desc'
                    },
                    select: {
                        createdAt: true
                    }
                });

                let lastActivity = null;
                if (lastTransaction && lastRecharge) {
                    lastActivity = lastTransaction.createdAt > lastRecharge.createdAt
                        ? lastTransaction.createdAt
                        : lastRecharge.createdAt;
                } else if (lastTransaction) {
                    lastActivity = lastTransaction.createdAt;
                } else if (lastRecharge) {
                    lastActivity = lastRecharge.createdAt;
                }
                return {
                    ...card,
                    lastActivity
                };
            } catch (error) {
                console.error("Error fetching card information:", error);
                throw error;

            }
        }),
    getCardStatistics: adminProcedure.input(cardNo).query(async ({ input, ctx }) => {
        const prisma = ctx.prisma;
        try {
            const card = await prisma.card.findUnique({
                where: {
                    cardNumber: input
                },
                select: {
                    id: true,
                    cardNumber: true,
                    points: true
                }
            });
            if (!card) {
                throw new Error("Card not found");
            }
            const totalPointsSpent = await prisma.transaction.aggregate({
                where: {
                    cardId: card.id,
                    status: 'COMPLETED'
                },
                _sum: {
                    pointsUsed: true
                }
            });

            const totalRecharges = await prisma.payment.aggregate({
                where: {
                    cardId: card.id,
                    status: 'COMPLETED'
                },
                _sum: {
                    amount: true
                }
            });
            return {
                ...card,
                totalPointsSpent: Number(totalPointsSpent._sum.pointsUsed) || 0,
                totalRecharges: Number(totalRecharges._sum.amount) || 0
            };
        } catch (error) {
            console.error("Error retrieving card information:", error);
            throw error;
        }
    }),
    getShopPerformance: adminProcedure
        .input(pageLimitSchema)
        .query(async ({ input, ctx }) => {
            const prisma = ctx.prisma;
            const { page, limit } = input;
            try {
                const shopCount = await prisma.shop.count();
                if (shopCount === 0) {
                    throw new Error("No shops found");
                }
                const pageInt = parseInt(page);
                const limitInt = parseInt(limit);
                const shops = await prisma.shop.findMany({
                    select: {
                        id: true,
                        name: true
                    },
                    skip: (pageInt - 1) * limitInt,
                    take: limitInt
                });
                const now = new Date();
                const todayStart = startOfToday();
                const todayEnd = endOfDay(now);
                const monthStart = startOfMonth(now);
                const monthEnd = endOfMonth(now);
                const shopWiseDetails = await Promise.all(shops.map(async (shop) => {
                    const todayRevenue = await prisma.transaction.aggregate({
                        _sum: {
                            total: true
                        },
                        where: {
                            shopId: shop.id,
                            createdAt: {
                                gte: todayStart,
                                lt: todayEnd
                            },
                            status: 'COMPLETED'
                        }
                    });
                    const monthRevenue = await prisma.transaction.aggregate({
                        _sum: {
                            total: true
                        },
                        where: {
                            shopId: shop.id,
                            createdAt: {
                                gte: monthStart,
                                lt: monthEnd
                            },
                            status: 'COMPLETED'
                        }
                    });
                    const todayTransactionCount = await prisma.transaction.count({
                        where: {
                            shopId: shop.id,
                            createdAt: {
                                gte: todayStart,
                                lt: todayEnd
                            },
                        }
                    });

                    const lastTransaction = await prisma.transaction.findFirst({
                        where: {
                            shopId: shop.id,
                        },
                        orderBy: {
                            createdAt: 'desc'
                        },
                        select: {
                            createdAt: true,
                        }
                    });
                    return {
                        ...shop,
                        todayRevenue: todayRevenue._sum.total ? Number(todayRevenue._sum.total) : 0,
                        monthRevenue: monthRevenue._sum.total ? Number(monthRevenue._sum.total) : 0,
                        todayTransactionCount,
                        lastTransaction: lastTransaction?.createdAt ? lastTransaction?.createdAt : null
                    }
                }));

                const pagination: PaginationSchema = {
                    currentPage: pageInt,
                    limit: limitInt,
                    totalItems: shopCount,
                    totalPages: Math.ceil(shopCount / limitInt)
                };
                return {
                    shops: shopWiseDetails,
                    pagination
                };
            } catch (error) {
                console.error("Error fetching shop performance:", error);
                throw error;

            }
        }),
    filteredTransactions: adminProcedure
        .input(billingFilter)
        .query(async ({ input, ctx }) => {
            const prisma = ctx.prisma;
            const { identifier, page, limit, shopId, days } = input;
            try {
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
                        shopId: shopId,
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
                                    shop: {
                                        id: { contains: identifier, mode: 'insensitive' }
                                    }
                                },
                                {
                                    shop: {
                                        name: { contains: identifier, mode: 'insensitive' }
                                    }
                                },
                                {
                                    productName: { contains: identifier, mode: 'insensitive' }
                                }
                            ]
                        }),

                    }
                })
                if (transactionCount === 0) {
                    throw new Error("No transactions found");
                }
                const pageInt = parseInt(page);
                const limitInt = parseInt(limit);
                const transactions = await prisma.transaction.findMany({
                    where: {
                        shopId: shopId,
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
                                    shop: {
                                        id: { contains: identifier, mode: 'insensitive' }
                                    }
                                },
                                {
                                    shop: {
                                        name: { contains: identifier, mode: 'insensitive' }
                                    }
                                },
                                {
                                    productName: { contains: identifier, mode: 'insensitive' }
                                }
                            ]
                        }),

                    },
                    skip: (pageInt - 1) * limitInt,
                    take: limitInt,
                    orderBy: {
                        createdAt: 'desc'
                    },
                    select: {
                        id: true,
                        quantity: true,
                        total: true,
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
                        productName: true,
                        productPrice: true,
                        pointsUsed: true,
                        createdAt: true,
                        status: true,
                    }
                });

                const pagination: PaginationSchema = {
                    currentPage: pageInt,
                    totalPages: Math.ceil(transactionCount / limitInt),
                    limit: limitInt,
                    totalItems: transactionCount
                }
                return {
                    transactions,
                    pagination
                };
            } catch (error) {
                console.error("Error fetching filtered transactions:", error);
                throw error;

            }
        })
});

export type BillingRouterOutputs = inferRouterOutputs<typeof billingRouter>;