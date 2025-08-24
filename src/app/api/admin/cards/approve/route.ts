import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { idObj } from "@/lib/schema/common";
import { ApproveCardEmail } from '../../../../../../emails/approve-card';
import { render } from "@react-email/components";
import { sendEmail } from "@/lib/mail";
import * as React from "react";
export async function PUT(request: NextRequest): Promise<NextResponse<ApiResponseSchema>> {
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

        const body = await request.json();
        const parsedBody = idObj.safeParse(body);
        if (!parsedBody.success) {
            return NextResponse.json({
                message: `Invalid request body: ${parsedBody.error.message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const { id } = parsedBody.data;
        const isCardExists = await prisma.card.findUnique({ where: { id } });
        if (!isCardExists) {
            return NextResponse.json({
                message: "Card not found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }
        if (isCardExists.status !== 'PENDING') {
            return NextResponse.json({
                message: "Card is not pending",
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }
        if (isCardExists.expiryDate < new Date()) {
            const expiredCard = await prisma.card.update({
                where: { id },
                data: { status: 'EXPIRED' }
            });
            await prisma.log.create({
                data: {
                    logType: 'AUTO_EXPIRE',
                    entityType: 'CARD',
                    entityId: id,
                    beforeChange: isCardExists,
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

        const card = await prisma.card.update({
            where: { id },
            data: { status: 'ACTIVE' }
        });
        await prisma.log.create({
            data: {
                logType: 'APPROVE',
                entityType: 'CARD',
                entityId: id,
                beforeChange: isCardExists,
                afterChange: card,
                performedById: token.id as string,
                description: `Card Number: ${card.cardNumber} has been approved by ${token.name}`
            }
        });

        const cardWithDetails = await prisma.card.findUnique({
            where: { id },
            select: {
                cardNumber: true,
                user: {
                    select: {
                        name: true,
                        email: true
                    }
                },
                shop: {
                    select: {
                        name: true,
                        address: true
                    }
                }
            }
        });

        if (cardWithDetails) {
            const body = await render(React.createElement(ApproveCardEmail, { name: cardWithDetails.user.name, cardNo: cardWithDetails.cardNumber, shopName: cardWithDetails.shop.name, shopAddress: cardWithDetails.shop.address }));
            await sendEmail({
                to: cardWithDetails.user.email,
                subject: "Your Kisna-Card has been Approved",
                html: body
            });
        }

        return NextResponse.json({
            message: "Card approved successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: card
        });
    } catch (error) {
        console.error("Error approving card:", error);
        return NextResponse.json({
            message: "Internal server error",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}