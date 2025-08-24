import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { fromError } from "zod-validation-error";
import { createCardSchemaShopOwner } from "@/lib/schema/shop-owner/card";
import { customAlphabet } from 'nanoid';
import { cloudinary } from "@/lib/media/cloudinary";
import { toDataURL } from "qrcode";
import {CardCreatedEmail} from '../../../../../../emails/card-create';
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

        const parsedBody = createCardSchemaShopOwner.safeParse(body);
        if (!parsedBody.success) {
            return NextResponse.json({
                message: `Invalid input: ${fromError(parsedBody.error).message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: fromError(parsedBody.error)
            }, { status: 400 });
        }


        const { userId, points, type, cardNo } = parsedBody.data;
        const isCardNoExists = await prisma.card.findUnique({
            where: { cardNumber: cardNo }
        });
        const isShopExists = await prisma.shop.findUnique({
            where: { ownerId: token.id as string }
        });
        if (!isShopExists) {
            return NextResponse.json({
                message: "Shop not found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }
        if (isShopExists.status !== 'RUNNING') {
            return NextResponse.json({
                message: "Shop is not running",
                status: "error",
                isOperational: true,
                statusCode: 409,
                data: null
            }, { status: 409 });
        }
        if (isCardNoExists) {
            return NextResponse.json({
                message: "Card number already exists",
                status: "error",
                isOperational: true,
                statusCode: 409,
                data: null
            }, { status: 409 });
        }
        const haveActiveCard = await prisma.card.findFirst({
            where: {
                userId,
                status: "ACTIVE"
            }
        });
        if (haveActiveCard) {
            if (haveActiveCard.expiryDate < new Date()) {
                const expiredCard = await prisma.card.update({
                    where: { id: haveActiveCard.id },
                    data: { status: 'EXPIRED' }
                });
                await prisma.log.create({
                    data: {
                        logType: 'AUTO_EXPIRE',
                        entityType: 'CARD',
                        entityId: haveActiveCard.id,
                        beforeChange: haveActiveCard,
                        afterChange: expiredCard
                    }
                });
            }
            else {
                return NextResponse.json({
                    message: "User already active card",
                    status: "error",
                    isOperational: true,
                    statusCode: 409,
                    data: null
                }, { status: 409 });
            }
        }
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                name: true,
                role:true
            }
        });
        if (!user) {
            return NextResponse.json({
                message: "User not found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }
        if(user.role !== 'USER') {
            return NextResponse.json({
                message: "User is not a customer",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }
        const cvv = customAlphabet("1234567890", 3)();
        const qrCode = await toDataURL(JSON.stringify({ cardNumber: cardNo }));
        const uploadResult = await cloudinary.uploader.upload(qrCode, {
            folder: 'kisna-card/qr-codes',
            public_id: `qr-code-${userId}-${cardNo}`,
            resource_type: 'image'
        });
        const newCard = await prisma.card.create({
            data: {
                shopId: isShopExists.id,
                userId,
                points: points ? Number(points) : 0,
                type,
                cardNumber: cardNo,
                cardHolder: user.name,
                expiryDate: new Date(Date.now() + 3 * 365 * 24 * 60 * 60 * 1000), // Expires in 3 years
                cvv,
                url: uploadResult.secure_url,
                createdById: token.id as string,
            }
        });

        await prisma.log.create({
            data: {
                entityId: newCard.id,
                entityType: "CARD",
                logType: "CREATE",
                description: `Card ${newCard.cardNumber} created by ${token.userId}`,
                performedById: token.id as string,
                afterChange: newCard
            }
        });
        const cardWithDetails = await prisma.card.findUnique({
                    where: { id: newCard.id },
                    select: {
                        cardNumber: true,
                        user: {
                            select: {
                                name: true,
                                email: true
                            }
                        }
                    }
                });
        
                if (cardWithDetails) {
                    const emailHtml = await render(React.createElement(CardCreatedEmail, { name: cardWithDetails.user.name, cardNo: cardWithDetails.cardNumber }));
                    await sendEmail({
                        to: cardWithDetails.user.email,
                        subject: "Your Kisna-Card has been created",
                        html: emailHtml
                    });
                }

        return NextResponse.json({
            message: "Card created successfully",
            status: "success",
            isOperational: true,
            statusCode: 201,
            data: null
        }, { status: 201 });
    }
    catch (error) {
        console.error("Error creating user:", error);
        return NextResponse.json({
            message: "Failed to create user",
            status: "error",
            isOperational: true,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}