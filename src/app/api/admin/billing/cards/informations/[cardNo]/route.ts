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
                cardHolder: true,
                status: true,
                user: {
                    select: {
                        id: true,
                        userId: true
                    }
                }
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

        const lastTransection = await prisma.transaction.findFirst({
            where: {
                cardId: card.id
            },
            orderBy: {
                createdAt: 'desc'
            },
            select: {
                createdAt: true
            }
        });

        const lastRecharge = await prisma.recharge.findFirst({
            where: {
                cardId: card.id
            },
            orderBy: {
                createdAt: 'desc'
            },
            select: {
                createdAt: true
            }
        });

        let lastActivity = null;
        if (lastTransection && lastRecharge) {
            lastActivity = lastTransection.createdAt > lastRecharge.createdAt
                ? lastTransection.createdAt
                : lastRecharge.createdAt;
        } else if (lastTransection) {
            lastActivity = lastTransection.createdAt;
        } else if (lastRecharge) {
            lastActivity = lastRecharge.createdAt;
        }

        return NextResponse.json({
            message: "Card information retrieved successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: {
                ...card,
                lastActivity: lastActivity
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