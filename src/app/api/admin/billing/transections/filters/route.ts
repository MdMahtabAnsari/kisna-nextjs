import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { billingFilter } from "@/lib/schema/billing";
import { getToken } from "next-auth/jwt";
import { PaginationSchema } from "@/lib/schema/page";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { fromError } from "zod-validation-error";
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

        if (token.role !== 'ADMIN') {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }

        const identifierParams = request.nextUrl.searchParams.get('identifier');
        const pageParams = request.nextUrl.searchParams.get('page');
        const limitParams = request.nextUrl.searchParams.get('limit');
        const shopIdparams = request.nextUrl.searchParams.get('shopId');
        const daysParms = request.nextUrl.searchParams.get('days');
        const bodyParams = {
            identifier: identifierParams ? identifierParams : undefined,
            page: pageParams ? pageParams : undefined,
            limit: limitParams ? limitParams : undefined,
            shopId: shopIdparams ? shopIdparams : undefined,
            days: daysParms ? daysParms : undefined
        };

        const parsedFilter = billingFilter.safeParse(bodyParams);
        if (!parsedFilter.success) {
            return NextResponse.json({
                message: `Invalid filter: ${fromError(parsedFilter.error).message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }
        const { identifier, page, limit, shopId, days } = parsedFilter.data;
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

        const transectionCount = await prisma.transaction.count({
            where: {
                shopId: shopId,
                ...dayFilter,
                ...(identifier && {
                    OR: [
                        {
                            card: {
                                id: { contains: identifier, mode: 'insensitive' }
                            }
                        },
                        {
                            card: {
                                cardNumber: { contains: identifier, mode: 'insensitive' }
                            }
                        },
                        {
                            card: {
                                cardHolder: { contains: identifier, mode: 'insensitive' }
                            }
                        },
                        {
                            card: {
                                user: {
                                    id: { contains: identifier, mode: 'insensitive' }
                                }
                            }
                        },
                        {
                            card: {
                                user: {
                                    userId: { contains: identifier, mode: 'insensitive' }
                                }
                            }
                        },
                        {
                            shop: {
                                id: { contains: identifier, mode: 'insensitive' }
                            }
                        },
                        {
                            shop: {
                                name: { contains: identifier, mode: 'insensitive' }
                            }
                        },
                        {
                            productName: { contains: identifier, mode: 'insensitive' }
                        }
                    ]
                }),

            }
        })

        if (transectionCount === 0) {
            return NextResponse.json({
                message: "No transactions found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }

        const pageInt = page ? parseInt(page) : 1;
        const limitInt = limit ? parseInt(limit) : 10;

        const transections = await prisma.transaction.findMany({
            where: {
                shopId: shopId,
                ...dayFilter,
                ...(identifier && {
                    OR: [
                        {
                            card: {
                                id: { contains: identifier, mode: 'insensitive' }
                            }
                        },
                        {
                            card: {
                                cardNumber: { contains: identifier, mode: 'insensitive' }
                            }
                        },
                        {
                            card: {
                                cardHolder: { contains: identifier, mode: 'insensitive' }
                            }
                        },
                        {
                            card: {
                                user: {
                                    id: { contains: identifier, mode: 'insensitive' }
                                }
                            }
                        },
                        {
                            card: {
                                user: {
                                    userId: { contains: identifier, mode: 'insensitive' }
                                }
                            }
                        },
                        {
                            shop: {
                                id: { contains: identifier, mode: 'insensitive' }
                            }
                        },
                        {
                            shop: {
                                name: { contains: identifier, mode: 'insensitive' }
                            }
                        },
                        {
                            productName: { contains: identifier, mode: 'insensitive' }
                        }
                    ]
                }),

            },
            skip: (pageInt - 1) * limitInt,
            take: limitInt,
            orderBy: {
                createdAt: 'desc'
            },
            select: {
                id: true,
                quantity: true,
                total: true,
                card: {
                    select: {
                        id: true,
                        cardNumber: true,
                        cardHolder: true,
                        user: {
                            select: {
                                id:true,
                                userId:true
                            }
                        }

                    }
                },
                productName: true,
                productPrice: true,
                pointsUsed: true,
                createdAt: true,
                status: true,
            }
        });

        const pagination: PaginationSchema = {
            currentPage: pageInt,
            totalPages: Math.ceil(transectionCount / limitInt),
            limit: limitInt,
            totalItems: transectionCount
        }

        return NextResponse.json({
            message: "transaction list fetched successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: {
                transections,
                pagination
            }
        }, { status: 200 });
    } catch (error) {
        console.error("Error fetching transactions:", error);
        return NextResponse.json({
            message: "Internal server error",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}