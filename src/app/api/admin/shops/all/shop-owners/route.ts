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

        if (token.role !== 'ADMIN') {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }

        const users = await prisma.user.findMany({
            where:{
                role:"SHOP_OWNER",
                status:"APPROVED",
                shop:null
            },
            select: {
                id: true,
                name: true,
            }
        })
        return NextResponse.json({
            message: "Shops retrieved successfully",
            status: "success",
            isOperational: true,
            data: {
                users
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
