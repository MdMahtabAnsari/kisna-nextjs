import {
    router,
    userProcedure
} from "@/server/api/trpc";
import { startOfWeek, endOfWeek, startOfDay, endOfDay, subDays, startOfMonth, subMonths, endOfMonth } from 'date-fns'
import { transectionFilter } from "@/lib/schema/transection";
import { PaginationSchema } from "@/lib/schema/page";
import { inferRouterOutputs } from "@trpc/server";

export const transactionRouter = router({
    averageTransactionAmount: userProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const totalPayment = await prisma.transaction.aggregate({
                where: {
                    status: 'COMPLETED',
                    userId: ctx.session?.user.id as string
                },
                _avg: {
                    total: true
                }
            });
            return {
                totalAmount: Number(totalPayment._avg.total) || 0,
            };
        }
        catch (error) {
            console.error("Error retrieving average transaction amount:", error);
            throw error;
        }
    }),
    getTotalTransactionCount: userProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const totalTransactions = await prisma.transaction.count({
                where: {
                    userId: ctx.session?.user.id as string
                }
            });
            const thisWeekTransaction = await prisma.transaction.count({
                where: {
                    userId: ctx.session?.user.id as string,
                    createdAt: {
                        gte: startOfWeek(new Date()),
                        lte: endOfWeek(new Date())
                    }
                }
            });
            return {
                count: totalTransactions,
                thisWeekCount: thisWeekTransaction
            };
        }
        catch (error) {
            console.error("Error retrieving total transaction count:", error);
            throw error;
        }
    }),
    filteredTransactions: userProcedure.input(transectionFilter).query(async ({ ctx, input }) => {
        const prisma = ctx.prisma;
        const { identifier, page, limit, status, days } = input;
        try {
            const pageInt = Number(page) || 1;
            const limitInt = Number(limit) || 10;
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
                    userId: ctx.session?.user.id as string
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
                    userId: ctx.session?.user.id as string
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
            return {
                transactions,
                pagination
            };
        } catch (error) {
            console.error("Error retrieving filtered transactions:", error);
            throw error;

        }
    }),
    spentStatistics: userProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const now = new Date();
            const thisMonthStart = startOfMonth(now);
            const lastMonthStart = startOfMonth(subMonths(now, 1));
            const lastMonthEnd = endOfMonth(subMonths(now, 1));

            const totalRevenue = await prisma.transaction.aggregate({
                where: {
                    status: 'COMPLETED',
                    userId: ctx.session?.user.id as string
                },
                _sum: {
                    total: true
                }
            });

            const thisMonthRevenue = await prisma.transaction.aggregate({
                where: {
                    status: 'COMPLETED',
                    userId: ctx.session?.user.id as string,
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
                    userId: ctx.session?.user.id as string,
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
                totalSpent: totalRevenue._sum.total ? Number(totalRevenue._sum.total) : 0,
                percentageChange
            };
        } catch (error) {
            console.error("Error retrieving spent statistics:", error);
            throw error;

        }
    })

});

export type TransactionRouterOutputs = inferRouterOutputs<typeof transactionRouter>;