import {
    router,
    adminProcedure
} from "@/server/api/trpc";

import { createCategory } from "@/lib/schema/category";
import { TRPCError } from "@trpc/server";
import { prisma } from "@/lib/db/prisma";

export const productCategoryRouter = router({
    create: adminProcedure
        .input(createCategory)
        .mutation(async ({ input}) => {
            const { parentId, name } = input;
            try {
                // Check if the category name already exists
                const existingCategory = await prisma.category.findFirst({
                    where: {
                        name,
                    },
                });

                if (existingCategory) {
                    throw new TRPCError({
                        code: "CONFLICT",
                        message: "A category with this name already exists.",
                    });
                }

                // Create the new category
                return await prisma.category.create({
                    data: {
                        name,
                        parentId,
                    },
                });
            } catch (error) {
                console.error("Error creating category:", error);
                throw error;
                
            }

        })
});