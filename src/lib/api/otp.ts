import { apiClient } from "./api";
import { EmailOTPSchema } from "@/lib/schema/otp";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios";

export const sendOtp = async (email: string): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.post("/api/otp", { email });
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
        }
    }
};

export const verifyOtp = async (data: EmailOTPSchema): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.post("/api/otp/verify", data);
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
        }
    }
};