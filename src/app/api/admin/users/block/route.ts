import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { idObj } from "@/lib/schema/common";
import * as React from "react";
import { render } from "@react-email/components";
import { sendEmail } from "@/lib/mail";
import { BlockUserEmail } from '../../../../../../emails/block-user';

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

        const body= await request.json();
        const parsedBody = idObj.safeParse(body);
        if(!parsedBody.success) {
            return NextResponse.json({
                message: `Invalid request body: ${parsedBody.error.message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const { id } = parsedBody.data;
        const isUserExists = await prisma.user.findUnique({ where: { id } });
        if (!isUserExists) {
            return NextResponse.json({
                message: "User not found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }
        if (isUserExists.status !== 'PENDING' && isUserExists.status !== 'APPROVED') {
            return NextResponse.json({
                message: "User is not pending or approved",
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const user = await prisma.user.update({
            where: { id },
            data: { status: 'BLOCKED' }
        });
        await prisma.log.create({
            data: {
                logType: 'BLOCK',
                entityType: 'USER',
                entityId: id,
                beforeChange: isUserExists,
                afterChange: user,
                performedById: token.id as string,
                description: `User: ${user.name} has been blocked by ${token.name}`
            }
        });

        const html = await render(React.createElement(BlockUserEmail, { name: user.name, email: user.email }));

        await sendEmail({
            to: user.email,
            subject: "Your account has been blocked",
            html: html
        });

        return NextResponse.json({
            message: "User blocked successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: user
        });
    } catch (error) {
        console.error("Error approving user:", error);
        return NextResponse.json({
            message: "Internal server error",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}