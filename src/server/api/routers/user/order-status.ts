import {
    router,
    userProcedure
} from "@/server/api/trpc";
import { prisma } from "@/lib/db/prisma";
import { createStatus } from "@/lib/schema/status";
import { TRPCError } from "@trpc/server";

export const orderStatusRouter = router({
    createOrderStatus: userProcedure.input(createStatus).mutation(async ({ input, ctx }) => {
        const { orderId, name, media, description } = input;
        try {
            const userId = ctx.session!.user.id as string;
            const isOrderExist = await prisma.order.findFirst({
                where: {
                    id: orderId,
                    product: {
                        userId: userId
                    }
                }
            });
            if (!isOrderExist) {
                throw new TRPCError({
                    code: 'NOT_FOUND',
                    message: 'Order not found or you do not have permission to update its status.'
                });
            }
            const newOrder = await prisma.$transaction(async (prisma) => {
                // make all previous statuses isCurrent false
                await prisma.orderStatus.updateMany({
                    where: {
                        orderId: orderId,
                        isCurrent: true
                    },
                    data: {
                        isCurrent: false
                    }
                });
                // create new status with isCurrent true
                const newOrder = await prisma.orderStatus.create({
                    data: {
                        orderId: orderId,
                        name: name,
                        description: description,
                        isCurrent: true
                    }
                });
                // if media is provided, create media records
                if (media && media.length > 0) {
                    await prisma.statusMedia.createMany({
                        data: media.map(({ type, url }) => ({
                            orderStatusId: newOrder.id,
                            url: url,
                            type: type
                        }))
                    });
                }
                return newOrder;
            });
            return newOrder;

        } catch (error) {
            console.error("Error creating order status:", error);
            throw error;
        }
    })
});