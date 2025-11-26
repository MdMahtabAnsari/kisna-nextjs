import {
    router,
    userProcedure
} from "@/server/api/trpc";
import { inferRouterOutputs } from "@trpc/server";
import { createProductServerSideSchema, productFilter, editProductServerSideSchema } from "@/lib/schema/product";
import { id } from "@/lib/schema/common";
import { PaginationSchema } from "@/lib/schema/page";
import { prisma } from "@/lib/db/prisma";

export const productRouter = router({
    createProduct: userProcedure
        .input(createProductServerSideSchema)
        .mutation(async ({ input, ctx }) => {
            const { name, description, price, pickupAddressId, media, quantity } = input;
            try {
                const newProduct = await prisma.product.create({
                    data: {
                        name,
                        description,
                        price,
                        userId: ctx.session!.user.id as string,
                        pickupAddressId,
                        quantity: parseInt(quantity, 10),
                    }
                });
                if (!newProduct) {
                    throw new Error("Failed to create product");
                }

                const createdMedia = await prisma.productMedia.createMany({
                    data: media.map((item) => ({
                        url: item.url,
                        type: item.type,
                        productId: newProduct.id,
                    }))
                });
                return { ...newProduct, media: createdMedia };
            } catch (error) {
                console.error("Error creating product:", error);
                throw error;
            }
        }),
    getProductById: userProcedure
        .input(id)
        .query(async ({ input, ctx }) => {
            try {
                const product = await prisma.product.findUnique({
                    where: {
                        id: input,
                        userId: ctx.session!.user.id as string,
                        isDeleted: false
                    },
                    include: {
                        media: true,
                        pickupAddress: true,
                    }
                });
                if (!product) {
                    throw new Error("Product not found");
                }
                return { ...product, price: Number(product.price) };
            } catch (error) {
                console.error("Error retrieving product:", error);
                throw error;
            }
        }),
    filteredProducts: userProcedure
        .input(productFilter)
        .query(async ({ input, ctx }) => {
            const { page, limit, indentifier } = input;
            try {
                const pageInt = parseInt(page)
                const limitInt = parseInt(limit);
                const offset = (pageInt - 1) * limitInt;
                const productCount = await prisma.product.count({
                    where: {
                        userId: ctx.session!.user.id as string,
                        isDeleted: false,
                        ...(indentifier ? {
                            OR: [
                                { name: { contains: indentifier, mode: 'insensitive' } },
                                { description: { contains: indentifier, mode: 'insensitive' } },
                                { id: { contains: indentifier, mode: 'insensitive' } }
                            ]
                        } : {})
                    }
                });
                if (productCount === 0) {

                    throw new Error("No products found");
                }
                const products = await prisma.product.findMany({
                    where: {
                        userId: ctx.session!.user.id as string,
                        isDeleted: false,
                        ...(indentifier ? {
                            OR: [
                                { name: { contains: indentifier, mode: 'insensitive' } },
                                { description: { contains: indentifier, mode: 'insensitive' } },
                            ]
                        } : {})
                    },
                    include: {
                        media: true,
                        pickupAddress: true,
                    },
                    orderBy: {
                        createdAt: 'desc'
                    },
                    skip: offset,
                    take: limitInt,
                });

                const totalPages = Math.ceil(productCount / limitInt);

                const pagination: PaginationSchema = {
                    currentPage: pageInt,
                    limit: limitInt,
                    totalItems: productCount,
                    totalPages: totalPages
                }
                return { products, pagination };
            } catch (error) {
                console.error("Error retrieving filtered products:", error);
                throw error;
            }
        }),
    editProduct: userProcedure
        .input(editProductServerSideSchema)
        .mutation(async ({ input, ctx }) => {
            const { id, name, description, price, pickupAddressId, media, quantity } = input;
            try {
                const existingProduct = await prisma.product.findUnique({
                    where: {
                        id,
                        userId: ctx.session!.user.id as string,
                        isDeleted: false
                    }
                });
                if (!existingProduct) {
                    throw new Error("Product not found");
                }
                const updatedProduct = await prisma.$transaction(async (prisma) => {
                    const prod = await prisma.product.update({
                        where: { id },
                        data: {
                            name,
                            description,
                            price,
                            pickupAddressId,
                            quantity: quantity ? Number(quantity) : undefined,
                        }
                    });
                    if (media && media.length > 0) {
                        await prisma.productMedia.deleteMany({
                            where: { productId: id }
                        });
                        await prisma.productMedia.createMany({
                            data: media.map((item) => ({
                                url: item.url,
                                type: item.type,
                                productId: id,
                            }))
                        });
                    }
                    return prod;
                });
                return updatedProduct;
            } catch (error) {
                console.error("Error updating product:", error);
                throw error;
            }
        }),

});

export type ProductRouterOutputs = inferRouterOutputs<typeof productRouter>;