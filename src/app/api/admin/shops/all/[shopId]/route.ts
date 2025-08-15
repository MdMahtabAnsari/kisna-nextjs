import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { idObj } from "@/lib/schema/common";
import {fromError} from "zod-validation-error"

export async function GET(request: NextRequest,{params}:{params: Promise<{ shopId: string }> }): Promise<NextResponse<ApiResponseSchema>> {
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

        const { shopId } = await params;
        const parsedShopId = idObj.safeParse({
            id: shopId
        });
        if (!parsedShopId.success) {
            return NextResponse.json({
                message: `Invalid input: ${fromError(parsedShopId.error)}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const shop = await prisma.shop.findFirst({
            where: {
                id: parsedShopId.data.id
            },
            select: {
                id: true,
                name: true,
            }
        })
        return NextResponse.json({
            message: "Shop retrieved successfully",
            status: "success",
            isOperational: true,
            data: {
                shop,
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
