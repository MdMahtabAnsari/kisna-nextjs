import {
    router,
    adminProcedure
} from "@/server/api/trpc";

import { createSupplierSchema } from "@/lib/schema/supplier";
import { prisma } from "@/lib/db/prisma";

export const supplierRouter = router({
    create: adminProcedure
        .input(createSupplierSchema)
        .mutation(async ({ input, ctx }) => {
            const { name, code, email, phone, companyName, address } = input;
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
                    const supplier = await prisma.supplier.create({
                        data: {
                            name,
                            code,
                            email,
                            phone,
                            companyName,
                            createdById: userId!,
                            addressId: address.id,
                        },
                    });
                    return supplier;
                });
            } catch (error) {
                console.error("Error creating supplier:", error);
                throw error;
            }
        }),
});