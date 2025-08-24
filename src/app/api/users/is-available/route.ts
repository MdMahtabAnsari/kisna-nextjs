import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { identifierObj } from "@/lib/schema/user";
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
        if (token.role !== 'ADMIN' && token.role !== 'SHOP_OWNER') {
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
        const aadhaarParams = request.nextUrl.searchParams.get("aadhaarNumber");
        const userIdParams = request.nextUrl.searchParams.get("userId");

        const parsedIdentifier = identifierObj.safeParse({
            email: emailParams ? emailParams : undefined,
            phone: phoneParams ? phoneParams : undefined,
            aadhaarNumber: aadhaarParams ? aadhaarParams : undefined,
            userId: userIdParams ? userIdParams : undefined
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

        const { email, phone, aadhaarNumber, userId } = parsedIdentifier.data;

        const user = await prisma.user.findFirst({
            where: {
                ...(email ? { email } : {}),
                ...(phone ? { phone } : {}),
                ...(aadhaarNumber ? { aadhaarNumber } : {}),
                ...(userId ? { userId } : {})
            }
        });

        return NextResponse.json({
            message: "Identifier is available",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: {
                available: !user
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
