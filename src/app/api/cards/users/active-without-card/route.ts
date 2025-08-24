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

        if (token.role !== 'ADMIN' && token.role !=='SHOP_OWNER') {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }

        const users = await prisma.user.findMany({
            where: {
                status: 'APPROVED',
                NOT: {
                    card: {
                        some: {
                            status: 'ACTIVE'
                        }
                    }
                },
                role: 'USER'
            },
            select: {
                id: true,
                name: true
            }
        })
        if (users.length == 0) {
            return NextResponse.json({
                message: "No cards found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }

        return NextResponse.json({
            message: "Cards retrieved successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: users
        }, { status: 200 });
    } catch (error) {
        console.error("Error retrieving users:", error);
        return NextResponse.json({
            message: "Internal Server Error",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}