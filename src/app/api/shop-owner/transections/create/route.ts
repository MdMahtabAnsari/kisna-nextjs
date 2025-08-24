import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt"
import { createTransection } from "@/lib/schema/shop-owner/transection";
import { fromError } from "zod-validation-error";
import { LogType, EntityType, TransactionStatus } from "../../../../../../generated/prisma";
import {TransactionReceiptEmail} from '../../../../../../emails/transection';
import { render } from "@react-email/components";
import { sendEmail } from "@/lib/mail";
import * as React from "react";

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

        if (token.role !== 'SHOP_OWNER') {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }
        const body = await request.json();
        const parsedBody = createTransection.safeParse(body);
        if (!parsedBody.success) {
            return NextResponse.json({
                message: `Invalid request body:${fromError(parsedBody.error).message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: parsedBody.error
            }, { status: 400 });
        }

        const { cart, cardNo } = parsedBody.data;
        const card = await prisma.card.findUnique({
            where: { cardNumber: cardNo },
            select: {
                id: true,
                status: true,
                points: true,
                userId: true,
                shop: {
                    select: {
                        id: true,
                        ownerId: true
                    }
                },
                expiryDate: true,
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

        if (card.shop.ownerId !== token.id) {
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
                    afterChange: expiredCard,
                    description: `Card expired on ${new Date().toISOString()}`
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

        const totalPrice = cart.reduce((acc, item) => acc + (parseFloat(item.price) * item.quantity), 0);
        if (totalPrice > Number(card.points)) {
            return NextResponse.json({
                message: "Insufficient points in card",
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const formatedCart = cart.map(item => {
            return {
                productName: item.name,
                productPrice: Number(item.price),
                quantity: item.quantity,
                pointsUsed: Number(item.price) * item.quantity,
                userId: card.userId,
                status: 'COMPLETED' as TransactionStatus,
                cardId: card.id,
                shopId: card.shop.id,
                total: Number(item.price) * item.quantity
            }
        });
        const bulkTransaction = await prisma.$transaction([
            prisma.transaction.createMany({
                data: formatedCart,
                skipDuplicates:true
            }),
            prisma.card.update({
                where: { id: card.id },
                data: {
                    points: {
                        decrement: totalPrice
                    }
                }
            })
        ]);

        if (!bulkTransaction) {
            return NextResponse.json({
                message: "Transaction failed",
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const lastCreatedTransactions = await prisma.transaction.findMany({
            where: {
                cardId: card.id,
                shopId: card.shop.id
            },
            orderBy: {
                createdAt: 'desc'
            },
            take: formatedCart.length
        });

        const transectionLog = lastCreatedTransactions.map(transection => {
            return {
                logType: 'TRANSACTION' as LogType,
                entityType: 'TRANSACTION' as EntityType,
                entityId: transection.id,
                afterChange: transection,
                description: `Transaction of ₹${transection.total} for ${transection.productName} created by ${token.userId}`,
            }
        });

        await prisma.log.createMany({
            data: transectionLog
        });
         const cardDetails = await prisma.card.findUnique({
                where:{cardNumber:cardNo},
                select:{
                    points:true,
                    user:{
                        select:{
                            email:true,
                            name:true
                        }
                    },
                    shop:{
                        select:{
                            name:true,
                            address:true
                        }
                    }
                }
            });
        if(lastCreatedTransactions.length>0 && cardDetails){
            const formatedTransection = lastCreatedTransactions.map(transection => {
                return {
                    ...transection,
                    pointsUsed: Number(transection.pointsUsed),
                    total: Number(transection.total),
                    productPrice: Number(transection.productPrice)
                };
            });
        const emailHtml = await render(React.createElement(TransactionReceiptEmail, { transactions: formatedTransection, name: cardDetails.user.name, cardNo: cardNo, remainingBalance: Number(cardDetails.points), shopName: cardDetails.shop.name, totalPointsUsed: totalPrice }));
        await sendEmail({
            to:cardDetails.user.email ,
            subject: "Your Transaction Receipt",
            html: emailHtml
        });
    }

        return NextResponse.json({
            message: "Transaction successful",
            status: "success",
            isOperational: true,
            statusCode: 201,
            data: bulkTransaction
        }, { status: 201 });

    } catch (error) {
        console.error("Error creating transaction:", error);
        return NextResponse.json({
            message: "Internal server error",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}