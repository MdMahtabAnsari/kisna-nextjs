import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { shopFilter } from "@/lib/schema/shop";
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
        const parsedFilter = shopFilter.safeParse(filterBody);
        if (!parsedFilter.success) {
            return NextResponse.json({
                message: `Invalid identifier: ${parsedFilter.error.message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const { identifier, page, limit } = parsedFilter.data;
        const pageInt = page ? parseInt(page) : 1;
        const limitInt = limit ? parseInt(limit) : 10;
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
            return NextResponse.json({
                message: "No shops found",
                status: "success",
                isOperational: true,
                data: null,
                statusCode: 200
            }, { status: 200 });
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
            orderBy:{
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
        })
        const totalPages = Math.ceil(totalShops / limitInt);
        const pagination: PaginationSchema = {
            totalItems: totalShops,
            currentPage: pageInt,
            totalPages: totalPages,
            limit: limitInt
        };
        return NextResponse.json({
            message: "Shops retrieved successfully",
            status: "success",
            isOperational: true,
            data: {
                shops,
                pagination
            },
            statusCode: 200
        }, { status: 200 });
    } catch (error) {
        console.log("Error retrieving shops:", error);
        return NextResponse.json({
            message: "Error retrieving shops",
            status: "error",
            isOperational: true,
            data: null,
            statusCode: 500
        }, { status: 500 });
    }
}
