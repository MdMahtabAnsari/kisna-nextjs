import {
    router,
    adminProcedure
} from "@/server/api/trpc";
import { startOfToday, endOfDay, subDays, startOfDay } from 'date-fns'
import { razorpay } from "@/lib/payment/razorpay";
import { createPayment, rechargeFilter } from "@/lib/schema/recharge";
import { PaginationSchema } from "@/lib/schema/page";
import { inferRouterOutputs } from "@trpc/server";



export const rechargeRouter = router({
    getTotalRechargeAmount: adminProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const totalAmount = await prisma.payment.aggregate({
                where: {
                    status: 'COMPLETED'
                },
                _sum: {
                    amount: true
                },
            });
            return { totalAmount: Number(totalAmount._sum.amount) }
        } catch (error) {
            console.error("Error fetching total recharge amount:", error);
            throw error;
        }
    }),

    getTotalRechargeCount: adminProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const totalRecharge = await prisma.payment.count();
            return { totalRecharge };
        } catch (error) {
            console.error("Error fetching total recharge count:", error);
            throw error;
        }
    }),
    getTodayRechargeCount: adminProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const now = new Date();
            const todayStart = startOfToday();
            const todayEnd = endOfDay(now);
            const totalRecharges = await prisma.recharge.count({
                where: {
                    createdAt: {
                        gte: todayStart,
                        lt: todayEnd
                    }
                }
            });
            return { totalRecharges };
        } catch (error) {
            console.error("Error fetching today's recharge count:", error);
            throw error;
        }
    }),
    createPayment: adminProcedure.input(createPayment).mutation(async ({ ctx, input }) => {
        const prisma = ctx.prisma;
        const { cardNo, amount } = input;

        try {
            const card = await prisma.card.findUnique({
                where: { cardNumber: cardNo },
                select: {
                    id: true,
                    cardNumber: true,
                    cardHolder: true,
                    type: true,
                    status: true,
                    expiryDate: true,
                    shopId: true,
                    user: {
                        select: {
                            id: true,
                            email: true,
                            phone: true
                        }
                    }

                }
            });
            if (!card) {
                throw new Error("Card not found");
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
                        afterChange: expiredCard
                    }
                });
                throw new Error("Card has expired");
            }
            const createOrder = await razorpay.orders.create({
                amount: amount * 100, // Convert to paise
                currency: "INR",
                receipt: `receipt_${card.cardNumber}_${Date.now()}`,
                notes: {
                    cardNo: card.cardNumber,
                    name: card.cardHolder,
                    email: card.user.email,
                    phone: card.user.phone,
                    product: "Recharge"
                }
            });
            if (!createOrder) {
                throw new Error("Failed to create payment order");
            }
            const exchangeRate = await prisma.rechargeExchangeRate.findUnique({
                where: { cardType: card.type }
            });
            if (!exchangeRate) {
                throw new Error("Exchange rate not found for card type");
            }
            const totalPoints = Number(amount) * (Number(exchangeRate.points) / Number(exchangeRate.amount));
            const rechargeRecord = await prisma.recharge.create({
                data: {
                    cardId: card.id,
                    points: totalPoints,
                    rechargeById: ctx.session?.user.id as string,
                    shopId: card.shopId
                }
            });
            if (!rechargeRecord) {
                throw new Error("Failed to create recharge record");
            }
            const paymentRecord = await prisma.payment.create({
                data: {
                    orderId: createOrder.id,
                    rechargeId: rechargeRecord.id,
                    amount: amount,
                    cardId: card.id,
                }
            });
            if (!paymentRecord) {
                throw new Error("Failed to create payment record");
            }
            await prisma.log.createMany({
                data: [
                    {
                        entityId: rechargeRecord.id,
                        entityType: "RECHARGE",
                        logType: "RECHARGE",
                        description: `Recharge ${rechargeRecord.id} created by ${ctx.session?.user.userId}`,
                        performedById: ctx.session?.user.id,
                        afterChange: card
                    }, {
                        entityId: paymentRecord.id,
                        entityType: "PAYMENT",
                        logType: "CREATE",
                        description: `Payment ${paymentRecord.id} created by ${ctx.session?.user.userId}`,
                        performedById: ctx.session?.user.id,
                        afterChange: paymentRecord
                    }
                ]
            })

            return createOrder;
        } catch (error) {
            console.error("Error creating recharge:", error);
            throw error;
        }
    }),
    filterRecharges: adminProcedure.input(rechargeFilter).query(async ({ ctx, input }) => {
        const prisma = ctx.prisma;
        const { identifier, page, limit, status, days } = input;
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
            const rechargeCount = await prisma.recharge.count({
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
                                payment: {
                                    paymentId: { contains: identifier, mode: 'insensitive' }
                                }
                            }
                        ]
                    }),
                    ...(status && { payment: { status: status } })
                }
            });
            if (rechargeCount === 0) {
                throw new Error("No recharges found");
            }
            const recharges = await prisma.recharge.findMany({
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
                                payment: {
                                    paymentId: { contains: identifier, mode: 'insensitive' }
                                }
                            }
                        ]
                    }),
                    ...(status && { payment: { status: status } })
                },
                orderBy: {
                    createdAt: 'desc'
                },
                skip: (pageInt - 1) * limitInt,
                take: limitInt,
                select: {
                    id: true,
                    points: true,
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
                    payment: {
                        select: {
                            id: true,
                            paymentId: true,
                            status: true,
                            amount: true
                        }
                    },
                    createdAt: true,
                    rechargeBy: {
                        select: {
                            id: true,
                            name: true
                        }
                    },
                }
            });

            const totalPages = Math.ceil(rechargeCount / limitInt);

            const pagination: PaginationSchema = {
                currentPage: pageInt,
                limit: limitInt,
                totalItems: rechargeCount,
                totalPages: totalPages
            };

            return {
                recharges,
                pagination
            };
        } catch (error) {
            console.error("Error filtering recharges:", error);
            throw error;

        }
    }),
    totalCompletedRechargesPoints: adminProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const totalPoints = await prisma.recharge.aggregate({
                where: {
                    payment: {
                        status: 'COMPLETED'
                    }
                },
                _sum: {
                    points: true
                },
            });
            return { totalPoints: Number(totalPoints._sum.points) }
        } catch (error) {
            console.error("Error fetching total completed recharge points:", error);
            throw error;
        }
    }),
    getSuccessRate: adminProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const totalPayments = await prisma.payment.count();
            const successfulPayments = await prisma.payment.count({
                where: {
                    status: 'COMPLETED'
                }
            });
            const successRate = totalPayments > 0 ? (successfulPayments / totalPayments) * 100 : 0;
            return { successRate };
        } catch (error) {
            console.error("Error fetching success rate:", error);
            throw error;
        }
    }),
});

export type RechargeRouterOutputs = inferRouterOutputs<typeof rechargeRouter>;