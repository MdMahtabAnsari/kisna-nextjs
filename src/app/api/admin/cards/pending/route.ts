import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { cardPendingSchema } from "@/lib/schema/card";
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
        const identifierParams = request.nextUrl.searchParams.get('identifier');
        const pageParams = request.nextUrl.searchParams.get('page');
        const limitParams = request.nextUrl.searchParams.get('limit');

        const filterBody = {
            identifier: identifierParams ? identifierParams : undefined,
            page: pageParams ? pageParams : undefined,
            limit: limitParams ? limitParams : undefined
        };

        const parsedFilter = cardPendingSchema.safeParse(filterBody);
        if (!parsedFilter.success) {
            return NextResponse.json({
                message: `Invalid filter parameters: ${parsedFilter.error.message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data:null
            }, { status: 400 });
        }
        const { identifier, page, limit } = parsedFilter.data;

        const pageInt = page ? parseInt(page) : 1;
        const limitInt = limit ? parseInt(limit) : 10;
        const totalCards = await prisma.card.count({
            where: {
                OR: [
                    {
                        cardNumber: {
                            contains: identifier,
                            mode: 'insensitive'
                        }
                    },
                    {
                        cardHolder: {
                            contains: identifier,
                            mode: 'insensitive'
                        }
                    },
                    {
                        user: {
                            userId:{
                                contains: identifier,
                                mode: 'insensitive'
                            }
                        }
                    },
                    {
                        user: {
                            name: {
                                contains: identifier,
                                mode: 'insensitive'
                            }
                        }
                    }
                ],
                status: 'PENDING'
            },
        })
        if (totalCards === 0) {
            return NextResponse.json({
                message: "No cards found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }
        const cards = await prisma.card.findMany({
            where: {
                OR: [
                    {
                        cardNumber: {
                            contains: identifier,
                            mode: 'insensitive'
                        }
                    },
                    {
                        cardHolder: {
                            contains: identifier,
                            mode: 'insensitive'
                        }
                    },
                    {
                        user: {
                            userId: {
                                contains: identifier,
                                mode: 'insensitive'
                            }
                        }
                    },
                    {
                        user: {
                            name: {
                                contains: identifier,
                                mode: 'insensitive'
                            }
                        }
                    }
                ],
                status:"PENDING"
            },
            skip: (pageInt - 1) * limitInt,
            take: limitInt,
            orderBy:{
                createdAt: 'desc'
            },
            select: {
                id: true,
                cardNumber: true,
                createdAt: true,
                user: {
                    select: {
                        name: true,
                        phone: true,
                        aadhaarNumber: true,
                        userId:true,
                        email: true,
                        documents: {
                            select: {
                                id: true,
                                type: true,
                                url: true
                            }
                        }
                    }
                }
            }
        })

        const totalPages = Math.ceil(totalCards / limitInt);

        const pagination: PaginationSchema = {
            currentPage: pageInt,
            limit: limitInt,
            totalPages: totalPages,
            totalItems: totalCards
        };

        return NextResponse.json({
            message: "Pending cards retrieved successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: {
                cards: cards,
                pagination: pagination
            }
        }, { status: 200 });

    } catch (error) {
        console.error("Error retrieving pending cards:", error);
        return NextResponse.json({
            message: "Internal server error",
            status: "error",
            isOperational: false,
            data: null,
            statusCode: 500
        }, { status: 500 });
    }
}