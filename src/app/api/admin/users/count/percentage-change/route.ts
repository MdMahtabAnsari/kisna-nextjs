import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { startOfMonth, subMonths, endOfMonth } from 'date-fns'


export async function GET(request: NextRequest) :Promise<NextResponse<ApiResponseSchema>>{
    try{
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
        const thisMonthStart = startOfMonth(now);
        const lastMonthStart = startOfMonth(subMonths(now, 1));
        const lastMonthEnd = endOfMonth(subMonths(now, 1));

        const totalUsers = await prisma.user.count();
        const thisMonthUsers = await prisma.user.count({
            where: {
                createdAt: {
                    gte: thisMonthStart,
                    lt: now
                }
            }
        });
        const lastMonthUsers = await prisma.user.count({
            where: {
                createdAt: {
                    gte: lastMonthStart,
                    lte: lastMonthEnd
                }
            }
        });
        const percentageChange = lastMonthUsers > 0
            ? ((thisMonthUsers - lastMonthUsers) / lastMonthUsers) * 100
            : (thisMonthUsers > 0 ? 100 : 0);

        return NextResponse.json({
            message: "User statistics retrieved successfully",
            status: "success",
            isOperational: true,
            data: {
                totalUsers,
                percentageChange
            },
            statusCode: 200
        }, { status: 200 });
    }catch (error) {
        console.error("Error retrieving user statistics:", error);
        return NextResponse.json({
            message: "Internal server error",
            status: "error",
            isOperational: false,
            data: null,
            statusCode: 500
        }, { status: 500 });
    }
}