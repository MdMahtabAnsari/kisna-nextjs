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

        const card = await prisma.card.findFirst({
            where: {
                userId:token.id as string,
                status: 'ACTIVE'
            },
            select: {
                id: true,
                cardNumber: true,
                cardHolder: true,
                status: true,
                expiryDate: true,
                userId:true,
                url: true,
                shop:{
                    select:{
                        ownerId: true
                    }
                },
                user: {
                    select: {
                        id: true,
                        userId: true
                    }
                },
                points: true,
                type: true,
            }
        });

        if (!card) {
            return NextResponse.json({
                message: "Card not found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }

        if (card.userId !== token.id) {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }

        return NextResponse.json({
            message: "Card information retrieved successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: card
        }, { status: 200 });

    } catch (error) {
        console.error("Error retrieving card information:", error);
        return NextResponse.json({
            message: "Error retrieving card information",
            status: "error",
            isOperational: true,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}