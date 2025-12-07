import {
    router,
    userProcedure
} from "@/server/api/trpc";
import { orderFilter ,orderStatus} from "@/lib/schema/orders";
import { PaginationSchema } from "@/lib/schema/page";
import { startOfDay, endOfDay, subDays } from 'date-fns';
import {prisma} from "@/lib/db/prisma";
import { inferRouterOutputs } from "@trpc/server";
import { TRPCError } from "@trpc/server";
import { id } from "@/lib/schema/common";

export const orderRouter = router({
    filteredOrders: userProcedure.input(orderFilter).query(async ({ input, ctx }) => {
        const { page, limit, indentifier, status, days } = input;

        try {
            const pageInt = parseInt(page);
            const limitInt = parseInt(limit);

            const now = new Date();
            const dayFilter = days === "1"
                ? {
                    createdAt: {
                        gte: startOfDay(now),
                        lte: endOfDay(now)
                    }
                }
                : days
                    ? {
                        createdAt: {
                            gte: startOfDay(subDays(now, Number(days) - 1)),
                            lte: endOfDay(now)
                        }
                    }
                    : {};

            const orderCount = await prisma.order.count({
                where: {
                    product:{
                        userId: ctx.session!.user.id as string,
                    },
                    ...(indentifier ? {
                        OR: [
                            { id: { contains: indentifier, mode: 'insensitive' } },
                            {
                                product: {
                                    OR: [{ name: { contains: indentifier, mode: 'insensitive' } }, { description: { contains: indentifier, mode: 'insensitive' } }]
                                }
                            }

                        ]
                    } : {})
                    ,
                    ...(status ? {
                        statuses: {
                            some: {
                                name: status,
                                isCurrent: true
                            }
                        }
                    } : {}),
                    ...dayFilter
                }
            });

            if (orderCount === 0) {
                throw new TRPCError({
                    code: 'NOT_FOUND',
                    message: 'No orders found matching the criteria',
                });
            }

            const offset = (pageInt - 1) * limitInt;
            const orders = await prisma.order.findMany({
                where: {
                    product:{
                        userId: ctx.session!.user.id as string,
                    },
                    ...(indentifier ? {
                        OR: [
                            { id: { contains: indentifier, mode: 'insensitive' } },
                            {
                                product: {
                                    OR: [{ name: { contains: indentifier, mode: 'insensitive' } }, { description: { contains: indentifier, mode: 'insensitive' } }]
                                }
                            }
                        ]
                    } : {})
                    ,
                    ...(status ? {
                        statuses: {
                            some: {
                                name: status,
                                isCurrent: true
                            }
                        }
                    } : {}),
                    ...dayFilter
                },
                include: {
                    product: true,
                    statuses: {
                        orderBy: { createdAt: 'asc' },
                        where: { isCurrent: true }
                    },
                    user: { omit: { password: true } },
                    productSnapshot: true,
                },
                orderBy: {
                    createdAt: 'desc'
                },
                skip: offset,
                take: limitInt,
            });
            const totalPages = Math.ceil(orderCount / limitInt);

            const pagination: PaginationSchema = {
                totalItems: orderCount,
                totalPages: totalPages,
                currentPage: pageInt,
                limit: limitInt,
            }

            // convert decimal to number in orders
            const convertedOrders = orders.map(order => ({
                ...order,
                product: {
                    ...order.product,
                    price: Number(order.product.price),
                },
                productSnapshot: {
                    ...order.productSnapshot,
                    price: order.productSnapshot?.price ? Number(order.productSnapshot.price) : undefined,
                }
            }));


            return { orders: convertedOrders, pagination };
        } catch (error) {
            console.error("Error retrieving filtered orders:", error);
            throw error;
        }
    }),

    orderCountByStatus: userProcedure.input(orderStatus.optional()).query(async ({ input, ctx }) => {
        const status = input;
        try {
            const userId = ctx.session!.user.id as string;
            return await prisma.order.count({
                where: {
                    product: {
                        userId: userId,
                    },
                    ...(status ? {
                        statuses: {
                            some: {
                                name: status,
                                isCurrent: true
                            }
                        }
                    } : {})
                }
            });
        } catch (error) {
            console.error("Error retrieving order count by status:", error);
            throw error;
        }
    }),

    getOrderById: userProcedure.input(id).query(async ({ input, ctx }) => {
        const orderId = input;
        try {
            const userId = ctx.session!.user.id as string;
            const order = await prisma.order.findFirst({
                where: {
                    id: orderId,
                    product: {
                        userId: userId,
                    }
                },
                include: {
                    product: true,
                    statuses: {
                        orderBy: { createdAt: 'asc' },
                        include:{
                            media:true
                        }
                    },
                    user: { omit: { password: true } },
                    productSnapshot: {
                        include: {
                            media: true,
                            pickupAddress: true,
                        }
                    },
                    addressSnapshot: true,
                    address: true,
                    negotiation: true,
                    commission: true,
                },
            });
            if(!order){
                throw new TRPCError({
                    code: 'NOT_FOUND',
                    message: 'Order not found',
                });
            }
            return order;
        } catch (error) {
            console.error("Error retrieving order by ID:", error);
            throw error;
        }
    }),

});

export type OrderRouterOutputs = inferRouterOutputs<typeof orderRouter>;