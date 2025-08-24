import { NextRequest, NextResponse } from "next/server";
import { verify } from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { emailPasswordSchema } from "@/lib/schema/auth";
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
        const emailPassword = emailPasswordSchema.safeParse(body);

        if (!emailPassword.success) {
            return NextResponse.json({
                message: `Invalid input: ${fromError(emailPassword.error).message}`,
                status: "error",
                isOperational: true,
                data: null,
                statusCode: 400,
            }, { status: 400 });
        }


        const token = req.cookies.get("password-reset-token")?.value;
        if (!token) {
            return NextResponse.json({
                message: "No reset token found",
                status: "error",
                isOperational: true,
                data: null,
                statusCode: 401,
            }, { status: 401 });
        }

        const decoded = verify(token, JWT_SECRET);
        if (typeof decoded === "string") {
            return NextResponse.json({
                message: "Invalid token",
                status: "error",
                isOperational: true,
                data: null,
                statusCode: 401,
            }, { status: 401 });
        }

        const email = decoded.email;
        if(!email) {
            return NextResponse.json({
                message: "Invalid token payload",
                status: "error",
                isOperational: true,
                data: null,
                statusCode: 401,
            }, { status: 401 });
        }
        if (email !== emailPassword.data.email) {
            return NextResponse.json({
                message: "Email in token does not match provided email",
                status: "error",
                isOperational: true,
                data: null,
                statusCode: 400,
            }, { status: 400 });
        }
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return NextResponse.json({
                message: "User not found",
                status: "error",
                isOperational: true,
                data: null,
                statusCode: 404,
            }, { status: 404 });
        }

        const hashedPassword = await bcrypt.hash(emailPassword.data.password, 10);
        await prisma.user.update({
            where: { id: user.id },
            data: { password: hashedPassword },
        });

        const response = NextResponse.json<ApiResponseSchema>({
            message: "Password reset successfully",
            status: "success",
            isOperational: true,
            data: null,
            statusCode: 200,
        }, { status: 200 });
        response.cookies.delete("password-reset-token");
        return response;

    } catch (error) {
        console.error("Error resetting password:", error);
        return NextResponse.json({
            message: "An error occurred while resetting the password",
            status: "error",
            isOperational: true,
            data: null,
            statusCode: 500,
        }, { status: 500 });
    }
}