import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { shopIdentifier } from "@/lib/schema/shop";
import { fromError } from "zod-validation-error";

export async function GET(request: NextRequest): Promise<NextResponse<ApiResponseSchema>> {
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

        const emailParams = request.nextUrl.searchParams.get("email");
        const phoneParams = request.nextUrl.searchParams.get("phone");

        const parsedIdentifier = shopIdentifier.safeParse({
            email: emailParams ? emailParams : undefined,
            phone: phoneParams ? phoneParams : undefined,
        });

        if (!parsedIdentifier.success) {
            return NextResponse.json({
                message: `Invalid identifier: ${fromError(parsedIdentifier.error).message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const { email, phone } = parsedIdentifier.data;

        const shop = await prisma.shop.findFirst({
            where: {
                ...(email ? { email } : {}),
                ...(phone ? { phone } : {}),
            }
        });

        return NextResponse.json({
            message: "Identifier availability checked successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: {
                available: !shop
            }
        }, { status: 200 });
    } catch (error) {
        console.error("Error checking identifier availability:", error);
        return NextResponse.json({
            message: "Internal server error",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}
