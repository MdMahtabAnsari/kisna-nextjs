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
        if (token.role !== 'USER') {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }

        const pickupAddress = await prisma.pickupAddress.findMany({
            where: {
                userId: token.id as string,
                isDeleted: false
            },
        });

        if (pickupAddress.length == 0) {
            return NextResponse.json({
                message: "Pickup address not found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }

        return NextResponse.json({
            message: "Pickup address retrieved successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: pickupAddress
        }, { status: 200 });

    } catch (error) {
        console.error("Error retrieving pickup address:", error);
        return NextResponse.json({
            message: "Error retrieving pickup address",
            status: "error",
            isOperational: true,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}