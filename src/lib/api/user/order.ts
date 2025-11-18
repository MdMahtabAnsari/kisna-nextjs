import { apiClient } from "../api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios";
import { OrderFilter } from "@/lib/schema/orders";


export const getUserOrders = async (data: OrderFilter): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/user/orders/filters', { params: data });
        return response.data;
    } catch (error) {
        console.error('Error fetching user orders:', error);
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
