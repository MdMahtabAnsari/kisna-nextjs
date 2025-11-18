import {
    router,
    adminProcedure
} from "@/server/api/trpc";
import { id } from "@/lib/schema/common";
import { startOfDay, endOfDay, subDays, startOfToday, startOfMonth, subMonths, endOfMonth } from 'date-fns'
import { transectionFilter } from "@/lib/schema/transection";
import { PaginationSchema } from "@/lib/schema/page";
import { inferRouterOutputs } from "@trpc/server";

export const transactionRouter = router({
    getAverageTransactionAmountStatisticsByShopId: adminProcedure
        .input(id)
        .query(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            try {
                const now = new Date();
                const todayStart = startOfDay(now);
                const todayEnd = endOfDay(now);
                const lastDayStart = startOfDay(subDays(now, 1));
                const lastDayEnd = endOfDay(subDays(now, 1));
                const totalAmount = await prisma.transaction.aggregate({
                    where: {
                        shopId: input
                    },
                    _avg: {
                        total: true
                    }
                });
                const todayAmount = await prisma.transaction.aggregate({
                    where: {
                        shopId: input,
                        createdAt: {
                            gte: todayStart,
                            lte: todayEnd
                        }
                    },
                    _avg: {
                        total: true
                    }
                });
                const lastDayAmount = await prisma.transaction.aggregate({
                    where: {
                        shopId: input,
                        createdAt: {
                            gte: lastDayStart,
                            lte: lastDayEnd
                        }
                    },
                    _avg: {
                        total: true
                    }
                });
                const todayTotal = todayAmount._avg.total ? Number(todayAmount._avg.total) : 0;
                const lastDayTotal = lastDayAmount._avg.total ? Number(lastDayAmount._avg.total) : 0;

                const percentageChange = lastDayTotal > 0
                    ? ((todayTotal - lastDayTotal) / lastDayTotal) * 100
                    : (todayTotal > 0 ? 100 : 0);

                return {
                    totalAmount: Number(totalAmount._avg.total) || 0,
                    todayPercentageChange: percentageChange
                };
            } catch (error) {
                console.error("Error retrieving transaction statistics:", error);
                throw error;
            }
        }),
    getAverageTransactionAmountStatistics: adminProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const now = new Date();
                const todayStart = startOfDay(now);
                const todayEnd = endOfDay(now);
                const lastDayStart = startOfDay(subDays(now, 1));
                const lastDayEnd = endOfDay(subDays(now, 1));
                const totalAmount = await prisma.transaction.aggregate({
                    _avg: {
                        total: true
                    }
                });
                const todayAmount = await prisma.transaction.aggregate({
                    where: {
                        createdAt: {
                            gte: todayStart,
                            lte: todayEnd
                        }
                    },
                    _avg: {
                        total: true
                    }
                });
                const lastDayAmount = await prisma.transaction.aggregate({
                    where: {
                        createdAt: {
                            gte: lastDayStart,
                            lte: lastDayEnd
                        }
                    },
                    _avg: {
                        total: true
                    }
                });
                const todayTotal = todayAmount._avg.total ? Number(todayAmount._avg.total) : 0;
                const lastDayTotal = lastDayAmount._avg.total ? Number(lastDayAmount._avg.total) : 0;
                const percentageChange = lastDayTotal > 0
                    ? ((todayTotal - lastDayTotal) / lastDayTotal) * 100
                    : (todayTotal > 0 ? 100 : 0);

                return {
                    totalAmount: Number(totalAmount._avg.total) || 0,
                    todayPercentageChange: percentageChange
                };
            } catch (error) {
                console.error("Error retrieving transaction statistics:", error);
                throw error;
            }
        }),
    getTransactionAmount: adminProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const totalAmount = await prisma.transaction.aggregate({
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
    getCompletedTransactionCount: adminProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const totalTransactions = await prisma.transaction.count({
                    where: {
                        status: 'COMPLETED'
                    }
                });
                return {
                    totalTransactions
                };
            } catch (error) {
                console.error("Error retrieving total completed transaction count:", error);
                throw error;
            }
        }),
    getTodayTransactionCount: adminProcedure
        .query(async ({ ctx }) => {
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
    getTransactionCountStatisticsByShopId: adminProcedure
        .input(id)
        .query(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            try {
                const now = new Date();
                const todayStart = startOfDay(now);
                const todayEnd = endOfDay(now);
                const lastDayStart = startOfDay(subDays(now, 1));
                const lastDayEnd = endOfDay(subDays(now, 1));
                const totalTransactions = await prisma.transaction.count({
                    where: {
                        shopId: input,
                    },
                });
                const todayTransactions = await prisma.transaction.count({
                    where: {
                        shopId: input,
                        createdAt: {
                            gte: todayStart,
                            lt: todayEnd,
                        },
                    },
                });
                const lastDayTransactions = await prisma.transaction.count({
                    where: {
                        shopId: input,
                        createdAt: {
                            gte: lastDayStart,
                            lt: lastDayEnd,
                        },
                    },
                });
                const percentageChange = lastDayTransactions > 0 ? ((todayTransactions - lastDayTransactions) / lastDayTransactions) * 100 : todayTransactions > 0 ? 100 : 0;
                return {
                    totalTransactions,
                    todayPercentageChange: percentageChange
                };
            } catch (error) {
                console.error("Error retrieving today's transaction count statistics:", error);
                throw error;
            }
        }),
    getTransactionCountStatistics: adminProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const now = new Date();
                const todayStart = startOfDay(now);
                const todayEnd = endOfDay(now);
                const lastDayStart = startOfDay(subDays(now, 1));
                const lastDayEnd = endOfDay(subDays(now, 1));
                const totalTransactions = await prisma.transaction.count();
                const todayTransactions = await prisma.transaction.count({
                    where: {
                        createdAt: {
                            gte: todayStart,
                            lt: todayEnd
                        }
                    }
                });
                const lastDayTransactions = await prisma.transaction.count({
                    where: {
                        createdAt: {
                            gte: lastDayStart,
                            lt: lastDayEnd
                        }
                    }
                });
                const percentageChange = lastDayTransactions > 0
                    ? ((todayTransactions - lastDayTransactions) / lastDayTransactions) * 100
                    : (todayTransactions > 0 ? 100 : 0);
                return {
                    totalTransactions,
                    todayPercentageChange: percentageChange
                };
            } catch (error) {
                console.error("Error retrieving today's transaction count statistics:", error);
                throw error;
            }
        }),

    getTotalTransactionCount: adminProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const totalTransactions = await prisma.transaction.count();
                return {
                    totalTransactions
                };
            } catch (error) {
                console.error("Error retrieving total transaction count:", error);
                throw error;
            }
        }),
    getUniqueUserTransactionCountByShopId: adminProcedure.input(id)
        .query(async ({ input, ctx }) => {
            const prisma = ctx.prisma;
            try {
                const totalUniqueUsers = await prisma.transaction.findMany({
                    where: {
                        shopId: input
                    },
                    select: {
                        userId: true
                    },
                    distinct: ['userId']
                });
                const now = new Date();
                const todayStart = startOfDay(now);
                const todayEnd = endOfDay(now);
                const lastDayStart = startOfDay(subDays(now, 1));
                const lastDayEnd = endOfDay(subDays(now, 1));

                const todayUniqueUsers = await prisma.transaction.findMany({
                    where: {
                        shopId: input,
                        createdAt: {
                            gte: todayStart,
                            lte: todayEnd
                        }
                    },
                    select: {
                        userId: true
                    },
                    distinct: ['userId']
                });

                const lastDayUniqueUsers = await prisma.transaction.findMany({
                    where: {
                        shopId: input,
                        createdAt: {
                            gte: lastDayStart,
                            lte: lastDayEnd
                        }
                    },
                    select: {
                        userId: true
                    },
                    distinct: ['userId']
                });
                const todayUniqueUsersCount = todayUniqueUsers.length;
                const lastDayUniqueUsersCount = lastDayUniqueUsers.length;
                const percentageChange = lastDayUniqueUsersCount > 0
                    ? ((todayUniqueUsersCount - lastDayUniqueUsersCount) / lastDayUniqueUsersCount) * 100
                    : (todayUniqueUsersCount > 0 ? 100 : 0);
                return {
                    totalUniqueUsers: totalUniqueUsers.length,
                    todayPercentageChange: percentageChange
                };
            } catch (error) {
                console.error("Error retrieving unique user transaction statistics:", error);
                throw error;
            }
        }),

    filteredTransactions: adminProcedure
        .input(
            transectionFilter
        )
        .query(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            const { identifier, page, limit, status, days, shopId } = input;
            const pageInt = page ? parseInt(page) : 1;
            const limitInt = limit ? parseInt(limit) : 10;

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
                        ...dayFilter,
                        ...(shopId && { shopId: shopId }),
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
                                },
                                {
                                    id: { contains: identifier, mode: 'insensitive' }
                                }
                            ]
                        }),
                        ...(status && { status: status })
                    }
                });
                if (transactionCount === 0) {
                    throw new Error('No transactions found');
                }
                const transactions = await prisma.transaction.findMany({
                    where: {
                        ...dayFilter,
                        ...(shopId && { shopId: shopId }),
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
                                },
                                {
                                    id: { contains: identifier, mode: 'insensitive' }
                                }
                            ]
                        }),
                        ...(status && { status: status })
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
        }),

    getRevenueAmountStatisticsByShopId: adminProcedure
        .input(id)
        .query(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            try {
                const now = new Date();
                const todayStart = startOfDay(now);
                const todayEnd = endOfDay(now);
                const lastDayStart = startOfDay(subDays(now, 1));
                const lastDayEnd = endOfDay(subDays(now, 1));
                const totalRevenue = await prisma.transaction.aggregate({
                    where: {
                        status: 'COMPLETED',
                        shopId: input,
                    },
                    _sum: {
                        total: true
                    }
                });
                const todayRevenue = await prisma.transaction.aggregate({
                    where: {
                        shopId: input,
                        status: 'COMPLETED',
                        createdAt: {
                            gte: todayStart,
                            lte: todayEnd
                        }
                    },
                    _sum: {
                        total: true
                    }
                });
                const lastDayRevenue = await prisma.transaction.aggregate({
                    where: {
                        shopId: input,
                        status: 'COMPLETED',
                        createdAt: {
                            gte: lastDayStart,
                            lte: lastDayEnd
                        }
                    },
                    _sum: {
                        total: true
                    }
                });
                const todayTotal = todayRevenue._sum.total ? Number(todayRevenue._sum.total) : 0;
                const lastDayTotal = lastDayRevenue._sum.total ? Number(lastDayRevenue._sum.total) : 0;

                const percentageChange = lastDayTotal > 0
                    ? ((todayTotal - lastDayTotal) / lastDayTotal) * 100
                    : (todayTotal > 0 ? 100 : 0);
                return {
                    totalRevenue: Number(totalRevenue._sum.total) || 0,
                    todayPercentageChange: percentageChange
                };
            } catch (error) {
                console.error("Error retrieving revenue statistics:", error);
                throw error;
            }
        }),
    getRevenueAmountStatistics: adminProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const now = new Date();
                const todayStart = startOfDay(now);
                const todayEnd = endOfDay(now);
                const lastDayStart = startOfDay(subDays(now, 1));
                const lastDayEnd = endOfDay(subDays(now, 1));
                const totalRevenue = await prisma.transaction.aggregate({
                    where: {
                        status: 'COMPLETED'
                    },
                    _sum: {
                        total: true
                    }
                });
                const todayRevenue = await prisma.transaction.aggregate({
                    where: {
                        status: 'COMPLETED',
                        createdAt: {
                            gte: todayStart,
                            lte: todayEnd
                        }
                    },
                    _sum: {
                        total: true
                    }
                });
                const lastDayRevenue = await prisma.transaction.aggregate({
                    where: {
                        status: 'COMPLETED',
                        createdAt: {
                            gte: lastDayStart,
                            lte: lastDayEnd
                        }
                    },
                    _sum: {
                        total: true
                    }
                });
                const todayTotal = todayRevenue._sum.total ? Number(todayRevenue._sum.total) : 0;
                const lastDayTotal = lastDayRevenue._sum.total ? Number(lastDayRevenue._sum.total) : 0;

                const percentageChange = lastDayTotal > 0
                    ? ((todayTotal - lastDayTotal) / lastDayTotal) * 100
                    : (todayTotal > 0 ? 100 : 0);
                return {
                    totalRevenue: Number(totalRevenue._sum.total) || 0,
                    todayPercentageChange: percentageChange
                };
            } catch (error) {
                console.error("Error retrieving revenue statistics:", error);
                throw error;
            }
        }),
    getMonthlyRevenueAmountStatistics: adminProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const now = new Date();
                const thisMonthStart = startOfMonth(now);
                const lastMonthStart = startOfMonth(subMonths(now, 1));
                const lastMonthEnd = endOfMonth(subMonths(now, 1));

                const totalRevenue = await prisma.transaction.aggregate({
                    where: {
                        status: 'COMPLETED'
                    },
                    _sum: {
                        total: true
                    }
                });

                const thisMonthRevenue = await prisma.transaction.aggregate({
                    where: {
                        status: 'COMPLETED',
                        createdAt: {
                            gte: thisMonthStart,
                            lt: now
                        }
                    },
                    _sum: {
                        total: true
                    }
                });
                const lastMonthRevenue = await prisma.transaction.aggregate({
                    where: {
                        status: 'COMPLETED',
                        createdAt: {
                            gte: lastMonthStart,
                            lte: lastMonthEnd
                        }
                    },
                    _sum: {
                        total: true
                    }
                });
                const lastMonthTotal = lastMonthRevenue._sum.total ? Number(lastMonthRevenue._sum.total) : 0;
                const thisMonthTotal = thisMonthRevenue._sum.total ? Number(thisMonthRevenue._sum.total) : 0;

                const percentageChange = lastMonthTotal > 0
                    ? ((thisMonthTotal - lastMonthTotal) / lastMonthTotal) * 100
                    : (thisMonthTotal > 0 ? 100 : 0);
                return {
                    totalRevenue: Number(totalRevenue._sum.total) || 0,
                    thisMonthPercentageChange: percentageChange
                };
            } catch (error) {
                console.error("Error retrieving monthly revenue statistics:", error);
                throw error;
            }
        }),
    getTodayRevenueAmount: adminProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const now = new Date();
                const todayStart = startOfToday();
                const todayEnd = endOfDay(now);
                const totalRevenue = await prisma.transaction.aggregate({
                    where: {
                        status: 'COMPLETED',
                        createdAt: {
                            gte: todayStart,
                            lt: todayEnd
                        }
                    },
                    _sum: {
                        total: true
                    }
                });
                return {
                    totalRevenue: Number(totalRevenue._sum.total) || 0
                };
            } catch (error) {
                console.error("Error retrieving today's revenue amount:", error);
                throw error;
            }
        }),

});

export type TransactionRouterOutput = inferRouterOutputs<typeof transactionRouter>;
