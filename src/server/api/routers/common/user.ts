import {
    router,
    adminOrShopOwnerProcedure
} from "@/server/api/trpc";

import { identifierObj } from "@/lib/schema/user";


export const userRouter = router({

    isAvailable: adminOrShopOwnerProcedure
        .input(identifierObj)
        .query(async ({ input,ctx }) => {
            const prisma = ctx.prisma;
            const { email, phone, aadhaarNumber, userId } = input;
            try{
            const user = await prisma.user.findFirst({
                        where: {
                            ...(email ? { email } : {}),
                            ...(phone ? { phone } : {}),
                            ...(aadhaarNumber ? { aadhaarNumber } : {}),
                            ...(userId ? { userId } : {})
                        }
                    });
            return { available: !user };
                } catch (error) {
                    console.error('Database query error in isAvailable:', error);
                    const message = error instanceof Error ? error.message : 'Database query failed';
                    throw new Error(message);
                }
        })
});