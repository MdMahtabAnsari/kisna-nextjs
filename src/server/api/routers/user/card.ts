import {
    router,
    userProcedure
} from "@/server/api/trpc";
import { inferRouterOutputs } from "@trpc/server";
import {prisma} from "@/lib/db/prisma";

export const cardRouter = router({
    getCardInformation: userProcedure.query(async ({ ctx }) => {
        try {
            const card = await prisma.card.findFirst({
                where: {
                    userId: ctx.session?.user.id as string,
                    status: 'ACTIVE'
                },
                select: {
                    id: true,
                    cardNumber: true,
                    cardHolder: true,
                    status: true,
                    expiryDate: true,
                    userId: true,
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
            return { card };
        } catch (error) {
            console.error("Error retrieving card information:", error);
            throw error;

        }
    })
});

export type CardRouterOutputs = inferRouterOutputs<typeof cardRouter>;