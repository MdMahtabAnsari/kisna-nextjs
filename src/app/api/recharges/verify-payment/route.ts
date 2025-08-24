import { NextRequest, NextResponse } from "next/server";
import { verifyPayment } from "@/lib/schema/recharge";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { fromError } from "zod-validation-error";
import { createHmac } from "crypto";
import * as React from "react";
import { sendEmail } from "@/lib/mail";
import { render } from "@react-email/components";
import {RechargeEmail} from '../../../../../emails/recharge';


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

        if (token.role !== 'ADMIN' && token.role !== 'SHOP_OWNER' && token.role !== 'USER') {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }
        const body = await request.json();
        const parsedBody = verifyPayment.safeParse(body);
        if (!parsedBody.success) {
            return NextResponse.json({
                message: `Invalid request data: ${fromError(parsedBody.error).message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }
        const { orderId, paymentId, signature } = parsedBody.data;

        const secretKey = process.env.RAZORPAY_KEY_SECRET;
        if (!secretKey) {
            return NextResponse.json({
                message: "Internal server error: Razorpay secret key not configured",
                status: "error",
                isOperational: false,
                statusCode: 500,
                data: null
            }, { status: 500 });
        }
        const hmac = createHmac('sha256', secretKey);
        hmac.update(`${orderId}|${paymentId}`);
        const generatedSignature = hmac.digest('hex');
        if (generatedSignature !== signature) {
            return NextResponse.json({
                message: "Invalid signature",
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }
        const payment = await prisma.payment.update({
            where: { orderId },
            data: {
                status: "COMPLETED",
                paymentId
            }
        });
        if (!payment) {
            return NextResponse.json({
                message: "Payment not found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }
        const recharge = await prisma.recharge.findUnique({
            where: { id: payment.rechargeId }
        });
        if (!recharge) {
            return NextResponse.json({
                message: "Recharge not found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }
        await prisma.card.update({
            where: { id: recharge.cardId },
            data: {
                points: {
                    increment: recharge.points
                }
            }
        });

        const card = await prisma.card.findUnique({
            where: { id: recharge.cardId },
            select: {
                id: true,
                points: true,
                cardNumber: true,
                user: {
                    select: {
                        email: true,
                        name:true
                    }
                }
            }
        });

        if(card) {
            const html = await render(React.createElement(RechargeEmail, { name: card.user.name, currentBalance: Number(card.points),cardNo:card.cardNumber, pointsAdded: Number(recharge.points), rechargeAmount: Number(payment.amount) }));
            // Send email
            await sendEmail({
                to: card.user.email,
                subject: "Recharge Successful - Points Added to Your Kisna-Card!",
                html
            });
        }
        return NextResponse.json({
            message: "Payment verified successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: payment
        }, { status: 200 });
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
