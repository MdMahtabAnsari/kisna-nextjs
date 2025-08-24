import { NextRequest, NextResponse } from "next/server";
import { createPayment } from "@/lib/schema/recharge";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { fromError } from "zod-validation-error";
import { razorpay } from "@/lib/payment/razorpay";

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponseSchema>> {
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
        const body = await request.json();
        const parsedBody = createPayment.safeParse(body);
        if (!parsedBody.success) {
            return NextResponse.json({
                message: `Invalid request data: ${fromError(parsedBody.error).message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }
        const { cardNo, amount } = parsedBody.data;

        const card = await prisma.card.findUnique({
            where: { cardNumber: cardNo },
            select: {
                id: true,
                cardNumber: true,
                cardHolder: true,
                type: true,
                status: true,
                expiryDate: true,
                userId: true,
                shop:{
                    select:{
                        id:true,
                        ownerId: true
                    }
                },
                user: {
                    select: {
                        id: true,
                        email: true,
                        phone: true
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
        if(card.userId !== token.id) {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }
        if (card.status !== 'ACTIVE') {
            return NextResponse.json({
                message: "Card is not active",
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }
        if (card.expiryDate < new Date()) {
            const expiredCard = await prisma.card.update({
                where: { id: card.id },
                data: { status: 'EXPIRED' }
            });
            await prisma.log.create({
                data: {
                    logType: 'AUTO_EXPIRE',
                    entityType: 'CARD',
                    entityId: card.id,
                    beforeChange: card,
                    afterChange: expiredCard
                }
            });
            return NextResponse.json({
                message: "Card is expired",
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const createOrder = await razorpay.orders.create({
            amount: amount * 100, // Convert to paise
            currency: "INR",
            receipt: `receipt_${card.cardNumber}_${Date.now()}`,
            notes: {
                cardNo: card.cardNumber,
                name: card.cardHolder,
                email: card.user.email,
                phone: card.user.phone,
                product: "Recharge"
            }
        });

        if (!createOrder) {
            return NextResponse.json({
                message: "Failed to create order",
                status: "error",
                isOperational: true,
                statusCode: 500,
                data: null
            }, { status: 500 });
        }

        const exchangeRate = await prisma.rechargeExchangeRate.findUnique({
            where: { cardType: card.type }
        });
        if (!exchangeRate) {
            return NextResponse.json({
                message: "Exchange rate not found for card type",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }
        const totalPoints = Number(amount) * (Number(exchangeRate.points) / Number(exchangeRate.amount));

        const rechargeRecord = await prisma.recharge.create({
            data: {
                cardId: card.id,
                points: totalPoints,
                rechargeById: token.id as string,
                shopId: card.shop.id
            }
        });

        if (!rechargeRecord) {
            return NextResponse.json({
                message: "Failed to create recharge",
                status: "error",
                isOperational: true,
                statusCode: 500,
                data: null
            }, { status: 500 });
        }

        const paymentRecord = await prisma.payment.create({
            data: {
                orderId: createOrder.id,
                rechargeId: rechargeRecord.id,
                amount: amount,
                cardId: card.id,
            }
        });

        if (!paymentRecord) {
            return NextResponse.json({
                message: "Failed to create payment",
                status: "error",
                isOperational: true,
                statusCode: 500,
                data: null
            }, { status: 500 });
        }

        await prisma.log.createMany({
            data: [
                {
                    entityId: rechargeRecord.id,
                    entityType: "RECHARGE",
                    logType: "RECHARGE",
                    description: `Recharge ${rechargeRecord.id} created by ${token.userId}`,
                    performedById: token.id as string,
                    afterChange: card
                },{
                    entityId: paymentRecord.id,
                    entityType: "PAYMENT",
                    logType: "CREATE",
                    description: `Payment ${paymentRecord.id} created by ${token.userId}`,
                    performedById: token.id as string,
                    afterChange: paymentRecord
                }
            ]
        })

        return NextResponse.json({
            message: "Payment created successfully",
            status: "success",
            isOperational: true,
            statusCode: 201,
            data: createOrder
        }, { status: 201 });
    } catch (error) {
        console.error("Error creating payment:", error);
        return NextResponse.json({
            message: "Internal server error",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}
