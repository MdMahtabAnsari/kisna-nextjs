import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { idObj } from "@/lib/schema/common";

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
        const isShopExists = await prisma.shop.findUnique({ where: { id } });
        if (!isShopExists) {
            return NextResponse.json({
                message: "Shop not found",
                status: "error",
                isOperational: true,
                statusCode: 404,
                data: null
            }, { status: 404 });
        }
        if (isShopExists.status === 'RUNNING') {
            return NextResponse.json({
                message: "Shop is already running",
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const shop = await prisma.shop.update({
            where: { id },
            data: { status: 'RUNNING' }
        });

        await prisma.log.create({
            data: {
                logType: 'UPDATE',
                entityType: 'SHOP',
                entityId: id,
                beforeChange: isShopExists,
                afterChange: shop,
                performedById: token.id as string,
                description: `Shop: ${shop.name} has been opened by ${token.name}`
            }
        });

        return NextResponse.json({
            message: "Shop opened successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: null
        }, { status: 200 });
    } catch (error) {
        console.error("Error closing shop:", error);
        return NextResponse.json({
            message: "Internal server error",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}
