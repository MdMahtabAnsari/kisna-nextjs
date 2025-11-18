import { apiClient } from "./api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios";
import { CloudinaryUploadSchema } from "../schema/cloudinary";


export const uploadToCloudinary = async (data: CloudinaryUploadSchema): Promise<ApiResponseSchema> => {
    try {
        const formData = new FormData();
        formData.append('file', data.file);
        const response = await apiClient.post('/api/upload/cloudinary', formData);
        return response.data;
    } catch (error) {
        console.error('Error uploading to Cloudinary:', error);
        if (error instanceof AxiosError) {
            return error.response?.data as ApiResponseSchema;
        }
        return {
            message: "An unexpected error occurred",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        };
    }
};