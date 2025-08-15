import { apiClient } from "./api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios";
import { PageLimitSchema } from "@/lib/schema/page";

export const getShopPerformance = async (params: PageLimitSchema) => {
    try {
        const response = await apiClient.get("/api/admin/billing/shops/performance", {
            params
        });
        return response.data;
    } catch (error) {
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

