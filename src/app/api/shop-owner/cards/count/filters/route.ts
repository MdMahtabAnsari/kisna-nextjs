import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { cardStatusFilter } from "@/lib/schema/card";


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
        const statusParams = request.nextUrl.searchParams.get('status');
        const paramsBody = {
            status: statusParams ? statusParams : undefined
        };

        const parsedFilter = cardStatusFilter.safeParse(paramsBody);

        if (!parsedFilter.success) {
            return NextResponse.json({
                message: `Invalid Input: ${parsedFilter.error.message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const { status } = parsedFilter.data;

        const totalCards = await prisma.card.count({
            where: {
                status: status,
                shop:{
                    ownerId: token.id as string
                }
            }
        });

        return NextResponse.json({
            message: "Success",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: {
                totalCards
            }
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