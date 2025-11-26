import {
    router,
    userProcedure
} from "@/server/api/trpc";
import {prisma} from "@/lib/db/prisma";

export const addressRouter = router({
    getPickupAddresses: userProcedure
        .query(async ({ ctx }) => {
            try {
                const pickupAddresses = await prisma.pickupAddress.findMany({
                    where: {
                        userId: ctx.session!.user.id as string,
                        isDeleted: false
                    },
                });
                return pickupAddresses;
            } catch (error) {
                console.error("Error retrieving pickup addresses:", error);
                throw error;
            }
        }),
});