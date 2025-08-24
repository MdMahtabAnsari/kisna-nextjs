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

        if (token.role !== 'USER') {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }
        const lastRecharge = await prisma.payment.findFirst({
            where: {
                status: 'COMPLETED',
                card: {
                    userId: token.id as string
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
        if (!lastRecharge) {
            return NextResponse.json({
                message: "No completed recharges found",
                status: "fail",
                isOperational: true,
                data: null,
                statusCode: 404
            }, { status: 404 });
        }
        return NextResponse.json({
            message: "Last recharge retrieved successfully",
            status: "success",
            isOperational: true,
            data: {
                lastRecharge
            },
            statusCode: 200
        }, { status: 200 });
    }
    catch (error) {
        console.error("Error retrieving total amount:", error);
        return NextResponse.json({
            message: "Error retrieving total amount",
            status: "error",
            isOperational: true,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}