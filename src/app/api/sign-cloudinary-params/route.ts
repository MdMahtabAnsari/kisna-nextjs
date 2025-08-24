import { cloudinary } from "@/lib/media/cloudinary";
import { NextResponse, NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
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
        const body = await request.json();
        const { paramsToSign } = body;

        if (!process.env.CLOUDINARY_API_SECRET) {
            throw new Error("CLOUDINARY_API_SECRET is not defined in environment variables.");
        }
        const signature = cloudinary.utils.api_sign_request(paramsToSign, process.env.CLOUDINARY_API_SECRET);

        return NextResponse.json({ signature }, { status: 200 });
    } catch (error) {
        console.error("Error signing Cloudinary params:", error);
        return NextResponse.json({
            message: "Failed to sign Cloudinary params",
            status: "error",
            isOperational: true,
            statusCode: 500,
            data: null
        }, { status: 500 });
    }
}