import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { productFilter } from "@/lib/schema/product";
import { fromError } from "zod-validation-error";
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

        const parsedParms = productFilter.safeParse({
            page: pagePrams ? pagePrams : undefined,
            limit: limitPrams ? limitPrams : undefined,
            indentifier: indentifierParams ? indentifierParams : undefined,
        })

        if (!parsedParms.success) {
            return NextResponse.json({
                message: fromError(parsedParms.error).message,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const { page, limit, indentifier } = parsedParms.data;
        const pageInt = page ? parseInt(page) : 1;
        const limitInt = limit ? parseInt(limit) : 10;
        const offset = (pageInt - 1) * limitInt;

        const productCount = await prisma.product.count({
            where: {
                userId: token.id as string,
                isDeleted: false,
                ...(indentifier ? {
                    OR: [
                        { name: { contains: indentifier, mode: 'insensitive' } },
                        { description: { contains: indentifier, mode: 'insensitive' } },
                        { id: { contains: indentifier, mode: 'insensitive' } }
                    ]
                } : {})
            }
        });

        if (productCount === 0) {
            return NextResponse.json({
                message: "No products found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null,
            }, { status: 404 });
        }

        const products = await prisma.product.findMany({
            where: {
                userId: token.id as string,
                isDeleted: false,
                ...(indentifier ? {
                    OR: [
                        { name: { contains: indentifier, mode: 'insensitive' } },
                        { description: { contains: indentifier, mode: 'insensitive' } },
                    ]
                } : {})
            },
            include: {
                media: true,
                pickupAddress: true,
            },
            orderBy: {
                createdAt: 'desc'
            },
            skip: offset,
            take: limitInt,
        });

        const totalPages = Math.ceil(productCount / limitInt);

        const pagination: PaginationSchema = {
            currentPage: pageInt,
            limit: limitInt,
            totalItems: productCount,
            totalPages: totalPages
        }

        return NextResponse.json({
            message: "Products fetched successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: {
                products,
                pagination
            }
        });
    } catch (error) {
        console.error("Error fetching products:", error);
        return NextResponse.json({
            message: "Error fetching products",
            status: "error",
            isOperational: true,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}