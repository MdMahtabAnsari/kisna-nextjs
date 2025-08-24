import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { startOfDay, endOfDay, subDays } from "date-fns";
import { idObj } from "@/lib/schema/common";
import { fromError } from "zod-validation-error";

export async function GET(request: NextRequest, { params }: { params: Promise<{ shopId: string }> }): Promise<NextResponse<ApiResponseSchema>> {
    try {
        const token = await getToken({
            req: request,
            secret: process.env.NEXTAUTH_SECRET,
        });
        if (!token) {
            return NextResponse.json(
                {
                    message: "Unauthorized",
                    status: "error",
                    isOperational: true,
                    statusCode: 401,
                    data: null,
                },
                { status: 401 }
            );
        }

        if (token.role !== "ADMIN") {
            return NextResponse.json(
                {
                    message: "Forbidden",
                    status: "error",
                    isOperational: true,
                    statusCode: 403,
                    data: null,
                },
                { status: 403 }
            );
        }
        const { shopId } = await params;
        const parsedShopId = idObj.safeParse({ id: shopId });
        if (!parsedShopId.success) {
            return NextResponse.json(
                {
                    message: `Invalid shop ID: ${fromError(parsedShopId.error).message}`,
                    status: "error",
                    isOperational: true,
                    statusCode: 400,
                    data: null,
                },
                { status: 400 }
            );
        }
        const now = new Date();
        const todayStart = startOfDay(now);
        const todayEnd = endOfDay(now);
        const lastDayStart = startOfDay(subDays(now, 1));
        const lastDayEnd = endOfDay(subDays(now, 1));
        const totalTransections = await prisma.transaction.count({
            where: {
                shopId: parsedShopId.data.id,
            },
        });
        const todayTransactions = await prisma.transaction.count({
            where: {
                shopId: parsedShopId.data.id,
                createdAt: {
                    gte: todayStart,
                    lt: todayEnd,
                },
            },
        });
        const lastDayTransections = await prisma.transaction.count({
            where: {
                shopId: parsedShopId.data.id,
                createdAt: {
                    gte: lastDayStart,
                    lt: lastDayEnd,
                },
            },
        });
        const percentageChange =
            lastDayTransections > 0
                ? ((todayTransactions - lastDayTransections) / lastDayTransections) *
                100
                : todayTransactions > 0
                    ? 100
                    : 0;
        return NextResponse.json(
            {
                message: "Today's transaction count retrieved successfully",
                status: "success",
                isOperational: true,
                data: {
                    totalTransections,
                    percentageChange,
                },
                statusCode: 200,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error retrieving transaction statistics:", error);
        return NextResponse.json(
            {
                message: "Internal server error",
                status: "error",
                isOperational: false,
                data: null,
                statusCode: 500,
            },
            { status: 500 }
        );
    }
}
