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

        if (token.role !== 'ADMIN') {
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
        const totalRevenue = await prisma.transaction.aggregate({
            where: {
                status: 'COMPLETED',
                createdAt: {
                    gte: todayStart,
                    lt: todayEnd
                }
            },
            _sum: {
                productPrice: true
            }
        });
        return NextResponse.json({
            message: "Today's revenue statistics retrieved successfully",
            status: "success",
            isOperational: true,
            data: {
                totalRevenue: totalRevenue._sum.productPrice? Number(totalRevenue._sum.productPrice) : 0
            },
            statusCode: 200
        }, { status: 200 });
    } catch (error) {
        console.error("Error retrieving revenue statistics:", error);
        return NextResponse.json({
            message: "Internal server error",
            status: "error",
            isOperational: false,
            data: null,
            statusCode: 500
        }, { status: 500 });
    }
}