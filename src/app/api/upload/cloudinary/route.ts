import { cloudinary } from "@/lib/media/cloudinary";
import { NextResponse, NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { cloudinaryUploadSchemaServer } from "@/lib/schema/cloudinary";
import { fromError } from "zod-validation-error";
import { UploadApiResponse } from "cloudinary";


export const uploadToCloudinary = async ({ file, folder }: { file: File, folder: string }): Promise<UploadApiResponse> => {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const uploadPromise = new Promise<UploadApiResponse>(
            (resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream(
                    { folder ,
                        resource_type: 'auto',
                        chunk_size:1024*1024*6 // 6MB
                    },
                    (error, result) => {
                        if (error) {
                            console.error("Cloudinary Upload Error:", error);
                            reject(error);
                        } else {
                            resolve(result!);
                        }
                    }
                );
                uploadStream.end(buffer);
            }
        );

        return await uploadPromise;
    } catch (error) {
        console.error("Upload to Cloudinary failed:", error);
        throw new Error("Upload to Cloudinary failed");
    }
};

export async function POST(request: NextRequest) {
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

        if (token.role !== 'ADMIN' && token.role !== 'USER' && token.role !== 'SHOP_OWNER') {
            return NextResponse.json({
                message: "Forbidden",
                status: "error",
                isOperational: true,
                statusCode: 403,
                data: null
            }, { status: 403 });
        }
        const body = await request.formData();
        const parsedBody = cloudinaryUploadSchemaServer.safeParse(body);
        if (!parsedBody.success) {
            return NextResponse.json({
                message: fromError(parsedBody.error).message,
                status: "error",
                isOperational: true,
                statusCode: 400,
                data: null
            }, { status: 400 });
        }

        const { file } = parsedBody.data;

        const result = await uploadToCloudinary({ file, folder: `kisna/products/forms` });

        return NextResponse.json({
            message: "File uploaded successfully",
            status: "success",
            isOperational: true,
            statusCode: 200,
            data: { url: result.secure_url }
        }, { status: 200 });

    } catch (error) {
        console.error("Error in Cloudinary upload route:", error);
        return NextResponse.json({
            message: "Failed to upload file to Cloudinary",
            status: "error",
            isOperational: true,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}