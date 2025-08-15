import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { startOfToday, endOfDay, startOfMonth, endOfMonth } from 'date-fns'
import { pageLimitSchema, PaginationSchema } from "@/lib/schema/page";

export async function GET(request: NextRequest): Promise<NextResponse<ApiResponseSchema>> {
    try {
        const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
        if (!token) {
            return NextResponse.json({
                message: "Unauthorized",
                status: "error",
                isOperational: true,
                statusCode: 401,
                data: null
            }, { status: 401 });
        }

        if (token.role !== 'ADMIN') {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }
        const pageParams = request.nextUrl.searchParams.get('page');
        const limitParams = request.nextUrl.searchParams.get('limit');
        const filterBody = {
            page: pageParams ? pageParams : undefined,
            limit: limitParams ? limitParams : undefined
        }
        const parsedFilter = pageLimitSchema.safeParse(filterBody);
        if (!parsedFilter.success) {
            return NextResponse.json({
                message: `Invalid query parameters: ${parsedFilter.error.message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const shopCount = await prisma.shop.count();
        if (shopCount === 0) {
            return NextResponse.json({
                message: "No shops found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }

        const pageInt = parseInt(parsedFilter.data.page);
        const limitInt = parseInt(parsedFilter.data.limit);
        const shops = await prisma.shop.findMany({
            select: {
                id: true,
                name: true
            },
            skip: (pageInt - 1) * limitInt,
            take: limitInt
        });
        const now = new Date();
        const todayStart = startOfToday();
        const todayEnd = endOfDay(now);
        const monthStart = startOfMonth(now);
        const monthEnd = endOfMonth(now);
        const shopWiseDetails = await Promise.all(shops.map(async (shop) => {
            const todayRevenue = await prisma.transaction.aggregate({
                _sum: {
                    productPrice: true
                },
                where: {
                    shopId: shop.id,
                    createdAt: {
                        gte: todayStart,
                        lt: todayEnd
                    },
                    status: 'COMPLETED'
                }
            });
            const monthRevenue = await prisma.transaction.aggregate({
                _sum: {
                    productPrice: true
                },
                where: {
                    shopId: shop.id,
                    createdAt: {
                        gte: monthStart,
                        lt: monthEnd
                    },
                    status: 'COMPLETED'
                }
            });
            const todayTransactionCount = await prisma.transaction.count({
                where: {
                    shopId: shop.id,
                    createdAt: {
                        gte: todayStart,
                        lt: todayEnd
                    },
                }
            });

            const lastTransaction = await prisma.transaction.findFirst({
                where: {
                    shopId: shop.id,
                },
                orderBy: {
                    createdAt: 'desc'
                },
                select: {
                    createdAt: true,
                }
            });
            return {
                ...shop,
                todayRevenue: todayRevenue._sum.productPrice ? Number(todayRevenue._sum.productPrice) : 0,
                monthRevenue: monthRevenue._sum.productPrice ? Number(monthRevenue._sum.productPrice) : 0,
                todayTransactionCount,
                lastTransaction:lastTransaction?.createdAt?lastTransaction?.createdAt:null
            }
        }));

        const pagination: PaginationSchema = {
            currentPage: pageInt,
            limit: limitInt,
            totalItems: shopCount,
            totalPages: Math.ceil(shopCount / limitInt)
        };

        return NextResponse.json({
            message: "Shop-wise revenue fetched successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: {
                shops: shopWiseDetails,
                pagination
            }
        });
    } catch (error) {
        console.error("Error fetching shop-wise revenue:", error);
        return NextResponse.json({
            message: "Internal Server Error",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}