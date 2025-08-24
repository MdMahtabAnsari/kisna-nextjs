import { apiClient } from "@/lib/api/api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios"

export const getShopStatus = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/shop-owner/shops/status");
        return response.data;
    } catch (error) {
        console.error('Error fetching shop status:', error);
        if (error instanceof AxiosError) {
            return error.response?.data as ApiResponseSchema;
        }
        return {
            message: "An unexpected error occurred",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }
    }
}
