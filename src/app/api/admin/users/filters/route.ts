import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { userFilter } from "@/lib/schema/user";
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
        const statusParams = request.nextUrl.searchParams.get('status');
        const roleParams = request.nextUrl.searchParams.get('role');
        const pageParams = request.nextUrl.searchParams.get('page');
        const limitParams = request.nextUrl.searchParams.get('limit');

        const filterBody = {
            identifier: identifierParams ? identifierParams : undefined,
            status: statusParams ? statusParams : undefined,
            role: roleParams ? roleParams : undefined,
            page: pageParams ? pageParams : undefined,
            limit: limitParams ? limitParams : undefined
        };

        const parsedFilter = userFilter.safeParse(filterBody);
        if (!parsedFilter.success) {
            return NextResponse.json({
                message: `Invalid filter parameters: ${parsedFilter.error.message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }
        const { identifier, role, status, page, limit } = parsedFilter.data;

        const pageInt = page ? parseInt(page) : 1;
        const limitInt = limit ? parseInt(limit) : 10;
        const totalUsers = await prisma.user.count({
            where: {
                NOT: {
                    id: token.id as string
                },
                // Only add OR clause if identifier exists
                ...(identifier && {
                    OR: [
                        {
                            email: {
                                contains: identifier,
                                mode: 'insensitive'
                            }
                        },
                        {
                            name: {
                                contains: identifier,
                                mode: 'insensitive'
                            }
                        },
                        {
                            userId: {
                                contains: identifier,
                                mode: 'insensitive'
                            }
                        },
                        {
                            phone: {
                                contains: identifier,
                                mode: 'insensitive'
                            }
                        },
                        {
                            aadhaarNumber: {
                                contains: identifier,
                                mode: 'insensitive'
                            }
                        }
                    ]
                }),
                status: status,
                role: role
            }
        })
        if (totalUsers === 0) {
            return NextResponse.json({
                message: "No users found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }
        const users = await prisma.user.findMany({
            where: {
                NOT: {
                    id: token.id as string
                },
                ...(identifier && {
                    OR: [
                        {
                            email: {
                                contains: identifier,
                                mode: 'insensitive'
                            }
                        },
                        {
                            name: {
                                contains: identifier,
                                mode: 'insensitive'
                            }
                        },
                        {
                            userId: {
                                contains: identifier,
                                mode: 'insensitive'
                            }
                        },
                        {
                            phone: {
                                contains: identifier,
                                mode: 'insensitive'
                            }
                        },
                        {
                            aadhaarNumber: {
                                contains: identifier,
                                mode: 'insensitive'
                            }
                        }
                    ]
                }),
                status: status,
                role: role
            },
            orderBy:{
                createdAt: 'desc'
            },
            skip: (pageInt - 1) * limitInt,
            take: limitInt,
            select: {
                id: true,
                userId: true,
                email: true,
                name: true,
                role: true,
                status: true,
                createdAt: true,
            }
        })

        const totalPages = Math.ceil(totalUsers / limitInt);

        const pagination: PaginationSchema = {
            currentPage: pageInt,
            limit: limitInt,
            totalPages: totalPages,
            totalItems: totalUsers
        };

        return NextResponse.json({
            message: "Users fetched successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: {
                users,
                pagination
            }
        })
    } catch (error) {
        console.error("Error fetching users:", error);
        return NextResponse.json({
            message: "Error fetching users",
            status: "error",
            isOperational: true,
            statusCode: 500,
            data: null
        })
    }
}
