import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { startOfDay, endOfDay, subDays } from 'date-fns'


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
        const todayStart = startOfDay(now);
        const todayEnd = endOfDay(now);
        const lastDayStart = startOfDay(subDays(now, 1));
        const lastDayEnd = endOfDay(subDays(now, 1));
        const totalAmount = await prisma.transaction.aggregate({
            _avg: {
                total: true
            }
        });
        const todayAmount = await prisma.transaction.aggregate({
            where: {
                createdAt: {
                    gte: todayStart,
                    lte: todayEnd
                }
            },
            _avg: {
                total: true
            }
        });
        const lastDayAmount = await prisma.transaction.aggregate({
            where: {
                createdAt: {
                    gte: lastDayStart,
                    lte: lastDayEnd
                }
            },
            _avg: {
                total: true
            }
        });
        const todayTotal = todayAmount._avg.total ? Number(todayAmount._avg.total) : 0;
        const lastDayTotal = lastDayAmount._avg.total ? Number(lastDayAmount._avg.total) : 0;

        const percentageChange = lastDayTotal > 0
            ? ((todayTotal - lastDayTotal) / lastDayTotal) * 100
            : (todayTotal > 0 ? 100 : 0);

        return NextResponse.json({
            message: "Today's transaction amount statistics retrieved successfully",
            status: "success",
            isOperational: true,
            data: {
                totalAmount: totalAmount._avg.total ? Number(totalAmount._avg.total) : 0,
                percentageChange
            },
            statusCode: 200
        }, { status: 200 });

    } catch (error) {
        console.error("Error retrieving transaction statistics:", error);
        return NextResponse.json({
            message: "Internal server error",
            status: "error",
            isOperational: false,
            data: null,
            statusCode: 500
        }, { status: 500 });
    }
}