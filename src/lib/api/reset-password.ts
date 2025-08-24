import { apiClient } from "./api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { EmailPasswordSchema } from "@/lib/schema/auth";
import { AxiosError } from "axios";

export const resetPassword = async (data: EmailPasswordSchema): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.post("/api/reset-password", data);
        return response.data;
    } catch (error) {
        if (error instanceof AxiosError) {
            return error.response?.data as ApiResponseSchema;
        }
        return {
            message: "An unexpected error occurred",
            status: "error",
            isOperational: false,
            data: null,
            statusCode: 500,
        };
    }
};