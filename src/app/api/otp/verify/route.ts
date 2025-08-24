import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { emailOTPSchema } from "@/lib/schema/otp";
import { sign } from "jsonwebtoken";
import { fromError } from "zod-validation-error";

export async function POST(req: NextRequest): Promise<NextResponse<ApiResponseSchema>> {
    try {
        const JWT_SECRET = process.env.JWT_SECRET;
        if (!JWT_SECRET) {
            return NextResponse.json({
                message: "JWT secret is not set",
                status: "error",
                isOperational: true,
                data: null,
                statusCode: 500,
            }, { status: 500 });
        }
        const body = await req.json();
        const emailOTP = emailOTPSchema.safeParse(body);

        if (!emailOTP.success) {
            return NextResponse.json({
                success: false,
                message: `Invalid email format: ${fromError(emailOTP.error).message}`,
                status: "error",
                isOperational: true,
                data: null,
                statusCode: 400,
            }, { status: 400 });
        }
        const user = await prisma.user.findUnique({
            where: { email: emailOTP.data.email },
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
        const otp = await prisma.oTP.findFirst({
            where: {
                userId: user.id,
                method: "EMAIL",
                otp: emailOTP.data.otp,
            }
        });
        if (!otp) {
            return NextResponse.json({
                message: "Invalid OTP",
                status: "error",
                isOperational: true,
                data: null,
                statusCode: 400,
            }, { status: 400 });
        }
        if (otp.expiresAt < new Date()) {
            return NextResponse.json({
                message: "OTP has expired",
                status: "error",
                isOperational: true,
                data: null,
                statusCode: 400,
            }, { status: 400 });
        }
        if (otp.isUsed) {
            return NextResponse.json({
                message: "OTP has already been used",
                status: "error",
                isOperational: true,
                data: null,
                statusCode: 400,
            }, { status: 400 });
        }
        // Mark OTP as used
        await prisma.oTP.update({
            where: { id: otp.id },
            data: { isUsed: true },
        });
        // Generate JWT token
        const token = sign({ email: user.email }, JWT_SECRET, { expiresIn: '10m' });


        const response = NextResponse.json<ApiResponseSchema>({
            message: "OTP verified successfully",
            status: "success",
            isOperational: true,
            data: null,
            statusCode: 200,
        }, { status: 200 });
        response.cookies.set({
            name: "password-reset-token",
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 60 * 10,
        });
        return response;

    } catch (error) {
        console.error("Error verifying OTP:", error);
        return NextResponse.json({
            message: `Internal server error`,
            status: "error",
            isOperational: true,
            data: null,
            statusCode: 500,
        }, { status: 500 });
    }

}