import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import {startOfWeek,endOfWeek } from 'date-fns'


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

        if (token.role !== 'USER') {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }
        const totalTransections = await prisma.transaction.count({
            where: {
                userId: token.id as string
            }
        });
        const thisWeekTransection = await prisma.transaction.count({
            where: {
                userId: token.id as string,
                createdAt: {
                    gte: startOfWeek(new Date()),
                    lte: endOfWeek(new Date())
                }
            }
        });
        return NextResponse.json({
            message: "Total transactions retrieved successfully",
            status: "success",
            isOperational: true,
            data: {
                totalTransections,
                thisWeekTransection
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