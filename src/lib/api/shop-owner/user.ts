import { apiClient } from "@/lib/api/api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios"
import { CreateUserSchema } from "@/lib/schema/shop-owner/user";

export const createUser = async (body: CreateUserSchema): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.post('/api/shop-owner/users/create', body);
        return response.data;
    } catch (error) {
        console.error('Error creating user:', error);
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