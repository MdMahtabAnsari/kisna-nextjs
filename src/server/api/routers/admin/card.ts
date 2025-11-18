import {
    router,
    adminProcedure
} from "@/server/api/trpc";
import { inferRouterOutputs } from "@trpc/server";
import { id } from "@/lib/schema/common";
import { ApproveCardEmail } from '../../../../../emails/approve-card';
import { CardCreatedEmail } from '../../../../../emails/card-create';
import { render } from "@react-email/components";
import { sendEmail } from "@/lib/mail";
import * as React from "react";
import { createCardSchema, cardStatusFilter, cardFilter, cardNoObj, cardPendingSchema } from "@/lib/schema/card";
import { customAlphabet } from 'nanoid';
import { startOfMonth, subMonths, endOfMonth } from 'date-fns'
import { PaginationSchema } from "@/lib/schema/page";
import { RejectCardEmail } from '../../../../../emails/reject-card';

export const cardRouter = router({
    approveCard: adminProcedure
        .input(id)
        .mutation(async ({ ctx, input }) => {
            const prisma = ctx.prisma;

            try {
                const isCardExists = await prisma.card.findUnique({ where: { id: input } });

                if (!isCardExists) {
                    throw new Error("Card not found");
                }
                if (isCardExists.status !== 'PENDING') {
                    throw new Error("Card is not pending");
                }
                if (isCardExists.expiryDate < new Date()) {
                    const expiredCard = await prisma.card.update({
                        where: { id: input },
                        data: { status: 'EXPIRED' }
                    });
                    await prisma.log.create({
                        data: {
                            logType: 'AUTO_EXPIRE',
                            entityType: 'CARD',
                            entityId: input,
                            beforeChange: isCardExists,
                            afterChange: expiredCard
                        }
                    });
                    throw new Error("Card is expired");
                }
                const card = await prisma.card.update({
                    where: { id: input },
                    data: { status: 'ACTIVE' }
                });
                await prisma.log.create({
                    data: {
                        logType: 'APPROVE',
                        entityType: 'CARD',
                        entityId: input,
                        beforeChange: isCardExists,
                        afterChange: card,
                        performedById: ctx.session?.user?.id,
                        description: `Card Number: ${card.cardNumber} has been approved by ${ctx.session?.user?.userId}`
                    }
                });
                const cardWithDetails = await prisma.card.findUnique({
                    where: { id: input },
                    select: {
                        cardNumber: true,
                        user: {
                            select: {
                                name: true,
                                email: true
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
                if (cardWithDetails) {
                    const body = await render(React.createElement(ApproveCardEmail, { name: cardWithDetails.user.name, cardNo: cardWithDetails.cardNumber, shopName: cardWithDetails.shop.name, shopAddress: cardWithDetails.shop.address }));
                    await sendEmail({
                        to: cardWithDetails.user.email,
                        subject: "Your Kisna-Card has been Approved",
                        html: body
                    });

                }

                return card;
            } catch (error) {
                console.error("Error approving card:", error);
                throw new Error("Failed to approve card");
            }
        }),
    createCard: adminProcedure
        .input(createCardSchema)
        .mutation(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            const { shopId, userId, points, type, cardNo } = input;
            try {
                const isCardNoExists = await prisma.card.findUnique({
                    where: { cardNumber: cardNo }
                });
                if (isCardNoExists) {
                    throw new Error("Card Number already exists");
                }
                const isShopExists = await prisma.shop.findUnique({
                    where: { id: shopId }
                });
                if (!isShopExists) {
                    throw new Error("Shop not found");
                }
                if (isShopExists.status !== 'RUNNING') {
                    throw new Error("Shop is not active");
                }
                const haveActiveCard = await prisma.card.findFirst({
                    where: {
                        userId,
                        status: "ACTIVE"
                    }
                });
                if (haveActiveCard) {
                    if (haveActiveCard.expiryDate < new Date()) {
                        const expiredCard = await prisma.card.update({
                            where: { id: haveActiveCard.id },
                            data: { status: 'EXPIRED' }
                        });
                        await prisma.log.create({
                            data: {
                                logType: 'AUTO_EXPIRE',
                                entityType: 'CARD',
                                entityId: haveActiveCard.id,
                                beforeChange: haveActiveCard,
                                afterChange: expiredCard
                            }
                        });
                    }
                    else {
                        throw new Error("User already has an active card");
                    }
                }
                const user = await prisma.user.findUnique({
                    where: { id: userId },
                    select: {
                        name: true,
                        role: true
                    }
                });
                if (!user) {
                    throw new Error("User not found");
                }
                if (user.role !== 'USER') {
                    throw new Error("Cards can only be issued to users with role USER");
                }
                const cvv = customAlphabet("1234567890", 3)();
                const newCard = await prisma.card.create({
                    data: {
                        shopId,
                        userId,
                        points: points ? Number(points) : 0,
                        type,
                        cardNumber: cardNo,
                        cardHolder: user.name,
                        expiryDate: new Date(Date.now() + 3 * 365 * 24 * 60 * 60 * 1000), // Expires in 3 years
                        cvv,
                        createdById: ctx.session?.user?.id as string,
                    }
                });
                if (!newCard) {
                    throw new Error("Failed to create card");
                }
                await prisma.log.create({
                    data: {
                        entityId: newCard.id,
                        entityType: "CARD",
                        logType: "CREATE",
                        description: `Card ${newCard.cardNumber} created by ${ctx.session?.user?.userId}`,
                        performedById: ctx.session?.user?.id,
                        afterChange: newCard
                    }
                });
                const cardWithDetails = await prisma.card.findUnique({
                    where: { id: newCard.id },
                    select: {
                        cardNumber: true,
                        user: {
                            select: {
                                name: true,
                                email: true
                            }
                        }
                    }
                });
                if (cardWithDetails) {
                    const emailHtml = await render(React.createElement(CardCreatedEmail, { name: cardWithDetails.user.name, cardNo: cardWithDetails.cardNumber }));
                    await sendEmail({
                        to: cardWithDetails.user.email,
                        subject: "Your Kisna-Card has been created",
                        html: emailHtml
                    });
                }
                return newCard;
            } catch (error) {
                console.error("Error creating card:", error);
                throw error;
            }
        }),
    getActiveCardStatistics: adminProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const now = new Date();
                const thisMonthStart = startOfMonth(now);
                const lastMonthStart = startOfMonth(subMonths(now, 1));
                const lastMonthEnd = endOfMonth(subMonths(now, 1));

                const totalCards = await prisma.card.count({
                    where: {
                        status: 'ACTIVE'
                    }
                });
                const thisMonthCards = await prisma.card.count({
                    where: {
                        status: 'ACTIVE',
                        createdAt: {
                            gte: thisMonthStart,
                            lt: now
                        }
                    }
                });
                const lastMonthCards = await prisma.card.count({
                    where: {
                        status: 'ACTIVE',
                        createdAt: {
                            gte: lastMonthStart,
                            lte: lastMonthEnd
                        }
                    }
                });
                const percentageChange = lastMonthCards > 0
                    ? ((thisMonthCards - lastMonthCards) / lastMonthCards) * 100
                    : (thisMonthCards > 0 ? 100 : 0);
                return {
                    totalCards,
                    percentageChange
                };
            } catch (error) {
                console.error("Error retrieving user statistics:", error);
                throw error;
            }
        }),
    filterCardCountByStatus: adminProcedure
        .input(cardStatusFilter)
        .query(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            const { status } = input;
            try {

                const totalCards = await prisma.card.count({
                    where: {
                        status: status
                    }
                });
                return { totalCards };
            } catch (error) {
                console.error("Error filtering cards:", error);
                throw error;
            }
        }),
    getDummyCards: adminProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const cards = await prisma.card.findMany({
                    where: {
                        status: 'ACTIVE'
                    },
                    take: 5,
                    select: {
                        cardNumber: true,
                    }
                });
                if (!cards || cards.length === 0) {
                    throw new Error("No cards found");
                }
                return cards;
            } catch (error) {
                console.error("Error fetching dummy cards:", error);
                throw error;
            }
        }),
    filterCards: adminProcedure
        .input(cardFilter)
        .query(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            const { identifier, status, page, limit } = input;
            const pageInt = page ? parseInt(page) : 1;
            const limitInt = limit ? parseInt(limit) : 10;
            try {
                const totalCards = await prisma.card.count({
                    where: {
                        OR: [
                            {
                                cardNumber: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            },
                            {
                                cardHolder: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            },
                            {
                                user: {
                                    email: {
                                        contains: identifier,
                                        mode: 'insensitive'
                                    }
                                }
                            },
                            {
                                user: {
                                    name: {
                                        contains: identifier,
                                        mode: 'insensitive'
                                    }
                                }
                            }
                        ],
                        status: status
                    },
                });
                if (totalCards === 0) {
                    throw new Error("No cards found");
                }
                const cards = await prisma.card.findMany({
                    where: {
                        OR: [
                            {
                                cardNumber: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            },
                            {
                                cardHolder: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            },
                            {
                                user: {
                                    email: {
                                        contains: identifier,
                                        mode: 'insensitive'
                                    }
                                }
                            },
                            {
                                user: {
                                    name: {
                                        contains: identifier,
                                        mode: 'insensitive'
                                    }
                                }
                            }
                        ],
                        status: status
                    },
                    skip: (pageInt - 1) * limitInt,
                    take: limitInt,
                    orderBy: {
                        createdAt: 'desc'
                    },
                    select: {
                        id: true,
                        cardNumber: true,
                        createdAt: true,
                        status: true,
                        points: true,
                        type: true,
                        user: {
                            select: {
                                name: true
                            }
                        }
                    }
                })
                const totalPages = Math.ceil(totalCards / limitInt);

                const pagination: PaginationSchema = {
                    currentPage: pageInt,
                    limit: limitInt,
                    totalPages: totalPages,
                    totalItems: totalCards
                };
                return { cards, pagination };
            } catch (error) {
                console.error("Error filtering cards:", error);
                throw error;
            }
        }),
    getCardInformations: adminProcedure
        .input(cardNoObj)
        .query(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            const { cardNo } = input;
            try {
                const card = await prisma.card.findUnique({
                    where: {
                        cardNumber: cardNo
                    },
                    select: {
                        id: true,
                        cardNumber: true,
                        cardHolder: true,
                        status: true,
                        expiryDate: true,
                        user: {
                            select: {
                                id: true,
                                userId: true
                            }
                        },
                        points: true,
                        type: true,
                    }
                });
                if (!card) {
                    throw new Error("Card not found");
                }
                return card;
            } catch (error) {
                console.error("Error retrieving card information:", error);
                throw error;
            }
        }),
    rejectCard: adminProcedure
        .input(id)
        .mutation(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            try {
                const isCardExists = await prisma.card.findUnique({ where: { id: input } });
                if (!isCardExists) {
                    throw new Error("Card not found");
                }
                if (isCardExists.status !== 'PENDING') {
                    throw new Error("Card is not pending");
                }
                if (isCardExists.expiryDate < new Date()) {
                    const expiredCard = await prisma.card.update({
                        where: { id: input },
                        data: { status: 'EXPIRED' }
                    });
                    await prisma.log.create({
                        data: {
                            logType: 'AUTO_EXPIRE',
                            entityType: 'CARD',
                            entityId: input,
                            beforeChange: isCardExists,
                            afterChange: expiredCard
                        }
                    });
                    throw new Error("Card is expired");
                }
                const card = await prisma.card.update({
                    where: { id: input },
                    data: { status: 'REJECTED' }
                });
                await prisma.log.create({
                    data: {
                        logType: 'REJECT',
                        entityType: 'CARD',
                        entityId: input,
                        beforeChange: isCardExists,
                        afterChange: card,
                        performedById: ctx.session?.user?.id,
                        description: `Card Number: ${card.cardNumber} has been rejected by ${ctx.session?.user?.userId}`
                    }
                });
                const cardWithDetails = await prisma.card.findUnique({
                    where: { id: input },
                    select: {
                        cardNumber: true,
                        user: {
                            select: {
                                name: true,
                                email: true
                            }
                        }
                    }
                });
                if (cardWithDetails) {
                    const body = await render(React.createElement(RejectCardEmail, { name: cardWithDetails.user.name, cardNo: cardWithDetails.cardNumber }));
                    await sendEmail({
                        to: cardWithDetails.user.email,
                        subject: "Your Kisna-Card has been Rejected",
                        html: body
                    });
                }
                return card;
            } catch (error) {
                console.error("Error rejecting card:", error);
                throw error;
            }
        }),
    getActiveUsersWithoutCard: adminProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const users = await prisma.user.findMany({
                    where: {
                        status: 'APPROVED',
                        NOT: {
                            card: {
                                some: {
                                    status: 'ACTIVE'
                                }
                            }
                        },
                        role: 'USER'
                    },
                    select: {
                        id: true,
                        name: true
                    }
                })
                if (users.length == 0) {
                    throw new Error("No users found");
                }
                return users;
            } catch (error) {
                console.error("Error retrieving users:", error);
                throw error;
            }
        }),
    pendingCards: adminProcedure
        .input(cardPendingSchema)
        .query(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            const { identifier, page, limit } = input;
            const pageInt = page ? parseInt(page) : 1;
            const limitInt = limit ? parseInt(limit) : 10;
            try {
                const totalCards = await prisma.card.count({
                    where: {
                        OR: [
                            {
                                cardNumber: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            },
                            {
                                cardHolder: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            },
                            {
                                user: {
                                    userId: {
                                        contains: identifier,
                                        mode: 'insensitive'
                                    }
                                }
                            },
                            {
                                user: {
                                    name: {
                                        contains: identifier,
                                        mode: 'insensitive'
                                    }
                                }
                            }
                        ],
                        status: 'PENDING'
                    },
                })
                if (totalCards === 0) {
                    throw new Error("No cards found");
                }
                const cards = await prisma.card.findMany({
                    where: {
                        OR: [
                            {
                                cardNumber: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            },
                            {
                                cardHolder: {
                                    contains: identifier,
                                    mode: 'insensitive'
                                }
                            },
                            {
                                user: {
                                    userId: {
                                        contains: identifier,
                                        mode: 'insensitive'
                                    }
                                }
                            },
                            {
                                user: {
                                    name: {
                                        contains: identifier,
                                        mode: 'insensitive'
                                    }
                                }
                            }
                        ],
                        status: "PENDING"
                    },
                    skip: (pageInt - 1) * limitInt,
                    take: limitInt,
                    orderBy: {
                        createdAt: 'desc'
                    },
                    select: {
                        id: true,
                        cardNumber: true,
                        createdAt: true,
                        user: {
                            select: {
                                name: true,
                                phone: true,
                                aadhaarNumber: true,
                                userId: true,
                                email: true,
                                documents: {
                                    select: {
                                        id: true,
                                        type: true,
                                        url: true
                                    }
                                }
                            }
                        }
                    }
                })
                const totalPages = Math.ceil(totalCards / limitInt);

                const pagination: PaginationSchema = {
                    currentPage: pageInt,
                    limit: limitInt,
                    totalPages: totalPages,
                    totalItems: totalCards
                };
                return { cards, pagination };
            } catch (error) {
                console.error("Error filtering pending cards:", error);
                throw error;
            }
        }),

});

export type CardRouterOutputs = inferRouterOutputs<typeof cardRouter>;