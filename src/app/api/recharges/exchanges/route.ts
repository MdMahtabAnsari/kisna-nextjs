import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { cardTypeObj } from "@/lib/schema/card";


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

        if (token.role !== 'ADMIN' && token.role !== 'USER' && token.role !== 'SHOP_OWNER') {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }

        const cardTypeParams = request.nextUrl.searchParams.get('type');


        const parsedFilter = cardTypeObj.safeParse({ type: cardTypeParams });
        if (!parsedFilter.success) {
            return NextResponse.json({
                message: `Invalid filter parameters: ${parsedFilter.error.message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }
        const { type } = parsedFilter.data;

        const rate = await prisma.rechargeExchangeRate.findFirst({
            where: {
                cardType: type
            },
            select: {
                id: true,
                points: true,
                amount: true
            }
        });
        if (!rate) {
            return NextResponse.json({
                message: "No exchange rate found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }
        return NextResponse.json({
            message: "Exchange rate retrieved successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: rate
        }, { status: 200 });

    } catch (error) {
        console.error("Error retrieving exchange rate:", error);
        return NextResponse.json({
            message: "Internal server error",
            status: "error",
            isOperational: false,
            data: null,
            statusCode: 500
        }, { status: 500 });
    }
}