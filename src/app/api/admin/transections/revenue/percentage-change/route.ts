import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { startOfMonth, subMonths, endOfMonth } from 'date-fns'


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
        const thisMonthStart = startOfMonth(now);
        const lastMonthStart = startOfMonth(subMonths(now, 1));
        const lastMonthEnd = endOfMonth(subMonths(now, 1));

        const totalRevenue = await prisma.transaction.aggregate({
            where: {
                status: 'COMPLETED'
            },
            _sum: {
                productPrice: true
            }
        });

        const thisMonthRevenue = await prisma.transaction.aggregate({
            where: {
                status: 'COMPLETED',
                createdAt: {
                    gte: thisMonthStart,
                    lt: now
                }
            },
            _sum: {
                productPrice: true
            }
        });
        const lastMonthRevenue = await prisma.transaction.aggregate({
            where: {
                status: 'COMPLETED',
                createdAt: {
                    gte: lastMonthStart,
                    lte: lastMonthEnd
                }
            },
            _sum: {
                productPrice: true
            }
        });
        const lastMonthProductPrice = lastMonthRevenue._sum.productPrice ? Number(lastMonthRevenue._sum.productPrice) : 0;
        const thisMonthProductPrice = thisMonthRevenue._sum.productPrice ? Number(thisMonthRevenue._sum.productPrice) : 0;

        const percentageChange = lastMonthProductPrice > 0
            ? ((thisMonthProductPrice - lastMonthProductPrice) / lastMonthProductPrice) * 100
            : (thisMonthProductPrice > 0 ? 100 : 0);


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