import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { orderFilter } from "@/lib/schema/orders";
import { fromError } from "zod-validation-error";
import { PaginationSchema } from "@/lib/schema/page";
import { startOfDay, endOfDay, subDays } from 'date-fns';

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
        if (token.role !== 'USER') {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }
        const pagePrams = request.nextUrl.searchParams.get('page')
        const limitPrams = request.nextUrl.searchParams.get('limit')
        const indentifierParams = request.nextUrl.searchParams.get('indentifier')
        const statusParams = request.nextUrl.searchParams.get('status')
        const daysParams = request.nextUrl.searchParams.get('days')
        const parsedParms = orderFilter.safeParse({
            page: pagePrams ? pagePrams : undefined,
            limit: limitPrams ? limitPrams : undefined,
            indentifier: indentifierParams ? indentifierParams : undefined,
            status: statusParams ? statusParams : undefined,
            days: daysParams ? daysParams : undefined,
        });
        if (!parsedParms.success) {
            return NextResponse.json({
                message: fromError(parsedParms.error).message,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }
        const { page, limit, indentifier, status, days } = parsedParms.data;

        const pageInt = page ? parseInt(page) : 1;
        const limitInt = limit ? parseInt(limit) : 10;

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
                userId: token.id as string,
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
            return NextResponse.json({
                message: "No orders found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null,
            }, { status: 404 });
        }

        const offset = (pageInt - 1) * limitInt;
        const orders = await prisma.order.findMany({
            where: {
                userId: token.id as string,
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
                statuses: true,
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

        return NextResponse.json({
            message: "Orders fetched successfully",
            status: "success",
            data: {
                orders,
                pagination
            },
            isOperational: true,
            statusCode: 200,
        }, { status: 200 });
    } catch (error) {
        console.error("Error fetching orders:", error);
        return NextResponse.json({
            message: "Internal Server Error",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}
