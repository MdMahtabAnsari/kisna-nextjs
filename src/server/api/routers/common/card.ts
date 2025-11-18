import {
    router,
    adminOrShopOwnerProcedure
} from "@/server/api/trpc";
import { cardNo } from "@/lib/schema/card";

export const cardRouter = router({

    isCardNoAvailable: adminOrShopOwnerProcedure
        .input(cardNo)
        .query(async ({ input, ctx }) => {
            const prisma = ctx.prisma;
            try {
                const card = await prisma.card.findFirst({
                    where: {
                        cardNumber: input
                    }
                });
                return { available: !card };
            } catch (error) {
                console.error('Database query error in isCardNoAvailable:', error);
                throw error;
            }
        }),
        getUsersWithoutActiveCardIdAndName: adminOrShopOwnerProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const users = await prisma.user.findMany({
                            where: {
                                status: 'APPROVED',
                                NOT: {
                                    card: {
                                        some: {
                                            status: 'ACTIVE'
                                        }
                                    }
                                },
                                role: 'USER'
                            },
                            select: {
                                id: true,
                                name: true
                            }
                        })
                        if(!users||users.length == 0){
                            throw new Error("No users found without active card");
                        }
                        return users;
            } catch (error) {
                console.error('Database query error in getUsersWithoutActiveCardIdAndName:', error);
                throw error;
            }
        })

});