import {
    router,
    shopOwnerProcedure
} from "@/server/api/trpc";
import { startOfToday, endOfDay, subDays, startOfDay } from 'date-fns';
import { razorpay } from "@/lib/payment/razorpay";
import { createPayment, rechargeFilter } from "@/lib/schema/recharge";
import { PaginationSchema } from "@/lib/schema/page";

export const rechargeRouter = router({
    getAverageRechargeAmount: shopOwnerProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const totalAmount = await prisma.payment.aggregate({
                where: {
                    status: 'COMPLETED',
                    recharge: {
                        rechargeById: ctx.session?.user.id as string,
                    }
                },
                _avg: {
                    amount: true
                }
            });
            return {
                totalAmount: Number(totalAmount._avg.amount) || 0,
            };
        } catch (error) {
            console.error("Error fetching average recharge amount:", error);
            throw error;
        }
    }),
    getTodayRechargeAmount: shopOwnerProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const now = new Date();
            const todayStart = startOfToday();
            const todayEnd = endOfDay(now);
            const totalAmount = await prisma.payment.aggregate({
                where: {
                    status: 'COMPLETED',
                    createdAt: {
                        gte: todayStart,
                        lt: todayEnd
                    },
                    recharge: {
                        rechargeById: ctx.session?.user.id as string
                    }
                },
                _sum: {
                    amount: true
                },
            });
            return {
                totalAmount: Number(totalAmount._sum.amount) || 0,
            };
        } catch (error) {
            console.error("Error fetching today's recharge amount:", error);
            throw error;
        }
    }),
    getTotalRechargeAmount: shopOwnerProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const totalAmount = await prisma.payment.aggregate({
                where: {
                    status: 'COMPLETED',
                    recharge: {
                        rechargeById: ctx.session?.user.id as string
                    }
                },
                _sum: {
                    amount: true
                }
            });
            return {
                totalAmount: Number(totalAmount._sum.amount) || 0,
            };
        } catch (error) {
            console.error("Error fetching total recharge amount:", error);
            throw error;
        }
    }),
    getTotalRechargeCount: shopOwnerProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const totalCount = await prisma.payment.count({
                where: {
                    recharge: {
                        rechargeById: ctx.session?.user.id as string
                    }
                }
            });
            return {
                count: totalCount,
            };
        } catch (error) {
            console.error("Error fetching total recharge count:", error);
            throw error;
        }
    }),
    createPayment: shopOwnerProcedure.input(createPayment).mutation(async ({ ctx, input }) => {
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
                    shop: {
                        select: {
                            id: true,
                            ownerId: true
                        }
                    },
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
                        afterChange: expiredCard
                    }
                });
                throw new Error("Card is expired");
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
                throw new Error("Failed to create order");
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
                    shopId: card.shop.id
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
                        performedById: ctx.session?.user.id as string,
                        afterChange: card
                    }, {
                        entityId: paymentRecord.id,
                        entityType: "PAYMENT",
                        logType: "CREATE",
                        description: `Payment ${paymentRecord.id} created by ${ctx.session?.user.userId}`,
                        performedById: ctx.session?.user.id as string,
                        afterChange: paymentRecord
                    }
                ]
            })
            return  createOrder;

        } catch (error) {
            console.error("Error creating payment:", error);
            throw error;
        }
    }),
    filteredRecharges: shopOwnerProcedure.input(rechargeFilter).query(async ({ ctx, input }) => {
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
                    ...(status && { payment: { status: status } }),
                    rechargeById: ctx.session?.user.id as string,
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
                    ...(status && { payment: { status: status } }),
                    rechargeById: ctx.session?.user.id as string,
                },
                skip: (pageInt - 1) * limitInt,
                take: limitInt,
                orderBy: {
                    createdAt: 'desc'
                },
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
            }

            return {
                recharges,
                pagination
            }


        } catch (error) {
            console.error("Error fetching filtered recharges:", error);
            throw error;
        }
    }),
    getTotalPoints: shopOwnerProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const totalPoints = await prisma.recharge.aggregate({
                where: {
                    payment: {
                        status: 'COMPLETED',
                        rechargeId: ctx.session?.user.id as string,
                    }
                },
                _sum: {
                    points: true
                },
            });
            return {
                totalPoints: Number(totalPoints._sum.points) || 0,
            };
        } catch (error) {
            console.error("Error fetching total points:", error);
            throw error;
        }
    }),

});