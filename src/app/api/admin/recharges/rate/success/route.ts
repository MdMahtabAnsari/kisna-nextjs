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

        if (token.role !== 'ADMIN') {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }
        const totalPayments = await prisma.payment.count();
        const successfulPayments = await prisma.payment.count({
            where: {
                status: 'COMPLETED'
            }
        });

        const successRate = totalPayments > 0 ? (successfulPayments / totalPayments) * 100 : 0;
        return NextResponse.json({
            message: "Payment success rate retrieved successfully",
            status: "success",
            isOperational: true,
            data: {
                successRate: successRate.toFixed(2)
            },
            statusCode: 200
        }, { status: 200 });
    }
    catch (error) {
        console.error("Error retrieving payment success rate:", error);
        return NextResponse.json({
            message: "Error retrieving payment success rate",
            status: "error",
            isOperational: true,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}