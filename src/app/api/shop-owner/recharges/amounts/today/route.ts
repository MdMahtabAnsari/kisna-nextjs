import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { startOfToday, endOfDay } from 'date-fns'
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
        const now = new Date();
        const todayStart = startOfToday();
        const todayEnd = endOfDay(now);
        const totalAmount = await prisma.payment.aggregate({
            where: {
                status: 'COMPLETED',
                createdAt: {
                    gte: todayStart,
                    lt: todayEnd
                },
                recharge:{
                    rechargeById: token.id as string
                }
            },
            _sum: {
                amount: true
            },
        });
        return NextResponse.json({
            message: "Total amount retrieved successfully",
            status: "success",
            isOperational: true,
            data: {
                totalAmount: Number(totalAmount._sum.amount).toFixed(2)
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