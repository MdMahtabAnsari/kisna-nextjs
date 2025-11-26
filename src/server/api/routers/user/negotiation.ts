import {
    router,
    userProcedure
} from "@/server/api/trpc";
import { id } from "@/lib/schema/common";
import { PaginationSchema } from "@/lib/schema/page";
import { productWithPageLimitParams } from "@/lib/schema/product";
import { inferRouterOutputs } from "@trpc/server";
import {prisma} from "@/lib/db/prisma";
import { TRPCError } from "@trpc/server";

export const negotiationRouter = router({
    acceptNegotiation: userProcedure
        .input(id)
        .mutation(async ({ input, ctx }) => {
            try {
                const negotiation = await prisma.negotiationPrice.findUnique({
                    where: {
                        id: input,
                        product: {
                            userId: ctx.session!.user.id as string,
                            isDeleted: false,
                        }
                    },
                });
                if (!negotiation) {
                    throw new TRPCError({
                        code: 'NOT_FOUND',
                        message: "Negotiation not found",
                    });
                }
                if (negotiation.status !== "PENDING") {
                    throw new TRPCError({
                        code: 'BAD_REQUEST',
                        message: "Only pending negotiations can be accepted",
                    });
                }
                const updatedNegotiation = await prisma.negotiationPrice.update({
                    where: {
                        id: negotiation.id,
                    },
                    data: {
                        status: 'ACCEPTED',
                    },
                    include: { user: { omit: { password: true } } }
                });

                return updatedNegotiation;
            }
            catch (error) {
                console.error("Error accepting negotiation:", error);
                throw error;
            }
        }),
    rejectNegotiation: userProcedure
        .input(id)
        .mutation(async ({ input, ctx }) => {
            try {
                const negotiation = await prisma.negotiationPrice.findUnique({
                    where: {
                        id: input,
                        product: {
                            userId: ctx.session!.user.id as string,
                            isDeleted: false,
                        }
                    },
                });
                if (!negotiation) {
                    throw new TRPCError({
                        code: 'NOT_FOUND',
                        message: "Negotiation not found",
                    });
                }
                if (negotiation.status !== "PENDING") {
                    throw new TRPCError({
                        code: 'BAD_REQUEST',
                        message: "Only pending negotiations can be rejected",
                    });
                }
                const updatedNegotiation = await prisma.negotiationPrice.update({
                    where: {
                        id: negotiation.id,
                    },
                    data: {
                        status: 'REJECTED',
                    },
                    include: { user: { omit: { password: true } } }
                });
                return updatedNegotiation;
            }
            catch (error) {
                console.error("Error rejecting negotiation:", error);
                throw error;
            }
        }),
    getNegotiationsByProductId: userProcedure.input(productWithPageLimitParams).query(async ({ input, ctx }) => {
        const { productId, page, limit } = input;
        try {
            const negotiationCount = await prisma.negotiationPrice.count({
                where: {
                    product: {
                        id: productId,
                        userId: ctx.session!.user.id as string,
                        isDeleted: false,
                    }
                }
            });
            if (negotiationCount === 0) {
                throw new TRPCError({
                    code: 'NOT_FOUND',
                    message: "No negotiations found",
                });
            }
            const pageInt = parseInt(page);
            const limitInt = parseInt(limit);
            const offset = (pageInt - 1) * limitInt;
            const negotiations = await prisma.negotiationPrice.findMany({
                where: {
                    product: {
                        id: productId,
                        userId: ctx.session!.user.id as string,
                        isDeleted: false,
                    }
                },
                include: {
                    user: { omit: { password: true } },
                },
                skip: offset,
                take: limitInt,
                orderBy: {
                    createdAt: 'desc',
                }
            });
            const totalPages = Math.ceil(negotiationCount / limitInt);
            const pagination: PaginationSchema = {
                totalItems: negotiationCount,
                totalPages: totalPages,
                currentPage: pageInt,
                limit: limitInt,
            }
            // decimal to number conversion handled by prisma
            const formatNegotiations = negotiations.map((negotiation) => ({
                ...negotiation,
                proposedPrice: Number(negotiation.proposedPrice),
            }));
            return { negotiations:formatNegotiations, pagination };
        }
        catch (error) {
            console.error("Error fetching negotiations:", error);
            throw error;
        }
    })
});

export type NegotiationRouterOutputs = inferRouterOutputs<typeof negotiationRouter>;