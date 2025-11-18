import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { fromError } from "zod-validation-error";
import { idObj } from "@/lib/schema/common";

export async function POST(request: NextRequest, { params }: { params: Promise<{ negotiationId: string }> }): Promise<NextResponse<ApiResponseSchema>> {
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
        if (token.role !== 'USER') {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }
        const { negotiationId } = await params;
        const parsedNegotiationId = idObj.safeParse({ id: negotiationId });
        if (!parsedNegotiationId.success) {
            return NextResponse.json({
                message: `Invalid negotiation ID: ${fromError(parsedNegotiationId.error).message}`,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }
        const negotiation = await prisma.negotiationPrice.findUnique({
            where: {
                id: parsedNegotiationId.data.id,
                product: {
                    userId: token.id as string,
                    isDeleted: false,
                }
            },
        });
        if (!negotiation) {
            return NextResponse.json({
                message: "Negotiation not found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }
        if (negotiation.status !== "PENDING") {
            return NextResponse.json({
                message: "Only pending negotiations can be accepted",
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }
        const updatedNegotiation = await prisma.negotiationPrice.update({
            where: {
                id: negotiation.id,
            },
            data: {
                status: 'ACCEPTED',
            },
            include: { user: { omit: { password: true } } }
        });

        return NextResponse.json({
            message: "Negotiation accepted successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: updatedNegotiation
        }, { status: 200 });
    }
    catch (error) {
        console.error("Error accepting negotiation:", error);
        return NextResponse.json({
            message: "Error accepting negotiation",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}