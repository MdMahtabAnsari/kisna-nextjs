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
        const totalRevenue = await prisma.transaction.aggregate({
            where: {
                status: 'COMPLETED'
            },
            _sum: {
                productPrice: true
            }
        });
        const todayRevenue = await prisma.transaction.aggregate({
            where: {
                status: 'COMPLETED',
                createdAt: {
                    gte: todayStart,
                    lte: todayEnd
                }
            },
            _sum: {
                productPrice: true
            }
        });
        const lastDayRevenue = await prisma.transaction.aggregate({
            where: {
                status: 'COMPLETED',
                createdAt: {
                    gte: lastDayStart,
                    lte: lastDayEnd
                }
            },
            _sum: {
                productPrice: true
            }
        });
        const todayProductPrice = todayRevenue._sum.productPrice ? Number(todayRevenue._sum.productPrice) : 0;
        const lastDayProductPrice = lastDayRevenue._sum.productPrice ? Number(lastDayRevenue._sum.productPrice) : 0;

        const percentageChange = lastDayProductPrice > 0
            ? ((todayProductPrice - lastDayProductPrice) / lastDayProductPrice) * 100
            : (todayProductPrice > 0 ? 100 : 0);

        return NextResponse.json({
            message: "Revenue statistics retrieved successfully",
            status: "success",
            isOperational: true,
            data: {
                totalRevenue: totalRevenue._sum.productPrice ? Number(totalRevenue._sum.productPrice) : 0,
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