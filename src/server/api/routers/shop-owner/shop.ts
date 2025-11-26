import {
    router,
    shopOwnerProcedure
} from "@/server/api/trpc";
import {prisma} from "@/lib/db/prisma";

export const shopRouter = router({
    getShopStatus: shopOwnerProcedure.query(async ({ ctx }) => {
        try {
            const shop = await prisma.shop.findFirst({
                where: {
                    ownerId: ctx.session?.user.id as string
                },
                select: {
                    id: true,
                    status: true
                }
            });
            if (!shop) {
                throw new Error("Shop not found");
            }
            return {
                id: shop.id,
                status: shop.status
            };
        } catch (error) {
            console.error("Error retrieving shop status:", error);
            throw error;
        }
    })
});