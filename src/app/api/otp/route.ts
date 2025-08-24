import * as React from "react";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { sendEmail } from "@/lib/mail";
import { render } from '@react-email/components';
import { OtpEmail } from "../../../../emails/otp";
import { emailObjectSchema } from "@/lib/schema/common/common";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import otpGenerator from "otp-generator";

export async function POST(req: NextRequest): Promise<NextResponse<ApiResponseSchema>> {
    try {
        const body = await req.json();
        const email = emailObjectSchema.safeParse(body);

        if (!email.success) {
            return NextResponse.json({
                success: false,
                message: `Invalid email format: ${email.error.message}`,
                status: "error",
                isOperational: true,
                data: null,
                statusCode: 400,
            }, { status: 400 });
        }
        const user = await prisma.user.findUnique({
            where: { email: email.data.email },
        });
        if (!user) {
            return NextResponse.json({
                message: "User not found",
                status: "error",
                isOperational: true,
                data: null,
                statusCode: 404,
            }, { status: 404 });
        }
        const otp = otpGenerator.generate(6, { upperCaseAlphabets: false, specialChars: false, lowerCaseAlphabets: false, digits: true });
        await prisma.oTP.create({
            data: {
                userId: user.id,
                method: "EMAIL", // Replace "EMAIL" with the appropriate value from $Enums.OTPMethod if needed
                otp,
                createdAt: new Date(),
                expiresAt: new Date(Date.now() + 10 * 60 * 1000), // OTP expires in 10 minutes
            }
        });
        const emailContent = await render(React.createElement(OtpEmail, { otp, name: user.name }));
        await sendEmail({
            to: user.email,
            subject: "Your OTP Code",
            html: emailContent,
        });
        return NextResponse.json({
            message: "OTP sent successfully",
            status: "success",
            isOperational: true,
            data: null,
            statusCode: 200,
        }, { status: 200 });
    } catch (error) {
        return NextResponse.json({
            message: `Internal server error: ${error instanceof Error ? error.message : 'Unknown error'}`,
            status: "error",
            isOperational: true,
            data: null,
            statusCode: 500,
        }, { status: 500 });
    }



}