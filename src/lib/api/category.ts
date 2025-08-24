import { apiClient } from "./api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios";

export const getAllCategoriesWithIdAndName = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/admin/categories/all');
        return response.data;
    } catch (error) {
        console.error('Error fetching categories:', error);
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
}
