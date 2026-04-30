import {
    router,
    adminProcedure
} from "@/server/api/trpc";

import { createCardDiscount } from "@/lib/schema/cardDiscount";
import { prisma } from "@/lib/db/prisma";

export const cardDiscountRouter = router({
    create: adminProcedure
        .input(createCardDiscount)
        .mutation(async ({ input, ctx }) => {
            const { cardType, type, amount, isActive } = input;
            try {
                const userId = ctx.session!.user.id;
                return await prisma.$transaction(async (prisma) => {
                    if (isActive) {
                        // Deactivate existing active discount for the same card type and commission type
                        await prisma.cardDiscount.updateMany({
                            where: {
                                cardType,
                                isActive: true,
                            },
                            data: {
                                isActive: false,
                            },
                        });
                    }
                    const cardDiscount = await prisma.cardDiscount.create({
                        data: {
                            cardType,
                            type,
                            amount: Number(amount),
                            isActive,
                            createdById: userId,
                        },
                    });
                    return cardDiscount;
                });
            } catch (error) {
                console.error("Error creating card discount:", error);
                throw error;
            }
        })
});
