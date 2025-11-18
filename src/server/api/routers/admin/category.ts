import {
    router,
    adminProcedure
} from "@/server/api/trpc";


export const categoryRouter = router({
    getCategoriesIdAndName: adminProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const categories = await prisma.shopCategory.findMany({
                select: {
                    id: true,
                    name: true,
                }
            })
            if (!categories || categories.length === 0) {
                throw new Error("No categories found");
            }
            return categories;
        } catch (error) {
            console.error("Error fetching categories:", error);
            throw error;
        }
    })
});
