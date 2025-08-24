import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { createUserSchema } from "@/lib/schema/user";
import { fromError } from "zod-validation-error";
import { hash } from "bcryptjs";
import { DocumentTypeEnum } from "@/lib/schema/document";
import * as React from "react";
import { render } from "@react-email/components";
import { sendEmail } from "@/lib/mail";
import { WelcomeEmail } from '../../../../../../emails/welcome-email';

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

        const parsedBody = createUserSchema.safeParse(body);
        if (!parsedBody.success) {
            return NextResponse.json({
                message: `Invalid input: ${fromError(parsedBody.error).message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: fromError(parsedBody.error)
            }, { status: 400 });
        }

        const { user, documents } = parsedBody.data;
        const hashedPassword = await hash(user.password, 10);
        const newUser = await prisma.user.create({
            data: {
                ...user,
                createdById: token.id as string,
                password: hashedPassword
            }
        });

        if (!newUser) {
            return NextResponse.json({
                message: "Failed to create user",
                status: "error",
                isOperational: true,
                statusCode: 500,
                data: null
            }, { status: 500 });
        }

        const arrayOfDocs: { userId: string, type: DocumentTypeEnum, url: string }[] = documents ? Object.entries(documents).map(([key, value]) => ({
            userId: newUser.id,
            type: key === "photo" ? "PHOTO" : key === "aadhaarFront" ? "AADHAAR_FRONT" : "AADHAAR_BACK",
            url: value
        })) : [];
        const filteredDocs = arrayOfDocs.filter(doc => doc.url);
        if (filteredDocs.length > 0) {
            await prisma.document.createMany({
                data: filteredDocs
            });
        }

        await prisma.log.create({
            data: {
                entityId: newUser.id,
                entityType: "USER",
                logType: "CREATE",
                performedById: token.id as string,
                afterChange: JSON.stringify(newUser),
                description: `user ${newUser.id} created by ${token.userId}`
            }
        });

        const html = await render(React.createElement(WelcomeEmail, { name: newUser.name, email: newUser.email }));
        await sendEmail({
            to: newUser.email,
            subject: "Welcome to Kisna",
            html: html
        });

        return NextResponse.json({
            message: "User created successfully",
            status: "success",
            isOperational: true,
            data: null,
            statusCode: 201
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