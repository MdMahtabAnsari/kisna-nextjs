import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";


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

        if (token.role !== 'SHOP_OWNER') {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }
        const shop = await prisma.shop.findFirst({
            where:{
                ownerId: token.id as string
            },
            select: {
                id: true,
                status: true
            }
        });

        if (!shop) {
            return NextResponse.json({
                message: "Shop not found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }

        return NextResponse.json({
            message: "Shop status retrieved successfully",
            status: "success",
            isOperational: true,
            data: {
                id: shop.id,
                status: shop.status
            },
            statusCode: 200
        }, { status: 200 });
    } catch (error) {
        console.error("Error retrieving shop status:", error);
        return NextResponse.json({
            message: "Error retrieving shop status",
            status: "error",
            isOperational: true,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}