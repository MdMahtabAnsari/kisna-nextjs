import { NextRequest, NextResponse } from 'next/server';
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { createShopSchema } from "@/lib/schema/shop";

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
        const parsedBody = createShopSchema.safeParse(body);
        if (!parsedBody.success) {
            return NextResponse.json({
                message: "Invalid request body",
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: parsedBody.error.format()
            }, { status: 400 });
        }
        const { name, address, phone, email, description, ownerId, categoryId, gstNumber, licenseNumber, photo } = parsedBody.data;
        const newShop = await prisma.shop.create({
            data: {
                name,
                address,
                phone,
                email,
                description,
                ownerId,
                categoryId,
                photo
            }
        });
        if (!newShop) {
            return NextResponse.json({
                message: "Failed to create shop",
                status: "error",
                isOperational: true,
                statusCode: 500,
                data: null
            }, { status: 500 });
        }
        let bussinesDetails = null;
        if (gstNumber !== undefined && gstNumber.length > 0 && licenseNumber !== undefined && licenseNumber.length > 0) {
            bussinesDetails = await prisma.shopBussinessDetail.create({
                data: {
                    shopId: newShop.id,
                    gstNumber,
                    licenseNumber
                }
            });
        }
        else if (gstNumber !== undefined && gstNumber.length > 0) {
            bussinesDetails = await prisma.shopBussinessDetail.create({
                data: {
                    shopId: newShop.id,
                    gstNumber
                }
            });
        }
        else if (licenseNumber !== undefined && licenseNumber.length > 0) {
            bussinesDetails = await prisma.shopBussinessDetail.create({
                data: {
                    shopId: newShop.id,
                    licenseNumber
                }
            });
        }
        if ((gstNumber !== undefined && gstNumber.length > 0 || licenseNumber !== undefined && licenseNumber.length > 0) &&!bussinesDetails) {
            return NextResponse.json({
                message: "Failed to create business details",
                status: "error",
                isOperational: true,
                statusCode: 500,
                data: null
            }, { status: 500 });
        }
        await prisma.log.create({
                data:{
                    entityId: newShop.id,
                    entityType: "SHOP",
                    logType: "CREATE",
                    description: `Shop ${newShop.name} created by ${token.userId}`,
                    performedById: token.id as string,
                    afterChange: newShop
                }
        });
        if(bussinesDetails){
            await prisma.log.create({
                data:{
                    entityId: bussinesDetails.id,
                    entityType: "SHOP_BUSINESS_DETAIL",
                    logType: "CREATE",
                    description: `Business details for shop ${newShop.name} created by ${token.userId}`,
                    performedById: token.id as string,
                    afterChange: bussinesDetails
                }
            });
        }

        return NextResponse.json({
            message: "Shop created successfully",
            status: "success",
            isOperational: true,
            statusCode: 201,
            data: null
        });
    } catch (error) {
        console.error("Error creating shop:", error);
        return NextResponse.json({
            message: "Internal server error",
            status: "error",
            isOperational: false,
            data: null,
            statusCode: 500
        }, { status: 500 });
    }
}
