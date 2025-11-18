import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { fromError } from "zod-validation-error";
import { productWithPageLimitParams } from "@/lib/schema/product";
import { PaginationSchema } from "@/lib/schema/page";

export async function GET(request: NextRequest,): Promise<NextResponse<ApiResponseSchema>> {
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
        const pageParams = request.nextUrl.searchParams.get('page')
        const limitParams = request.nextUrl.searchParams.get('limit')
        const productIdParams = request.nextUrl.searchParams.get('productId')
        const parsedParams = productWithPageLimitParams.safeParse({
            page: pageParams ? pageParams : undefined,
            limit: limitParams ? limitParams : undefined,
            productId: productIdParams ? productIdParams : undefined,
        });
        if (!parsedParams.success) {
            return NextResponse.json({
                message: `Invalid query parameters: ${fromError(parsedParams.error).message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }
        const { page, limit, productId } = parsedParams.data;

        const negotiationCount = await prisma.negotiationPrice.count({
            where: {
                product: {
                    id: productId,
                    userId: token.id as string,
                    isDeleted: false,
                }
            }
        });

        if (negotiationCount === 0) {
            return NextResponse.json({
                message: "No negotiations found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }
        const pageInt = parseInt(page);
        const limitInt = parseInt(limit);
        const offset = (pageInt - 1) * limitInt;
        const negotiations = await prisma.negotiationPrice.findMany({
            where: {
                product: {
                    id: productId,
                    userId: token.id as string,
                    isDeleted: false,
                }
            },
            include: {
                user: { omit: { password: true } },
            },
            skip: offset,
            take: limitInt,
            orderBy: {
                createdAt: 'desc',
            }
        });
        const totalPages = Math.ceil(negotiationCount / limitInt);
        const pagination: PaginationSchema = {
            totalItems: negotiationCount,
            totalPages: totalPages,
            currentPage: pageInt,
            limit: limitInt,
        }

        return NextResponse.json({
            message: "Negotiations fetched successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: {
                negotiations,
                pagination,
            }
        }, { status: 200 });
    }
    catch (error) {
        console.error("Error fetching negotiations:", error);
        return NextResponse.json({
            message: "Error fetching negotiations",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}