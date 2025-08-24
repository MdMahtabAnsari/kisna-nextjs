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
        const totalPoints = await prisma.recharge.aggregate({
            where: {
                payment: {
                    status: 'COMPLETED',
                    rechargeId: token.id as string,
                }
            },
            _sum: {
                points: true
            },
        });
        return NextResponse.json({
            message: "Total points retrieved successfully",
            status: "success",
            isOperational: true,
            data: {
                totalPoints: Number(totalPoints._sum.points).toFixed(2)
            },
            statusCode: 200
        }, { status: 200 });
    }
    catch (error) {
        console.error("Error retrieving total points:", error);
        return NextResponse.json({
            message: "Error retrieving total points",
            status: "error",
            isOperational: true,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}