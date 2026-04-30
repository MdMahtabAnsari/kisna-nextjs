import {
    router,
    adminProcedure
} from "@/server/api/trpc";

import { createCategoryCommission } from "@/lib/schema/categoryCommission";
import { prisma } from "@/lib/db/prisma";

export const categoryCommissionRouter = router({
    create: adminProcedure
        .input(createCategoryCommission)
        .mutation(async ({ input, ctx }) => {
            const { categoryId, type, amount, isActive } = input;
            try {
                const userId = ctx.session!.user.id;
                return await prisma.$transaction(async (prisma) => {
                    if (isActive) {
                        // Deactivate existing active commission for the same category and commission type
                        await prisma.categoryCommission.updateMany({
                            where: {
                                categoryId,
                                isActive: true,
                            },
                            data: {
                                isActive: false,
                            },
                        });
                    }
                    const categoryCommission = await prisma.categoryCommission.create({
                        data: {
                            categoryId,
                            type,
                            amount: Number(amount),
                            isActive,
                            createdById: userId!,
                        },
                    });
                    return categoryCommission;
                });
            } catch (error) {
                console.error("Error creating category commission:", error);
                throw error;
            }
        })
});