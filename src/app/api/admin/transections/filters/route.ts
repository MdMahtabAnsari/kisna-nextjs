import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { transectionFilter } from "@/lib/schema/transection";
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
        const statusParams = request.nextUrl.searchParams.get('status');
        const daysParams = request.nextUrl.searchParams.get('days');
        const shopIdParams = request.nextUrl.searchParams.get('shopId');

        const filterBody = {
            identifier: identifierParams ? identifierParams : undefined,
            status: statusParams ? statusParams : undefined,
            days: daysParams ? daysParams : undefined,
            page: pageParams ? pageParams : undefined,
            limit: limitParams ? limitParams : undefined,
            shopId: shopIdParams ? shopIdParams : undefined
        };

        const parsedFilter = transectionFilter.safeParse(filterBody);
        if (!parsedFilter.success) {
            return NextResponse.json({
                message: `Invalid input: ${parsedFilter.error.message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: parsedFilter.error.format()
            }, { status: 400 });
        }

        const { identifier, page, limit, status, days, shopId } = parsedFilter.data;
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

        const transectionCount = await prisma.transaction.count({
            where: {
                ...dayFilter,
                ...(shopId && { shopId: shopId }),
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
                        },
                        {
                            id: { contains: identifier, mode: 'insensitive' }
                        }
                    ]
                }),
                ...(status && { status: status })
            }
        });
        if (transectionCount === 0) {
            return NextResponse.json({
                message: "No transactions found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }



        const transections = await prisma.transaction.findMany({
            where: {
                ...dayFilter,
                ...(shopId && { shopId: shopId }),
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
                        },
                        {
                            id: { contains: identifier, mode: 'insensitive' }
                        }
                    ]
                }),
                ...(status && { status: status })
            },
            skip: (pageInt - 1) * limitInt,
            take: limitInt,
            orderBy: {
                createdAt: 'desc'
            },
            select: {
                id: true,
                productName: true,
                productPrice: true,
                pointsUsed: true,
                createdAt: true,
                status: true,
                quantity: true,
                card: {
                    select: {
                        id: true,
                        cardNumber: true,
                        cardHolder: true,
                        user: {
                            select: {
                                id: true,
                                userId: true
                            }
                        }
                    }
                },
                shop: {
                    select: {
                        id: true,
                        name: true
                    }
                }
            }
        });

        const totalPages = Math.ceil(transectionCount / limitInt);

        const pagination: PaginationSchema = {
            currentPage: pageInt,
            limit: limitInt,
            totalItems: transectionCount,
            totalPages: totalPages
        }

        return NextResponse.json({
            message: "Transections fetched successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: {
                transections,
                pagination
            }
        });
    } catch (error) {
        console.error("Error fetching transections:", error);
        return NextResponse.json({
            message: "Internal server error",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}
