import {
    router,
    adminProcedure
} from "@/server/api/trpc";

import { createWarehouseSchema } from "@/lib/schema/warehouse";
import { prisma } from "@/lib/db/prisma";

export const warehouseRouter = router({
    create: adminProcedure
        .input(createWarehouseSchema)
        .mutation(async ({ input, ctx }) => {
            const { managedById, name, code, email, phone, address } = input;
            const { addressLine, city, state, postalCode, country } = address;
            try {
                const userId = ctx.session!.user.id;
                return await prisma.$transaction(async (prisma) => {
                    const address = await prisma.address.create({
                        data: {
                            addressLine,
                            city,
                            state,
                            postalCode,
                            country,
                        },
                    });
                    const warehouse = await prisma.warehouse.create({
                        data: {
                            name,
                            code,
                            email,
                            phone,
                            createdById: userId!,
                            addressId: address.id,
                            managedById
                        },
                    });
                    return warehouse;
                }
                );
            } catch (error) {
                console.error("Error creating warehouse:", error);
                throw error;
            }
        }),
});

