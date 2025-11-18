import {
    router,
    shopOwnerProcedure
} from "@/server/api/trpc";
import { inferRouterOutputs } from "@trpc/server";
import { cardStatusFilter, cardFilter, cardNo } from "@/lib/schema/card";
import { createCardSchemaShopOwner } from "@/lib/schema/shop-owner/card";
import { customAlphabet } from 'nanoid';
import { CardCreatedEmail } from '../../../../../emails/card-create';
import { render } from "@react-email/components";
import { sendEmail } from "@/lib/mail";
import * as React from "react";
import { PaginationSchema } from "@/lib/schema/page";

export const cardRouter = router({
    getFilteredCardsCount: shopOwnerProcedure
        .input(cardStatusFilter)
        .query(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            const { status } = input;
            try {
                const totalCards = await prisma.card.count({
                    where: {
                        ...(status && { status }),
                        shop: {
                            ownerId: ctx.session?.user.id as string
                        }
                    }
                });
                return { totalCards };
            } catch (error) {
                console.error("Error fetching filtered card count:", error);
                throw error;
            }
        }),
    createCard: shopOwnerProcedure
        .input(createCardSchemaShopOwner)
        .mutation(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            const { userId, points, type, cardNo } = input;
            try {
                const isShopExists = await prisma.shop.findUnique({
                    where: { ownerId: ctx.session?.user.id as string }
                });
                if (!isShopExists) {
                    throw new Error("Shop not found");
                }
                if (isShopExists.status !== 'RUNNING') {
                    throw new Error("Shop is not active");
                }
                const isCardNoExists = await prisma.card.findUnique({
                    where: { cardNumber: cardNo }
                });
                if (isCardNoExists) {
                    throw new Error("Card number already exists");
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
                    throw new Error("User is not a customer");
                }
                const cvv = customAlphabet("1234567890", 3)();
                const newCard = await prisma.card.create({
                    data: {
                        shopId: isShopExists.id,
                        userId,
                        points: points ? Number(points) : 0,
                        type,
                        cardNumber: cardNo,
                        cardHolder: user.name,
                        expiryDate: new Date(Date.now() + 3 * 365 * 24 * 60 * 60 * 1000), // Expires in 3 years
                        cvv,
                        createdById: ctx.session?.user.id as string,
                    }
                });
                await prisma.log.create({
                    data: {
                        entityId: newCard.id,
                        entityType: "CARD",
                        logType: "CREATE",
                        description: `Card ${newCard.cardNumber} created by ${ctx.session?.user.userId}`,
                        performedById: ctx.session?.user.id,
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
                return { card: newCard };
            }
            catch (error) {
                console.error("Error creating card:", error);
                throw error;
            }
        }),
    getDummyCards: shopOwnerProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const cards = await prisma.card.findMany({
                    where: {
                        shop: {
                            ownerId: ctx.session?.user.id as string
                        },
                        status: 'ACTIVE'
                    },
                    take: 5,
                    select: {
                        cardNumber: true,
                    }
                })
                return { cards };
            } catch (error) {
                console.error("Error retrieving dummy cards:", error);
                throw error;
            }
        }),
    filteredCards: shopOwnerProcedure
        .input(cardFilter)
        .query(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            const { identifier, status, page, limit } = input;
            try {
                const pageInt = parseInt(page) || 1;
                const limitInt = parseInt(limit) || 10;
                const totalCards = await prisma.card.count({
                    where: {
                        ...(identifier && {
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
                        }),
                        ...(status && { status: status }),
                        shop: {
                            ownerId: ctx.session?.user.id as string
                        }
                    },
                })
                if (totalCards === 0) {
                    throw new Error("No cards found");
                }
                const cards = await prisma.card.findMany({
                    where: {
                        ...(identifier && {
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
                console.error("Error retrieving filtered cards:", error);
                throw error;
            }
        }),
    getCardInformation: shopOwnerProcedure
        .input(cardNo)
        .query(async ({ ctx, input }) => {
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
                        expiryDate: true,
                        shop: {
                            select: {
                                ownerId: true
                            }
                        },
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
                if (card.shop.ownerId !== ctx.session?.user.id) {
                    throw new Error("Forbidden");
                }
                return { card };
            }catch (error) {
                console.error("Error retrieving card information:", error);
                throw error;
            }
        }),
});

export type CardRouterOutputs = inferRouterOutputs<typeof cardRouter>;