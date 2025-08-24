import { NextRequest, NextResponse } from "next/server";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { prisma } from "@/lib/db/prisma";
import { fromError } from "zod-validation-error";
import { rechargeAndTransectionFilter } from "@/lib/schema/billing";
import { startOfDay, endOfDay, subDays } from 'date-fns';
import { PaginationSchema } from "@/lib/schema/page";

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
        const cardNoParams = request.nextUrl.searchParams.get('cardNo');
        const daysParams = request.nextUrl.searchParams.get('days');
        const activityParams = request.nextUrl.searchParams.get('activity');

        const bodyParams = {
            cardNo: cardNoParams ? cardNoParams : undefined,
            days: daysParams ? daysParams : undefined,
            activity: activityParams ? activityParams : undefined,
            page: pageParams ? pageParams : undefined,
            limit: limitParams ? limitParams : undefined
        };

        const parsedBody = rechargeAndTransectionFilter.safeParse(bodyParams);

        if (!parsedBody.success) {
            return NextResponse.json({
                message: `Invalid filter: ${fromError(parsedBody.error).message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }
        const { cardNo, days, activity, page, limit } = parsedBody.data;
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
        const pageInt = parseInt(page);
        const limitInt = parseInt(limit);
        if (activity === "RECHARGE") {
            const rechargeCount = await prisma.recharge.count({
                where: {
                    card: {
                        cardNumber: cardNo
                    },
                    ...dayFilter
                }
            });

            if (rechargeCount === 0) {
                return NextResponse.json({
                    message: "No recharge activities found",
                    status: "success",
                    isOperational: true,
                    statusCode: 404,
                    data: null
                }, { status: 404 });
            }
            const recharges = await prisma.recharge.findMany({
                where: {
                    card: {
                        cardNumber: cardNo
                    },
                    ...dayFilter
                },
                select: {
                    id: true,
                    points: true,
                    createdAt: true,
                    payment: {
                        select: {
                            id: true,
                            amount: true,
                            status: true
                        }
                    }
                },
                skip: (pageInt - 1) * limitInt,
                take: limitInt
            });

            const pagination: PaginationSchema = {
                currentPage: pageInt,
                limit: limitInt,
                totalPages: Math.ceil(rechargeCount / limitInt),
                totalItems: rechargeCount
            };

            return NextResponse.json({
                message: "Recharge activities retrieved successfully",
                status: "success",
                isOperational: true,
                statusCode: 200,
                data: {
                    activities: recharges,
                    pagination
                }
            }, { status: 200 });
        }
        const transectionCount = await prisma.transaction.count({
            where: {
                card: {
                    cardNumber: cardNo
                },
                ...dayFilter
            }
        });

        if (transectionCount === 0) {
            return NextResponse.json({
                message: "No transaction activities found",
                status: "success",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }

        const transections = await prisma.transaction.findMany({
            where: {
                card: {
                    cardNumber: cardNo
                },
                ...dayFilter
            },
            skip: (pageInt - 1) * limitInt,
            take: limitInt,
            select: {
                id: true,
                productPrice: true,
                productName: true,
                pointsUsed: true,
                total: true,
                quantity: true,
                shop: {
                    select: {
                        id: true,
                        name: true
                    }
                },
                createdAt: true,
                status: true
            }
        });

        const pagination: PaginationSchema = {
            currentPage: pageInt,
            limit: limitInt,
            totalPages: Math.ceil(transectionCount / limitInt),
            totalItems: transectionCount
        };

        return NextResponse.json({
            message: "Transaction activities retrieved successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: {
                activities: transections,
                pagination
            }
        }, { status: 200 });
    } catch (error) {
        console.error("Error retrieving transaction activities:", error);
        return NextResponse.json({
            message: "Error retrieving transaction activities",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}