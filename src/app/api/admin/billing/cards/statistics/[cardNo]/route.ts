import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { cardNoObj } from "@/lib/schema/card";
import { fromError } from "zod-validation-error";


export async function GET(request: NextRequest, { params }: { params: Promise<{ cardNo: string }> }): Promise<NextResponse<ApiResponseSchema>> {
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
        const { cardNo } = await params;
        const parsedCardNo = cardNoObj.safeParse({ cardNo });
        if (!parsedCardNo.success) {
            return NextResponse.json({
                message: `Invalid card number: ${fromError(parsedCardNo.error).message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const card = await prisma.card.findUnique({
            where: {
                cardNumber: parsedCardNo.data.cardNo
            },
            select: {
                id: true,
                cardNumber: true,
                points: true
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

        const totalPointsSpent = await prisma.transaction.aggregate({
            where: {
                cardId: card.id,
                status: 'COMPLETED'
            },
            _sum: {
                pointsUsed: true
            }
        });

        const totalRecharges = await prisma.payment.aggregate({
            where: {
                cardId: card.id,
                status: 'COMPLETED'
            },
            _sum: {
                amount: true
            }
        });

        return NextResponse.json({
            message: "Card information retrieved successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: {
                ...card,
                totalPointsSpent: totalPointsSpent._sum.pointsUsed || 0,
                totalRecharges: totalRecharges._sum.amount || 0
            }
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