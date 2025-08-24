import { apiClient } from "@/lib/api/api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios"
import { TransectionFilter } from "@/lib/schema/transection";
import { CreateTransection } from "@/lib/schema/shop-owner/transection";

export const getTodayTransectionsCount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/shop-owner/transections/count/today");
        return response.data;
    } catch (error) {
        console.error('Error fetching today\'s transections count:', error);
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

export const getTotalTransectionsCount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/shop-owner/transections/count/total");
        return response.data;
    } catch (error) {
        console.error('Error fetching total transections count:', error);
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

export const getAverageTransactionAmount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/shop-owner/transections/amounts/average");
        return response.data;
    } catch (error) {
        console.error('Error fetching average transaction amount:', error);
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

export const getSalesAmount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/shop-owner/transections/amounts/sales");
        return response.data;
    } catch (error) {
        console.error('Error fetching sales amount:', error);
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

export const getFilteredTransactions = async (filter: TransectionFilter): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/shop-owner/transections/filters", { params: filter });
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
        };
    }
};

export const createTransection = async (data: CreateTransection): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.post("/api/shop-owner/transections/create", data);
        return response.data;
    } catch (error) {
        console.error('Error creating transection:', error);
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