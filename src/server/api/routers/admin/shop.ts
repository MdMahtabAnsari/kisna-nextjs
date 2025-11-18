import {
    router,
    adminProcedure
} from "@/server/api/trpc";
import { id } from "@/lib/schema/common";
import { bussinessIdentifier, shopIdentifier, shopFilter, createShopSchema } from "@/lib/schema/shop";
import { PaginationSchema } from "@/lib/schema/page";
import { startOfMonth } from 'date-fns'
import { inferRouterOutputs } from "@trpc/server";

export const shopRouter = router({
    runShop: adminProcedure
        .input(id)
        .mutation(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            try {
                const isShopExists = await prisma.shop.findUnique({ where: { id: input } });
                if (!isShopExists) {
                    throw new Error("Shop not found");
                }
                if (isShopExists.status === 'RUNNING') {
                    throw new Error("Shop is already running");
                }
                const shop = await prisma.shop.update({
                    where: { id: input },
                    data: { status: 'RUNNING' }
                });
                await prisma.log.create({
                    data: {
                        logType: 'UPDATE',
                        entityType: 'SHOP',
                        entityId: input,
                        beforeChange: isShopExists,
                        afterChange: shop,
                        performedById: ctx.session?.user.id,
                        description: `Shop: ${shop.name} has been opened by ${ctx.session?.user.userId}`
                    }
                });
                return shop;
            } catch (error) {
                console.error("Error fetching shop:", error);
                throw error;
            }
        }
        ),
    isBussinesDetailsAvailable: adminProcedure
        .input(bussinessIdentifier)
        .query(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            const { gstNumber, licenseNumber } = input;
            try {
                const shop = await prisma.shopBussinessDetail.findFirst({
                    where: {
                        ...(gstNumber ? { gstNumber } : {}),
                        ...(licenseNumber ? { licenseNumber } : {}),
                    }
                });
                return {
                    available: !shop
                };
            } catch (error) {
                console.error("Error fetching business details:", error);
                throw error;
            }
        }),
    isShopAvailable: adminProcedure
        .input(shopIdentifier)
        .query(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            const { email, phone } = input;
            try {
                const shop = await prisma.shop.findFirst({
                    where: {
                        ...(email ? { email } : {}),
                        ...(phone ? { phone } : {}),
                    }
                });
                return {
                    available: !shop
                };
            } catch (error) {
                console.error("Error fetching shop:", error);
                throw error;
            }
        }),
    filterShops: adminProcedure
        .input(shopFilter)
        .query(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            const { identifier, page, limit } = input;
            const pageInt = page ? parseInt(page) : 1;
            const limitInt = limit ? parseInt(limit) : 10;
            try {
                const totalShops = await prisma.shop.count({
                    where: {
                        ...(identifier && {
                            OR: [
                                { name: { contains: identifier, mode: 'insensitive' } },
                                { address: { contains: identifier, mode: 'insensitive' } },
                                { owner: { id: { contains: identifier, mode: 'insensitive' } } },
                                { owner: { userId: { contains: identifier, mode: 'insensitive' } } },
                                { owner: { name: { contains: identifier, mode: 'insensitive' } } },
                                { owner: { aadhaarNumber: { contains: identifier, mode: 'insensitive' } } },
                                { owner: { email: { contains: identifier, mode: 'insensitive' } } },
                                { category: { name: { contains: identifier, mode: 'insensitive' } } }
                            ]
                        })
                    }
                });
                if (totalShops === 0) {
                    throw new Error("No shops found");
                }
                const shops = await prisma.shop.findMany({
                    where: {
                        ...(identifier && {
                            OR: [
                                { name: { contains: identifier, mode: 'insensitive' } },
                                { address: { contains: identifier, mode: 'insensitive' } },
                                { owner: { id: { contains: identifier, mode: 'insensitive' } } },
                                { owner: { userId: { contains: identifier, mode: 'insensitive' } } },
                                { owner: { name: { contains: identifier, mode: 'insensitive' } } },
                                { owner: { aadhaarNumber: { contains: identifier, mode: 'insensitive' } } },
                                { owner: { email: { contains: identifier, mode: 'insensitive' } } },
                                { category: { name: { contains: identifier, mode: 'insensitive' } } }
                            ]
                        })
                    },
                    skip: (pageInt - 1) * limitInt,
                    take: limitInt,
                    orderBy: {
                        createdAt: 'desc'
                    },
                    select: {
                        id: true,
                        name: true,
                        address: true,
                        phone: true,
                        status: true,
                        createdAt: true,
                        owner: {
                            select: {
                                id: true,
                                userId: true,
                                name: true
                            }
                        }
                    }
                });
                const totalPages = Math.ceil(totalShops / limitInt);
                const pagination: PaginationSchema = {
                    totalItems: totalShops,
                    currentPage: pageInt,
                    totalPages: totalPages,
                    limit: limitInt
                };
                return { shops, pagination };
            } catch (error) {
                console.error("Error fetching shops:", error);
                throw error;
            }
        }),
    createShop: adminProcedure
        .input(createShopSchema)
        .mutation(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            const { name, address, phone, email, description, ownerId, categoryId, gstNumber, licenseNumber, photo } = input;
            try {
                const newShop = await prisma.shop.create({
                    data: {
                        name,
                        address,
                        phone,
                        email,
                        description,
                        ownerId,
                        categoryId,
                        photo
                    }
                });
                if (!newShop) {
                    throw new Error("Failed to create shop");
                }
                let bussinesDetails = null;
                if (gstNumber !== undefined && gstNumber.length > 0 && licenseNumber !== undefined && licenseNumber.length > 0) {
                    bussinesDetails = await prisma.shopBussinessDetail.create({
                        data: {
                            shopId: newShop.id,
                            gstNumber,
                            licenseNumber
                        }
                    });
                } else if (gstNumber !== undefined && gstNumber.length > 0) {
                    bussinesDetails = await prisma.shopBussinessDetail.create({
                        data: {
                            shopId: newShop.id,
                            gstNumber
                        }
                    });
                }
                else if (licenseNumber !== undefined && licenseNumber.length > 0) {
                    bussinesDetails = await prisma.shopBussinessDetail.create({
                        data: {
                            shopId: newShop.id,
                            licenseNumber
                        }
                    });
                }
                if ((gstNumber !== undefined && gstNumber.length > 0 || licenseNumber !== undefined && licenseNumber.length > 0) && !bussinesDetails) {
                    throw new Error("Failed to create business details");
                }
                await prisma.log.create({
                    data: {
                        entityId: newShop.id,
                        entityType: "SHOP",
                        logType: "CREATE",
                        description: `Shop ${newShop.name} created by ${ctx.session?.user.userId}`,
                        performedById: ctx.session?.user.id,
                        afterChange: newShop
                    }
                });
                if (bussinesDetails) {
                    await prisma.log.create({
                        data: {
                            entityId: bussinesDetails.id,
                            entityType: "SHOP_BUSINESS_DETAIL",
                            logType: "CREATE",
                            description: `Business details for shop ${newShop.name} created by ${ctx.session?.user.userId}`,
                            performedById: ctx.session?.user.id,
                            afterChange: bussinesDetails
                        }
                    });
                }
                return newShop;

            } catch (error) {
                console.error("Error creating shop:", error);
                throw error;
            }
        }),
    getRunningShopCount: adminProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const count = await prisma.shop.count({
                    where: {
                        status: "RUNNING"
                    }
                });
                return { count };
            } catch (error) {
                console.error("Error fetching running shop count:", error);
                throw error;
            }
        }),
    getThisMonthShopCount: adminProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            const now = new Date();
            const thisMonthStart = startOfMonth(now);
            try {
                const totalShops = await prisma.shop.count();
                const thisMonthShops = await prisma.shop.count({
                    where: {
                        createdAt: {
                            gte: thisMonthStart,
                            lt: now
                        }
                    }
                });
                return { totalShops, thisMonthShops };
            } catch (error) {
                console.error("Error fetching this month's shop count:", error);
                throw error;
            }
        }),
    closeShop: adminProcedure
        .input(id)
        .mutation(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            try {
                const isShopExists = await prisma.shop.findUnique({ where: { id: input } });
                if (!isShopExists) {
                    throw new Error("Shop not found");
                }
                if (isShopExists.status === 'CLOSED') {
                    throw new Error("Shop is already closed");
                }
                const shop = await prisma.shop.update({
                    where: { id: input },
                    data: { status: 'CLOSED' }
                });
                await prisma.log.create({
                    data: {
                        logType: 'UPDATE',
                        entityType: 'SHOP',
                        entityId: input,
                        beforeChange: isShopExists,
                        afterChange: shop,
                        performedById: ctx.session?.user.id,
                        description: `Shop: ${shop.name} has been closed by ${ctx.session?.user.userId}`
                    }
                });
                return shop;
            } catch (error) {
                console.error("Error closing shop:", error);
                throw error;
            }
        }),
    getShopIdAndNameById: adminProcedure
        .input(id)
        .query(async ({ ctx, input }) => {
            const prisma = ctx.prisma;
            try {
                const shop = await prisma.shop.findUnique({
                    where: { id: input },
                    select: { id: true, name: true }
                });
                if (!shop) {
                    throw new Error("Shop not found");
                }
                return shop;
            } catch (error) {
                console.error("Error fetching shop by ID:", error);
                throw error;
            }
        }),
    getRunningShopsIdAndName: adminProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const shops = await prisma.shop.findMany({
                    where: { status: "RUNNING" },
                    select: { id: true, name: true }
                });
                if (!shops || shops.length === 0) {
                    throw new Error("No running shops found");
                }
                return shops;
            } catch (error) {
                console.error("Error fetching running shops:", error);
                throw error;
            }
        }),
    getShopOwnersIdAndName: adminProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const users = await prisma.user.findMany({
                    where: {
                        role: "SHOP_OWNER",
                        status: "APPROVED",
                        shop: null
                    },
                    select: {
                        id: true,
                        name: true,
                    }
                })
                if (!users || users.length === 0) {
                    throw new Error("No shop owners found");
                }
                return users;
            } catch (error) {
                console.error("Error fetching shop owners:", error);
                throw error;
            }
        }),
    getShopsIdAndName: adminProcedure
        .query(async ({ ctx }) => {
            const prisma = ctx.prisma;
            try {
                const shops = await prisma.shop.findMany({
                    select: {
                        id: true,
                        name: true,
                    }
                })
                if (!shops || shops.length === 0) {
                    throw new Error("No shops found");
                }
                return shops;
            } catch (error) {
                console.error("Error fetching shops:", error);
                throw error;
            }
        }),
});

export type ShopRouterOutputs = inferRouterOutputs<typeof shopRouter>;