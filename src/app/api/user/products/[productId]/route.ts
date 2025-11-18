import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { fromError } from "zod-validation-error";
import { idObj } from "@/lib/schema/common";

export async function GET(request: NextRequest, { params }: { params: Promise<{ productId: string }> }): Promise<NextResponse<ApiResponseSchema>> {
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

        const { productId } = await params;
        const parsedProductId = idObj.safeParse({ id: productId });
        if (!parsedProductId.success) {
            return NextResponse.json({
                message: `Invalid product ID: ${fromError(parsedProductId.error).message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const product = await prisma.product.findUnique({
            where: {
                id: parsedProductId.data.id,
                userId: token.id as string,
                isDeleted: false
            },
            include: {
                media: true,
                pickupAddress: true,
            }
        });
        if (!product) {
            return NextResponse.json({
                message: "Product not found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }

        return NextResponse.json({
            message: "Product fetched successfully",
            status: "success",
            data: product,
            statusCode: 200,
            isOperational: true
        }, { status: 200 });
    } catch (error) {
        console.error("Error fetching product:", error);
        return NextResponse.json({
            message: "Failed to fetch product",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}
