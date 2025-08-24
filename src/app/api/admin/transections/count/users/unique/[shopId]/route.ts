import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { idObj } from "@/lib/schema/common";
import { fromError } from "zod-validation-error";
import { startOfDay, endOfDay, subDays } from 'date-fns';


export async function GET(request: NextRequest, { params }: { params: Promise<{ shopId: string }> }): Promise<NextResponse<ApiResponseSchema>> {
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
        const { shopId } = await params;
        const parsedShopId = idObj.safeParse({ id: shopId });
        if (!parsedShopId.success) {
            return NextResponse.json({
                message: `Invalid shop ID: ${fromError(parsedShopId.error).message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const totalUniqueUsers = await prisma.transaction.findMany({
            where: {
                shopId: parsedShopId.data.id
            },
            select: {
                userId: true
            },
            distinct: ['userId']
        });
        const now = new Date();
        const todayStart = startOfDay(now);
        const todayEnd = endOfDay(now);
        const lastDayStart = startOfDay(subDays(now, 1));
        const lastDayEnd = endOfDay(subDays(now, 1));

        const todayUniqueUsers = await prisma.transaction.findMany({
            where: {
                shopId: parsedShopId.data.id,
                createdAt: {
                    gte: todayStart,
                    lte: todayEnd
                }
            },
            select: {
                userId: true
            },
            distinct: ['userId']
        });

        const lastDayUniqueUsers = await prisma.transaction.findMany({
            where: {
                shopId: parsedShopId.data.id,
                createdAt: {
                    gte: lastDayStart,
                    lte: lastDayEnd
                }
            },
            select: {
                userId: true
            },
            distinct: ['userId']
        });
        const todayUniqueUsersCount = todayUniqueUsers.length;
        const lastDayUniqueUsersCount = lastDayUniqueUsers.length;
        const percentageChange = lastDayUniqueUsersCount > 0
            ? ((todayUniqueUsersCount - lastDayUniqueUsersCount) / lastDayUniqueUsersCount) * 100
            : (todayUniqueUsersCount > 0 ? 100 : 0);

        return NextResponse.json({
            message: "Unique users count retrieved successfully",
            status: "success",
            isOperational: true,
            data: {
                totalUniqueUsers: totalUniqueUsers.length,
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