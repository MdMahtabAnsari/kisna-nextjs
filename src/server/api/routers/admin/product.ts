import {
    router,
    adminProcedure
} from "@/server/api/trpc";

import { createProductBackendSchema } from "@/lib/schema/product";
import { prisma } from "@/lib/db/prisma";

export const productRouter = router({
    create: adminProcedure
        .input(createProductBackendSchema)
        .mutation(async ({ input, ctx }) => {
            const { mrp, name, description, unitType, unitValue, media, dimension, categoryId, brandId, manufacturerId, suppliers, sku } = input;
            const { length, width, height, weight, weightUnit, dimensionUnit } = dimension;
            try {
                const userId = ctx.session!.user.id;
                return await prisma.$transaction(async (prisma) => {
                    const dimension = await prisma.dimension.create({
                        data: {
                            length: Number(length),
                            width: Number(width),
                            height: Number(height),
                            weight: Number(weight),
                            weightUnit,
                            dimensionUnit,
                        },
                    });
                    const product = await prisma.product.create({
                        data: {
                            name,
                            description,
                            unitType,
                            unitValue: Number(unitValue),
                            categoryId,
                            brandId,
                            manufacturerId,
                            createdById: userId!,
                            dimensionId: dimension.id,
                            sku,
                            mrp: Number(mrp)
                        },
                    });

                    if (media.length > 0) {
                        for (const mediaItem of media) {
                            const { url, type } = mediaItem;
                            const media = await prisma.media.create({
                                data: {
                                    url,
                                    type,
                                },
                            });
                            await prisma.productMedia.create({
                                data: {
                                    productId: product.id,
                                    mediaId: media.id,
                                },
                            });
                        }
                    }
                    if (suppliers.length > 0) {
                        for (const { supplierId, costPrice, salePrice } of suppliers) {
                            await prisma.productSupplier.create({
                                data: {
                                    productId: product.id,
                                    supplierId,
                                    costPrice: Number(costPrice),
                                    salePrice: Number(salePrice)
                                },
                            });
                        }
                    }
                    return product;
                });
            } catch (error) {
                console.error("Error creating product:", error);
                throw error;
            }
        }),
});
