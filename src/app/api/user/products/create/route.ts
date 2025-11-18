import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { getToken } from "next-auth/jwt";
import { createProductServerSideSchema } from "@/lib/schema/product";
import { uploadToCloudinary } from "@/app/api/upload/cloudinary/route";
import { fromError } from "zod-validation-error";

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
        if (token.role !== 'USER') {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }

        const body = await request.formData();
        const parsedBody = createProductServerSideSchema.safeParse(body);
        if (!parsedBody.success) {
            return NextResponse.json({
                message: fromError(parsedBody.error).message,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }
        const { name, description, price, pickupAddressId, media, quantity } = parsedBody.data;

        const newProduct = await prisma.product.create({
            data: {
                name,
                description,
                price,
                userId: token.id as string,
                pickupAddressId,
                quantity: parseInt(quantity, 10),
            }
        });
        if (!newProduct) {
            return NextResponse.json({
                message: "Failed to create product",
                status: "error",
                isOperational: true,
                statusCode: 500,
                data: null
            }, { status: 500 });
        }
        const createdMedia = await Promise.all(
            media.map(async (item: File) => {
                const upload = await uploadToCloudinary({ file: item, folder: `kisna/products/${newProduct.id}` });
                return prisma.productMedia.create({
                    data: {
                        productId: newProduct.id,
                        url: upload.secure_url,
                        type: upload.resource_type === 'image' ? 'IMAGE' : 'VIDEO'
                    }
                });
            })
        );


        return NextResponse.json({
            message: "Product created successfully",
            status: "success",
            isOperational: true,
            statusCode: 201,
            data: { product: newProduct, media: createdMedia }
        }, { status: 201 });

    } catch (error) {
        console.error("Error creating product:", error);
        return NextResponse.json({
            message: "Error creating product",
            status: "error",
            isOperational: true,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}