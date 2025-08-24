import { apiClient } from "../api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios";
import { TransectionFilter } from "@/lib/schema/transection";

export const getTotalSpentAmountPercentageChange = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/user/transections/percentage-change/spent");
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

export const getTotalTransectionCount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/user/transections/count/total");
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

export const getAverageTransactionAmount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/user/transections/amounts/average");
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

export const getFilteredTransactions = async (filter: TransectionFilter): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/user/transections/filters", { params: filter });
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
